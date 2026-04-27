import { notFound } from "next/navigation";
import { PriceChart } from "@/components/PriceChart";
import { RiskBadge } from "@/components/RiskBadge";
import { stockCandidates } from "@/lib/mockData";
import { classifyCandidate } from "@/lib/scoring";
import { getMarketDataProvider } from "@/lib/providers/marketDataProvider";

export default async function StockDetailPage({
  params
}: {
  params: { symbol: string };
}) {
  const symbol = params.symbol.toUpperCase();
  const provider = getMarketDataProvider();
  const liveCandidates = await provider.scanCandidates();
  const stock =
    liveCandidates.find((s) => s.symbol === symbol) ??
    stockCandidates.find((s) => s.symbol === symbol);
  if (!stock) return notFound();

  const support = stock.stopLoss + (stock.entryCandidate - stock.stopLoss) * 0.35;
  const resistance = stock.targetCandidate - (stock.targetCandidate - stock.entryCandidate) * 0.3;

  return (
    <main className="space-y-5">
      <section className="card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold">{stock.symbol}</h2>
            <p className="text-muted">{stock.name}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-sky-500/20 px-2 py-1 text-sm text-sky-300">
              {classifyCandidate(stock.score.total)}
            </span>
            <RiskBadge risk={stock.riskLabel} />
          </div>
        </div>
        <p className="mt-3 text-sm text-slate-300">{stock.catalystNote}</p>
      </section>

      <section className="card">
        <h3 className="mb-3 font-semibold">캔들/가격 흐름</h3>
        <PriceChart />
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="card">
          <h3 className="font-semibold">트레이딩 구간</h3>
          <div className="mt-3 space-y-2 text-sm">
            <p>지지선 후보: ${support.toFixed(2)}</p>
            <p>저항선 후보: ${resistance.toFixed(2)}</p>
            <p>진입 후보가: ${stock.entryCandidate.toFixed(2)}</p>
            <p className="text-rose-300">손절 기준: ${stock.stopLoss.toFixed(2)}</p>
            <p className="text-emerald-300">목표가 후보: ${stock.targetCandidate.toFixed(2)}</p>
          </div>
        </article>

        <article className="card">
          <h3 className="font-semibold">점수 구성</h3>
          <div className="mt-3 space-y-2 text-sm">
            <p>추세 점수: {stock.score.trend.toFixed(1)} / 25</p>
            <p>거래량 점수: {stock.score.volume.toFixed(1)} / 20</p>
            <p>변동성 점수: {stock.score.volatility.toFixed(1)} / 15</p>
            <p>뉴스/재료 점수: {stock.score.newsCatalyst.toFixed(1)} / 20</p>
            <p>시장 분위기 점수: {stock.score.marketMood.toFixed(1)} / 20</p>
            <p className="pt-2 text-base font-semibold text-accent">
              총점: {stock.score.total.toFixed(1)} / 100
            </p>
          </div>
        </article>
      </section>
    </main>
  );
}
