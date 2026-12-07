/**
 * AEGIS O-01: `constants/vehicles.ts` ships to the browser, so the register's
 * words and an unpublished promoters' stake must not be written in it.
 */
import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import * as React from "react";
import { SiteChapter } from "../app/_assemblies/site/pages";
import { GET } from "../app/api/brochure/[vehicle]/route";
import { CONFLICT_FLAGS, VEHICLES } from "../constants/vehicles";
import { CONFLICTS } from "../constants/vehicle-conflicts";

const files = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(join(dir, e.name)) : /\.tsx?$/.test(e.name) ? [join(dir, e.name)] : []);

describe("what the browser may know", () => {
  it("flags every registered conflict, and only those", () => {
    expect(CONFLICT_FLAGS).toEqual(CONFLICTS.map((c) => ({
      id: c.id, vehicle: c.vehicle, severity: c.severity,
      ...(c.what.includes("SETTLED") ? { settled: true } : {}),
      ...(c.severity === "blocking" ? { what: c.what } : {}),
    })));
  });

  it("imports the register's words from no page, component or library", () => {
    const importers = ["app", "lib", "constants", "content"].flatMap(files)
      .filter((f) => /from\s+["'][^"']*vehicle-conflicts["']|import\(\s*["'][^"']*vehicle-conflicts/.test(readFileSync(f, "utf8")));
    expect(importers).toEqual([]);
  });

  it("prints Wildwood's six reasons on the investment page and the brochure", async () => {
    (globalThis as any).React = React;
    const reasons = [
      "The estate costs half again what the cap allows.",
      "The vehicle does not yet control the land it is being funded to build on.",
      "The facility is two figures.",
      "Cost per key is over its own ratified cap on both key types.",
      "The revenue this vehicle states and the revenue it was modelled on are different measurements.",
      "The land is deployed at a third of what the model values it at.",
    ];
    const page = (SiteChapter({ path: "/collection/[vehicle]/investment", param: "wildwood" }) as any).props.html as string;
    const brochure = await (await GET(new Request("https://x.invalid"), { params: Promise.resolve({ vehicle: "wildwood" }) })).text();
    const stake = /1\.6 Cr|1\.60 Cr|1,60,00,000/;
    for (const text of [page, brochure]) {
      for (const r of reasons) expect(text).toContain(r);
      expect(text).not.toContain("a blocking item on the register");
    }
    for (const r of reasons) expect(r).not.toMatch(stake);
  });

  it("writes no unpublished promoters' stake as a figure", () => {
    const source = readFileSync("constants/vehicles.ts", "utf8");
    for (const v of VEHICLES.filter((x) => x.offering.promoterPrivate)) {
      expect(source, v.key).not.toContain(`promoter: ${v.offering.promoter / 10000n}_0000n`);
      expect(v.offering.promoter + v.offering.offered, v.key).toBe(v.offering.totalEquity);
    }
  });
});
