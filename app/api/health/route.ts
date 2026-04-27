import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "us-stock-trading-analyzer",
    now: new Date().toISOString()
  });
}
