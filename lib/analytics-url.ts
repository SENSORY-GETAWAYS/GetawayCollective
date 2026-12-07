/**
 * What an address may look like before it leaves the browser for Vercel.
 *
 * Query strings and fragments are dropped: they can carry a hold reference,
 * a sign-in token or an email address. The Office and the API are never
 * reported, matching lib/visits.ts.
 */
export function scrubAnalyticsUrl(raw: string): string | null {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (/^\/(api|office)(\/|$)/.test(url.pathname)) return null;
  return `${url.origin}${url.pathname}`;
}
