import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Pinged by a Vercel cron (see vercel.json) so the free Supabase project
// registers activity and isn't paused after 7 days of inactivity.
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({ ok: true, at: new Date().toISOString() });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
