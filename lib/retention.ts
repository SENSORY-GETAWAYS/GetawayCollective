/**
 * RETENTION PURGE — what may be deleted, and nothing else
 *
 * Founder, 7 Dec 2026 (register item 16). The job counts by default and
 * deletes only on two separate switches (app/api/cron/retention-purge). It is
 * not scheduled.
 *
 * Interim ruling R-43: until the published Privacy notice changes, it governs
 * over the LEG-001 draft, so correspondence is kept 36 months, not 24.
 * Do not switch execute on while anything in NOT_BUILT is outstanding.
 *
 * AN ALLOW LIST, NOT AN EXCLUSION LIST. Three tables can be reached:
 * inbound_contact, auth_session and auth_verification_token. The event log,
 * every ownership, capital, governance and KYC record, and the delivery
 * record are not named here, so no change of data can put them in reach.
 */
import { inArray, lt } from "drizzle-orm";
import { inboundContact } from "./events/schema";
import { sessions, verificationTokens } from "./auth/schema";
import { investor } from "../generated/db-schema";
import { eventDb } from "./events/store";

export const ENQUIRY_MONTHS = 36;
export const SIGN_IN_DAYS = 90;

/** The enquiry sources this may delete. Deposits are money records; the waitlist holds an order of joining; Signal is a subscription. */
export const PURGEABLE_SOURCES: ReadonlySet<string> = new Set(["dossier", "iris"]);

export interface ContactFacts {
  readonly contactId: string;
  readonly email: string;
  readonly source: string;
  readonly investorId: string | null;
  readonly receivedAt: string | Date;
}

const address = (e: string) => e.toLowerCase().trim();

export function monthsBefore(now: Date, months: number): Date {
  const d = new Date(now);
  d.setUTCMonth(d.getUTCMonth() - months);
  return d;
}

/**
 * Pure: which contact rows are past their period. A person is kept whole if
 * anything newer exists under their address, if they ever started a deposit,
 * or if they are, or were linked to, an investor.
 */
export function expiredEnquiries(rows: readonly ContactFacts[], investorEmails: readonly string[], now: Date): string[] {
  const cutoff = monthsBefore(now, ENQUIRY_MONTHS).getTime();
  const keep = new Set(investorEmails.map(address));
  for (const r of rows) {
    if (r.investorId || r.source.startsWith("deposit-") || !(new Date(r.receivedAt).getTime() < cutoff)) keep.add(address(r.email));
  }
  return rows.filter((r) => PURGEABLE_SOURCES.has(r.source) && !keep.has(address(r.email))).map((r) => r.contactId);
}

export interface PurgeReport {
  readonly mode: "dry-run" | "deleted";
  readonly enquiries: number;
  readonly sessions: number;
  readonly signInTokens: number;
  /** Named so a count of zero is never read as "done". */
  readonly notBuilt: readonly string[];
}

const NOT_BUILT = [
  "unsubscribed Signal addresses: no unsubscribe is recorded anywhere",
  "purge audit event: no event type is declared for it",
];

export async function runPurge(execute: boolean, now: Date = new Date()): Promise<PurgeReport | null> {
  const d = eventDb();
  if (!d) return null;
  const contacts = await d.select({
    contactId: inboundContact.contactId, email: inboundContact.email, source: inboundContact.source,
    investorId: inboundContact.investorId, receivedAt: inboundContact.receivedAt,
  }).from(inboundContact);
  const investors = await d.select({ email: investor.email }).from(investor);
  const ids = expiredEnquiries(contacts, investors.flatMap((i) => (i.email ? [i.email] : [])), now);

  const before = new Date(now.getTime() - SIGN_IN_DAYS * 86_400_000);
  const oldSessions = lt(sessions.expires, before);
  const oldTokens = lt(verificationTokens.expires, before);

  let s: number, t: number;
  if (execute) {
    for (let i = 0; i < ids.length; i += 500) {
      await d.delete(inboundContact).where(inArray(inboundContact.contactId, ids.slice(i, i + 500)));
    }
    s = (await d.delete(sessions).where(oldSessions).returning({ x: sessions.userId })).length;
    t = (await d.delete(verificationTokens).where(oldTokens).returning({ x: verificationTokens.identifier })).length;
  } else {
    s = (await d.select({ x: sessions.userId }).from(sessions).where(oldSessions)).length;
    t = (await d.select({ x: verificationTokens.identifier }).from(verificationTokens).where(oldTokens)).length;
  }
  return { mode: execute ? "deleted" : "dry-run", enquiries: ids.length, sessions: s, signInTokens: t, notBuilt: NOT_BUILT };
}
