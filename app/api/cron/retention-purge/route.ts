/**
 * GET /api/cron/retention-purge — count, or delete, what is past its period
 *
 * Founder, 7 Dec 2026 (register item 16). See lib/retention.ts for what can
 * be reached. NOT in vercel.json: nothing calls this on a clock.
 *
 * A dry run unless both are true: the request says ?execute=1 and the
 * deployment sets RETENTION_PURGE_EXECUTE=yes. Either alone counts only.
 * Authenticated by CRON_SECRET, as /api/cron/notices is. It answers with
 * counts and never with an address.
 */
import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { runPurge } from "@/lib/retention";

export const dynamic = "force-dynamic";

const same = (a: string, b: string) => {
  const x = Buffer.from(a, "utf8"), y = Buffer.from(b, "utf8");
  return x.length === y.length && timingSafeEqual(x, y);
};

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return NextResponse.json({ ok: false, error: "not-configured" }, { status: 503 });
  if (!same(req.headers.get("authorization") ?? "", `Bearer ${secret}`)) {
    return NextResponse.json({ ok: false, error: "unauthorised" }, { status: 401 });
  }
  const execute = new URL(req.url).searchParams.get("execute") === "1" && process.env.RETENTION_PURGE_EXECUTE === "yes";
  try {
    const report = await runPurge(execute);
    if (!report) return NextResponse.json({ ok: false, error: "no-database" }, { status: 503 });
    console.log(`[retention] ${JSON.stringify({ ...report, notBuilt: undefined })}`);
    return NextResponse.json({ ok: true, ...report }, { headers: { "cache-control": "no-store" } });
  } catch {
    return NextResponse.json({ ok: false, error: "purge-failed" }, { status: 503 });
  }
}
