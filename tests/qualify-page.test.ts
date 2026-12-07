/**
 * AEGIS B-01 (7 Dec 2026): /how-to-qualify may not offer an online hold or
 * call an estate "open now" while no offering is open.
 */
import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { SiteQualify } from "../app/_assemblies/site/pages";
import { openVehicles } from "../constants/vehicles";
import * as React from "react";

/* The page is JSX under the classic transform here, which looks for React by name. */
(globalThis as { React?: typeof React }).React = React;

describe("how to qualify", () => {
  const html = renderToStaticMarkup(SiteQualify());

  it("asks for the deposit by bank transfer, never online", () => {
    expect(html).toContain("bank transfer into escrow");
    expect(html).not.toMatch(/units online|paid online/i);
  });

  it("names no estate as open while none is", () => {
    expect(openVehicles()).toEqual([]);
    expect(html).not.toContain("open now");
    expect(html).toContain("No offering is open to reserve today");
  });
});
