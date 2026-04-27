export type RiskLabel = "Low" | "Medium" | "High";
export type MarketMood = "Risk-On" | "Neutral" | "Risk-Off";

export interface MacroMetric {
  name: string;
  value: number;
  changePct: number;
  unit?: string;
}

export interface IndexData {
  symbol: string;
  name: string;
  value: number;
  changePct: number;
}

export interface EconomicEvent {
  timeET: string;
  title: string;
  impact: "Positive" | "Neutral" | "Negative";
  note: string;
}

export interface ScoreBreakdown {
  trend: number;
  volume: number;
  volatility: number;
  newsCatalyst: number;
  marketMood: number;
  total: number;
}

export interface StockCandidate {
  symbol: string;
  name: string;
  price: number;
  dayChangePct: number;
  volumeRatio: number;
  near52wHighPct: number;
  maAligned: boolean;
  rsi: number;
  macdSignal: "Bullish" | "Neutral" | "Bearish";
  atrPct: number;
  catalystNote: string;
  riskLabel: RiskLabel;
  entryCandidate: number;
  stopLoss: number;
  targetCandidate: number;
  score: ScoreBreakdown;
}
