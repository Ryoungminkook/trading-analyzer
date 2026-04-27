import { IndexData, MacroMetric, StockCandidate } from "@/lib/types";
import { indices, macroMetrics, stockCandidates } from "@/lib/mockData";
import { calculateScore } from "@/lib/scoring";
import { mood } from "@/lib/mockData";

export interface MarketDataProvider {
  getIndices(): Promise<IndexData[]>;
  getMacroMetrics(): Promise<MacroMetric[]>;
  scanCandidates(): Promise<StockCandidate[]>;
}

export class MockMarketDataProvider implements MarketDataProvider {
  async getIndices() {
    return indices;
  }
  async getMacroMetrics() {
    return macroMetrics;
  }
  async scanCandidates() {
    return stockCandidates;
  }
}

const universe = ["AAPL", "MSFT", "NVDA", "AMD", "TSLA", "META", "AMZN"];

type FinnhubQuote = {
  c: number;
  pc: number;
};

async function safeJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export class FinnhubMarketDataProvider implements MarketDataProvider {
  private apiKey = process.env.FINNHUB_API_KEY;

  private async getQuote(symbol: string): Promise<FinnhubQuote | null> {
    if (!this.apiKey) return null;
    return safeJson<FinnhubQuote>(
      `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${this.apiKey}`
    );
  }

  async getIndices() {
    const mappings = [
      { symbol: "SPY", name: "S&P 500", alias: "SPX" },
      { symbol: "QQQ", name: "Nasdaq 100", alias: "NDX" },
      { symbol: "DIA", name: "Dow Jones", alias: "DJI" },
      { symbol: "IWM", name: "Russell 2000", alias: "RUT" }
    ];

    const rows = await Promise.all(
      mappings.map(async (item) => {
        const quote = await this.getQuote(item.symbol);
        if (!quote) return null;
        const changePct =
          quote.pc > 0 ? ((quote.c - quote.pc) / quote.pc) * 100 : 0;
        return {
          symbol: item.alias,
          name: item.name,
          value: Number(quote.c.toFixed(2)),
          changePct: Number(changePct.toFixed(2))
        };
      })
    );
    return rows.filter((v): v is IndexData => Boolean(v));
  }

  async getMacroMetrics() {
    // Finnhub free tier macro coverage can be limited; return mock for consistency.
    return macroMetrics;
  }

  async scanCandidates() {
    const rows = await Promise.all(
      universe.map(async (symbol) => {
        const quote = await this.getQuote(symbol);
        if (!quote) return null;
        const dayChangePct = quote.pc > 0 ? ((quote.c - quote.pc) / quote.pc) * 100 : 0;
        const base = stockCandidates.find((c) => c.symbol === symbol) ?? stockCandidates[0];
        const withoutScore = {
          ...base,
          symbol,
          name: base.name,
          price: Number(quote.c.toFixed(2)),
          dayChangePct: Number(dayChangePct.toFixed(2))
        };
        return {
          ...withoutScore,
          score: calculateScore(withoutScore, mood)
        };
      })
    );
    return rows.filter((v): v is StockCandidate => Boolean(v));
  }
}

export class FmpMarketDataProvider implements MarketDataProvider {
  private apiKey = process.env.FMP_API_KEY;

  async getIndices() {
    if (!this.apiKey) return [];
    const data = await safeJson<Array<{ symbol: string; price: number; changesPercentage: number }>>(
      `https://financialmodelingprep.com/api/v3/quotes/index?apikey=${this.apiKey}`
    );
    if (!data) return [];
    const pick = (sym: string, alias: string, name: string): IndexData | null => {
      const found = data.find((x) => x.symbol === sym);
      if (!found) return null;
      return {
        symbol: alias,
        name,
        value: Number(found.price.toFixed(2)),
        changePct: Number(found.changesPercentage.toFixed(2))
      };
    };
    return [
      pick("^GSPC", "SPX", "S&P 500"),
      pick("^NDX", "NDX", "Nasdaq 100"),
      pick("^DJI", "DJI", "Dow Jones"),
      pick("^RUT", "RUT", "Russell 2000")
    ].filter((v): v is IndexData => Boolean(v));
  }

  async getMacroMetrics() {
    return macroMetrics;
  }

  async scanCandidates() {
    if (!this.apiKey) return [];
    const list = universe.join(",");
    const data = await safeJson<Array<{ symbol: string; price: number; changesPercentage: number }>>(
      `https://financialmodelingprep.com/api/v3/quote/${list}?apikey=${this.apiKey}`
    );
    if (!data) return [];
    return data.map((q) => {
      const base = stockCandidates.find((c) => c.symbol === q.symbol) ?? stockCandidates[0];
      const withoutScore = {
        ...base,
        symbol: q.symbol,
        price: Number(q.price.toFixed(2)),
        dayChangePct: Number(q.changesPercentage.toFixed(2))
      };
      return {
        ...withoutScore,
        score: calculateScore(withoutScore, mood)
      };
    });
  }
}

class FallbackMarketDataProvider implements MarketDataProvider {
  constructor(
    private readonly primary: MarketDataProvider,
    private readonly fallback: MarketDataProvider
  ) {}

  async getIndices() {
    const rows = await this.primary.getIndices();
    return rows.length > 0 ? rows : this.fallback.getIndices();
  }

  async getMacroMetrics() {
    const rows = await this.primary.getMacroMetrics();
    return rows.length > 0 ? rows : this.fallback.getMacroMetrics();
  }

  async scanCandidates() {
    const rows = await this.primary.scanCandidates();
    return rows.length > 0 ? rows : this.fallback.scanCandidates();
  }
}

export function getMarketDataProvider(): MarketDataProvider {
  const mock = new MockMarketDataProvider();
  if (process.env.FINNHUB_API_KEY) {
    return new FallbackMarketDataProvider(new FinnhubMarketDataProvider(), mock);
  }
  if (process.env.FMP_API_KEY) {
    return new FallbackMarketDataProvider(new FmpMarketDataProvider(), mock);
  }
  return mock;
}
