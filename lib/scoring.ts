import { MarketMood, ScoreBreakdown, StockCandidate } from "@/lib/types";

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

export function calculateScore(
  candidate: Omit<StockCandidate, "score">,
  mood: MarketMood
): ScoreBreakdown {
  const trend = clamp(
    (candidate.maAligned ? 15 : 7) +
      (candidate.dayChangePct > 0 ? 5 : 2) +
      (candidate.macdSignal === "Bullish" ? 5 : 2),
    0,
    25
  );

  const volume = clamp(candidate.volumeRatio * 8, 0, 20);

  const volatility = clamp(15 - Math.abs(candidate.atrPct - 3.5) * 3, 0, 15);

  const newsCatalyst = clamp(
    candidate.catalystNote.includes("earnings") ? 18 : 12,
    0,
    20
  );

  const marketMood =
    mood === "Risk-On" ? 18 : mood === "Neutral" ? 12 : 7;

  const total = trend + volume + volatility + newsCatalyst + marketMood;

  return {
    trend,
    volume,
    volatility,
    newsCatalyst,
    marketMood,
    total
  };
}

export function classifyCandidate(total: number): string {
  if (total >= 78) return "트레이딩 후보";
  if (total >= 62) return "관심 종목";
  return "리스크 높음";
}
