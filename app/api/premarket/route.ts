import { NextResponse } from "next/server";
import {
  buildPremarketCandidates,
  persistPremarketCandidates
} from "@/lib/server/premarket";

export async function GET() {
  const { tradingDate, generatedAt, rows } = await buildPremarketCandidates();
  return NextResponse.json({
    tradingDate,
    generatedAt,
    count: rows.length,
    candidates: rows
  });
}

export async function POST(req: Request) {
  const token = req.headers.get("x-cron-token");
  const auth = req.headers.get("authorization");
  const bearer = auth?.startsWith("Bearer ") ? auth.slice(7) : null;
  const secret = process.env.CRON_SECRET;

  if (secret && token !== secret && bearer !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { tradingDate, generatedAt, rows } = await buildPremarketCandidates();
  const saved = await persistPremarketCandidates(rows);

  return NextResponse.json({
    tradingDate,
    generatedAt,
    count: rows.length,
    storage: saved
  });
}
