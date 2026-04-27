import Link from "next/link";
import { Disclaimer } from "@/components/Disclaimer";
import { RiskBadge } from "@/components/RiskBadge";
import { classifyCandidate } from "@/lib/scoring";
import { mood } from "@/lib/mockData";
import { getMarketDataProvider } from "@/lib/providers/marketDataProvider";

const moodTone = {
  "Risk-On": "text-emerald-300",
  Neutral: "text-sky-300",
  "Risk-Off": "text-rose-300"
};

export default async function HomePage() {
  const provider = getMarketDataProvider();
  const [indices, macroMetrics, stockCandidates] = await Promise.all([
    provider.getIndices(),
    provider.getMacroMetrics(),
    provider.scanCandidates()
  ]);

  return (
    <main className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {indices.map((idx) => (
          <article key={idx.symbol} className="card">
            <p className="text-xs text-muted">{idx.name}</p>
            <p className="mt-2 text-xl font-semibold">{idx.value.toLocaleString()}</p>
            <p className={idx.changePct >= 0 ? "text-bull" : "text-bear"}>
              {idx.changePct >= 0 ? "+" : ""}
              {idx.changePct.toFixed(2)}%
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <article className="card lg:col-span-2">
          <p className="text-sm text-muted">시장 매크로</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {macroMetrics.map((metric) => (
              <div key={metric.name} className="rounded-lg border border-slate-800 p-3">
                <p className="text-xs text-muted">{metric.name}</p>
                <p className="text-lg font-semibold">
                  {metric.unit === "$" ? "$" : ""}
                  {metric.value}
                  {metric.unit === "%" ? "%" : ""}
                </p>
                <p className={metric.changePct >= 0 ? "text-bull" : "text-bear"}>
                  {metric.changePct >= 0 ? "+" : ""}
                  {metric.changePct.toFixed(2)}%
                </p>
              </div>
            ))}
          </div>
        </article>
        <article className="card">
          <p className="text-sm text-muted">시장 분위기</p>
          <p className={`mt-2 text-2xl font-bold ${moodTone[mood]}`}>{mood}</p>
          <p className="mt-4 text-sm text-slate-300">
            VIX, 금리, 달러, 지수 강도를 반영한 프리마켓 판단값입니다.
          </p>
        </article>
      </section>

      <section className="card">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">오늘의 관심 후보</h2>
          <Link className="text-sm text-accent hover:underline" href="/scanner">
            전체 스캐너 보기
          </Link>
        </div>
        <div className="grid gap-3">
          {stockCandidates.map((s) => (
            <div
              key={s.symbol}
              className="grid gap-3 rounded-lg border border-slate-800 bg-slate-900/60 p-3 md:grid-cols-6"
            >
              <div>
                <p className="font-semibold">{s.symbol}</p>
                <p className="text-xs text-muted">{s.name}</p>
              </div>
              <p>${s.price.toFixed(2)}</p>
              <p className={s.dayChangePct >= 0 ? "text-bull" : "text-bear"}>
                {s.dayChangePct >= 0 ? "+" : ""}
                {s.dayChangePct.toFixed(2)}%
              </p>
              <p className="text-slate-200">{classifyCandidate(s.score.total)}</p>
              <p className="font-semibold text-accent">{s.score.total.toFixed(1)} / 100</p>
              <div className="flex items-center gap-2">
                <RiskBadge risk={s.riskLabel} />
                <Link href={`/stocks/${s.symbol}`} className="text-sm text-accent hover:underline">
                  상세
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Disclaimer />
    </main>
  );
}
