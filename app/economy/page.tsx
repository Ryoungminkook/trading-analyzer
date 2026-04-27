import { economicEvents } from "@/lib/mockData";

const impactTone = {
  Positive: "text-emerald-300 bg-emerald-500/15 border-emerald-500/40",
  Neutral: "text-sky-300 bg-sky-500/15 border-sky-500/40",
  Negative: "text-rose-300 bg-rose-500/15 border-rose-500/40"
};

export default function EconomyPage() {
  return (
    <main className="space-y-4">
      <h2 className="text-xl font-semibold">경제 흐름 분석</h2>
      <p className="text-sm text-muted">
        금리, CPI, FOMC, 실업수당 청구건수 등 주요 이벤트를 시장 영향 관점으로 분류합니다.
      </p>
      <div className="grid gap-3">
        {economicEvents.map((event) => (
          <article key={`${event.timeET}-${event.title}`} className="card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-semibold">{event.title}</h3>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted">{event.timeET} ET</span>
                <span className={`rounded-md border px-2 py-1 text-xs ${impactTone[event.impact]}`}>
                  {event.impact === "Positive"
                    ? "긍정"
                    : event.impact === "Neutral"
                      ? "중립"
                      : "부정"}
                </span>
              </div>
            </div>
            <p className="mt-2 text-sm text-slate-300">{event.note}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
