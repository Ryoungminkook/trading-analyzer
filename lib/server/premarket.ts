import { classifyCandidate } from "@/lib/scoring";
import { getMarketDataProvider } from "@/lib/providers/marketDataProvider";
import { supabase } from "@/lib/supabase";

function getKstDateKey() {
  const now = new Date();
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(now);
}

export async function buildPremarketCandidates() {
  const provider = getMarketDataProvider();
  const candidates = await provider.scanCandidates();
  const generatedAt = new Date().toISOString();
  const tradingDate = getKstDateKey();

  const rows = candidates.map((c) => ({
    trading_date: tradingDate,
    symbol: c.symbol,
    name: c.name,
    price: c.price,
    day_change_pct: c.dayChangePct,
    score_total: Number(c.score.total.toFixed(2)),
    trend_score: Number(c.score.trend.toFixed(2)),
    volume_score: Number(c.score.volume.toFixed(2)),
    volatility_score: Number(c.score.volatility.toFixed(2)),
    news_score: Number(c.score.newsCatalyst.toFixed(2)),
    mood_score: Number(c.score.marketMood.toFixed(2)),
    candidate_label: classifyCandidate(c.score.total),
    risk_label: c.riskLabel,
    entry_candidate: c.entryCandidate,
    stop_loss: c.stopLoss,
    target_candidate: c.targetCandidate,
    generated_at: generatedAt
  }));

  return { tradingDate, generatedAt, rows };
}

export async function persistPremarketCandidates(rows: Record<string, unknown>[]) {
  if (!supabase || rows.length === 0) {
    return { inserted: 0, skipped: true };
  }
  const { error } = await supabase
    .from("daily_candidates")
    .upsert(rows, { onConflict: "trading_date,symbol" });

  if (error) {
    return { inserted: 0, skipped: true, error: error.message };
  }
  return { inserted: rows.length, skipped: false };
}
