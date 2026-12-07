/**
 * The purge, asserted: what it may delete, what it must keep, and that it
 * deletes nothing unless told twice.
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { expiredEnquiries, type ContactFacts } from "../lib/retention";

const NOW = new Date("2026-12-07T00:00:00Z");
const OLD = "2023-01-01T00:00:00Z";
const row = (contactId: string, over: Partial<ContactFacts> = {}): ContactFacts =>
  ({ contactId, email: `${contactId}@example.invalid`, source: "dossier", investorId: null, receivedAt: OLD, ...over });

describe("expired enquiries", () => {
  it("takes an old enquiry from a stranger", () => {
    expect(expiredEnquiries([row("a"), row("b", { source: "iris" })], [], NOW)).toEqual(["a", "b"]);
  });

  it("keeps anything inside 36 months, and the person's older rows with it", () => {
    const rows = [row("a"), row("a2", { email: "A@example.invalid", receivedAt: "2026-01-01T00:00:00Z" })];
    expect(expiredEnquiries(rows, [], NOW)).toEqual([]);
  });

  it("keeps an enquiry 30 months old, as the published Privacy notice says", () => {
    expect(expiredEnquiries([row("a", { receivedAt: "2024-06-07T00:00:00Z" })], [], NOW)).toEqual([]);
  });

  it("keeps investors, linked contacts and anyone who started a deposit", () => {
    const rows = [
      row("inv"), row("linked", { investorId: "i1" }),
      row("dep"), row("dep2", { email: "dep@example.invalid", source: "deposit-intent" }),
    ];
    expect(expiredEnquiries(rows, ["INV@example.invalid"], NOW)).toEqual([]);
  });

  it("never takes the waitlist, Signal or a deposit row", () => {
    const rows = ["waitlist", "signal", "deposit-paid"].map((source) => row(source, { source }));
    expect(expiredEnquiries(rows, [], NOW)).toEqual([]);
  });

  it("keeps a row whose date cannot be read", () => {
    expect(expiredEnquiries([row("a", { receivedAt: "not a date" })], [], NOW)).toEqual([]);
  });
});

describe("the endpoint", () => {
  afterEach(() => { vi.unstubAllEnvs(); vi.doUnmock("../lib/retention"); vi.resetModules(); });

  const call = async (url: string, auth?: string) => {
    const runPurge = vi.fn(async (execute: boolean) => ({ mode: execute ? "deleted" : "dry-run", enquiries: 0, sessions: 0, signInTokens: 0, notBuilt: [] }));
    vi.doMock("@/lib/retention", () => ({ runPurge }));
    const { GET } = await import("../app/api/cron/retention-purge/route");
    const res = await GET(new Request(url, { headers: auth ? { authorization: auth } : {} }));
    return { res, runPurge };
  };
  const URL_ = "https://x.invalid/api/cron/retention-purge";

  it("does nothing without the secret", async () => {
    vi.stubEnv("CRON_SECRET", "s");
    const { res, runPurge } = await call(URL_, "Bearer wrong");
    expect(res.status).toBe(401);
    expect(runPurge).not.toHaveBeenCalled();
  });

  it.each([
    [URL_, "yes", false],
    [`${URL_}?execute=1`, "", false],
    [`${URL_}?execute=1`, "yes", true],
  ])("%s with the switch %j deletes: %s", async (url, flag, execute) => {
    vi.stubEnv("CRON_SECRET", "s");
    vi.stubEnv("RETENTION_PURGE_EXECUTE", flag as string);
    const { runPurge } = await call(url as string, "Bearer s");
    expect(runPurge).toHaveBeenCalledWith(execute);
  });

  it("is on no clock", () => {
    expect(readFileSync("vercel.json", "utf8")).not.toContain("retention");
  });
});
