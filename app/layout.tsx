import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "US Trading Radar",
  description: "미국 주식 단타/스윙 트레이딩 분석 대시보드"
};

const nav = [
  { href: "/", label: "대시보드" },
  { href: "/scanner", label: "종목 스캐너" },
  { href: "/economy", label: "경제 흐름" }
] as const;

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <div className="mx-auto min-h-screen max-w-7xl px-6 py-6">
          <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs text-accent">US MARKET PRE-OPEN RADAR</p>
              <h1 className="text-2xl font-bold tracking-tight">Trading Insight Hub</h1>
            </div>
            <nav className="flex gap-2">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-200 hover:border-accent/60"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
