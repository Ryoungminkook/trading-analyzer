import {
  EconomicEvent,
  IndexData,
  MacroMetric,
  MarketMood,
  StockCandidate
} from "@/lib/types";
import { calculateScore } from "@/lib/scoring";

export const indices: IndexData[] = [
  { symbol: "SPX", name: "S&P 500", value: 5184.2, changePct: 0.43 },
  { symbol: "NDX", name: "Nasdaq 100", value: 18342.1, changePct: 0.68 },
  { symbol: "DJI", name: "Dow Jones", value: 38904.7, changePct: 0.21 },
  { symbol: "RUT", name: "Russell 2000", value: 2052.4, changePct: -0.14 }
];

export const macroMetrics: MacroMetric[] = [
  { name: "VIX", value: 14.6, changePct: -3.2 },
  { name: "DXY", value: 104.1, changePct: 0.15 },
  { name: "US10Y", value: 4.22, changePct: -0.7, unit: "%" },
  { name: "WTI Crude", value: 79.5, changePct: 0.92, unit: "$" }
];

export const economicEvents: EconomicEvent[] = [
  {
    timeET: "08:30",
    title: "주간 실업수당 청구건수",
    impact: "Neutral",
    note: "예상치 부합 시 지수 영향 제한적"
  },
  {
    timeET: "10:00",
    title: "미시간 소비자심리지수",
    impact: "Positive",
    note: "예상 상회 시 경기민감주 강세 가능"
  },
  {
    timeET: "14:00",
    title: "FOMC 위원 연설",
    impact: "Negative",
    note: "매파 발언 시 성장주 변동성 확대"
  }
];

export const mood: MarketMood = "Neutral";

const rawCandidates: Omit<StockCandidate, "score">[] = [
  {
    symbol: "NVDA",
    name: "NVIDIA",
    price: 908.5,
    dayChangePct: 2.4,
    volumeRatio: 2.7,
    near52wHighPct: 98.2,
    maAligned: true,
    rsi: 62,
    macdSignal: "Bullish",
    atrPct: 3.4,
    catalystNote: "AI 수요 및 실적 모멘텀(earnings)",
    riskLabel: "Medium",
    entryCandidate: 900,
    stopLoss: 872,
    targetCandidate: 945
  },
  {
    symbol: "AMD",
    name: "Advanced Micro Devices",
    price: 168.7,
    dayChangePct: 1.8,
    volumeRatio: 2.1,
    near52wHighPct: 95.3,
    maAligned: true,
    rsi: 58,
    macdSignal: "Bullish",
    atrPct: 4.1,
    catalystNote: "데이터센터 제품 라인업 주목",
    riskLabel: "Medium",
    entryCandidate: 166,
    stopLoss: 159,
    targetCandidate: 177
  },
  {
    symbol: "PLTR",
    name: "Palantir Technologies",
    price: 24.9,
    dayChangePct: -0.6,
    volumeRatio: 1.9,
    near52wHighPct: 91.4,
    maAligned: true,
    rsi: 54,
    macdSignal: "Neutral",
    atrPct: 5.2,
    catalystNote: "정부 계약 뉴스 대기",
    riskLabel: "High",
    entryCandidate: 24.5,
    stopLoss: 22.9,
    targetCandidate: 27.2
  }
];

export const stockCandidates: StockCandidate[] = rawCandidates.map((item) => ({
  ...item,
  score: calculateScore(item, mood)
}));
