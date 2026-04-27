import Link from "next/link";
import { RiskBadge } from "@/components/RiskBadge";
import { classifyCandidate } from "@/lib/scoring";
import { getMarketDataProvider } from "@/lib/providers/marketDataProvider";

export default async function ScannerPage() {
  const provider = getMarketDataProvider();
  const stockCandidates = await provider.scanCandidates();
  const sorted = [...stockCandidates].sort((a, b) => b.score.total - a.score.total);

  return (
    <main className="space-y-4">
      <h2 className="text-xl font-semibold">종목 스캐너</h2>
      <p className="text-sm text-muted">
        거래량 급증, 상승률, 신고가 근접, 이동평균선 정배열, RSI/MACD/변동성을 종합
        점수화합니다.
      </p>

      <div className="grid gap-3">
        {sorted.map((s) => (
          <article key={s.symbol} className="card">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-lg font-semibold">{s.symbol}</p>
                <p className="text-sm text-muted">{s.name}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-sky-500/20 px-2 py-1 text-sm text-sky-300">
                  {classifyCandidate(s.score.total)}
                </span>
                <RiskBadge risk={s.riskLabel} />
              </div>
            </div>

            <div className="mt-4 grid gap-2 text-sm md:grid-cols-4">
              <p>거래량 배수: {s.volumeRatio.toFixed(1)}x</p>
              <p>52주 신고가 근접: {s.near52wHighPct.toFixed(1)}%</p>
              <p>RSI: {s.rsi}</p>
              <p>MACD: {s.macdSignal}</p>
            </div>

            <div className="mt-3 grid gap-2 text-sm md:grid-cols-5">
              <p>추세 {s.score.trend.toFixed(1)}/25</p>
              <p>거래량 {s.score.volume.toFixed(1)}/20</p>
              <p>변동성 {s.score.volatility.toFixed(1)}/15</p>
              <p>뉴스/재료 {s.score.newsCatalyst.toFixed(1)}/20</p>
              <p>시장 분위기 {s.score.marketMood.toFixed(1)}/20</p>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <p className="font-semibold text-accent">총점 {s.score.total.toFixed(1)} / 100</p>
              <Link href={`/stocks/${s.symbol}`} className="text-sm text-accent hover:underline">
                상세 분석 보기
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
