import { describe, expect, it } from "vitest";
import { scrubAnalyticsUrl } from "../lib/analytics-url";

describe("scrubAnalyticsUrl", () => {
  it("drops the query and fragment", () => {
    expect(scrubAnalyticsUrl("https://x.test/status?ref=abc&email=a%40b.co#top")).toBe("https://x.test/status");
  });
  it("never reports the Office or the API", () => {
    for (const p of ["/office", "/office/analytics", "/api/auth/callback/resend"]) {
      expect(scrubAnalyticsUrl(`https://x.test${p}`)).toBeNull();
    }
  });
  it("keeps a public page whose name only starts like a private one", () => {
    expect(scrubAnalyticsUrl("https://x.test/office-workspace-preview")).toBe("https://x.test/office-workspace-preview");
  });
  it("refuses what is not an address", () => {
    expect(scrubAnalyticsUrl("not a url")).toBeNull();
  });
});
