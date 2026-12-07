"use client";

/**
 * Vercel Web Analytics and Speed Insights.
 *
 * Neither is loaded where the browser sends Do Not Track or Global Privacy
 * Control. Both scripts and beacons are same-origin (/_vercel/...), so the
 * Content-Security-Policy needs no new source. Production only: in
 * development the packages fetch a script from another origin, which the
 * policy refuses.
 */

import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { scrubAnalyticsUrl } from "@/lib/analytics-url";

function scrubbed<T extends { url: string }>(event: T): T | null {
  const url = scrubAnalyticsUrl(event.url);
  return url ? { ...event, url } : null;
}

export function VercelAnalytics() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
    setAllowed(nav.doNotTrack !== "1" && !nav.globalPrivacyControl);
  }, []);

  if (!allowed || process.env.NODE_ENV !== "production") return null;
  return (
    <>
      <Analytics beforeSend={scrubbed} />
      <SpeedInsights beforeSend={scrubbed} />
    </>
  );
}
