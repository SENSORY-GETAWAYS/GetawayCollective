/**
 * THE CONFLICTS REGISTER, in words. Internal.
 *
 * Kept out of `constants/vehicles.ts` because that file ships to the browser
 * (AEGIS O-01, 7 Dec 2026). Do not import this from a page or a component.
 */
import type { Conflict } from "./vehicles";

/**
 * Six, and not one of them is mine to resolve.
 *
 * C-01 and C-02 came flagged in the intake. C-03 to C-06 fell out of
 * reading the sheets against each other and against the existing canon.
 * Severity is about the reader, not about the size of the discrepancy: a
 * conflict is blocking when a prospective partner could act on the wrong
 * side of it.
 */
export const CONFLICTS: readonly Conflict[] = [
  /* ── Wildwood · registered 20 Sep 2026 ──────────────────────────────
     Six of these are blocking, which is why this vehicle has no public
     surface. Its own financial model says so first: the risk register
     reads "OPEN — CP-1 / CP-2 · Do not close equity". None of them is
     mine to settle and none should be settled quickly. */
  {
    id: "C-11", vehicle: "wildwood", severity: "blocking",
    what: "The estate costs half again what the cap allows.",
    sides: [
      "LLP intake, capital stack: development cap ₹6.00 Cr",
      "WLD-09-CA-001 R0 and the design canon: derived cost ₹9.89 Cr ex-land, +65%",
      "This stack, from the founder's structure: ₹2.50 Cr equity + ₹3.975 Cr facility = ₹6.475 Cr",
    ],
    why:
      "The model and the canon both call the overrun the governing finding, and spending beyond " +
      "the cap is a reserved matter. A partner subscribing today would be funding a scheme whose " +
      "own documents say it cannot be built for the money.",
    settledBy: "A scheme that fits ₹6 Cr, a raised cap, or a written decision to fund the gap",
  },
  {
    id: "C-12", vehicle: "wildwood", severity: "blocking",
    what: "The vehicle does not yet control the land it is being funded to build on.",
    sides: [
      "CP-1: registered long-term lease, mortgageable, ≥30 years, lender-consented — PENDING",
      "CP-2: title opinion and encumbrance certificate from counsel — PENDING",
      "WLD-09-CA-001 risk register: \"OPEN — CP-1 / CP-2 · Do not close equity\"",
    ],
    why:
      "The sponsor's 60% IS the land. Until the lease is registered the vehicle holds an " +
      "intention, and the one document that models this raise says in terms not to close equity " +
      "against it.",
    settledBy: "The registered lease and the title opinion, in that order",
  },
  {
    id: "C-13", vehicle: "wildwood", severity: "blocking",
    what: "The facility is two figures.",
    sides: [
      "LLP intake, capital stack: ₹3.975 Cr, noted as the planned initial draw",
      "WLD-09-CA-001: ₹5.0 Cr, the ratified sanction ceiling, drawn in full",
    ],
    why:
      "Debt service is stage 5 of the waterfall and it is senior to the partners. A ₹1.025 Cr " +
      "difference in the facility is a difference in what reaches stage 6, and no sanction letter " +
      "exists for either number.",
    settledBy: "The sanction letter",
  },
  {
    id: "C-14", vehicle: "wildwood", severity: "blocking",
    what: "Cost per key is over its own ratified cap on both key types.",
    sides: [
      "Ratified caps: ₹40.00 L per Water key, ₹35.00 L per Grove key",
      "Derived: ₹44.81 L and ₹38.87 L — the model marks this risk TRIGGERED",
    ],
    why:
      "The package reconciliation that produces the ₹6.00 Cr cap is built from the capped " +
      "figures. If the derived costs are right the cap cannot hold, which is C-11 arriving from " +
      "the other direction.",
    settledBy: "A priced tender against the frozen scheme",
  },
  {
    id: "C-15", vehicle: "wildwood", severity: "blocking",
    what: "The revenue this vehicle states and the revenue it was modelled on are different measurements.",
    sides: [
      "LLP intake: ₹4.818 Cr, rooms only, 365 operating days",
      "WLD-09-CA-001: rooms plus café, estate experiences and buyouts, on 350 days — the model " +
        "flags the 365-to-350 change as a correction to the pitch",
    ],
    why:
      "The waterfall runs on gross revenue, so the basis decides every stage below it. The two " +
      "bases are not comparable and the stated yield inherits whichever one is used.",
    settledBy: "Which base the waterfall runs on, and on how many operating days",
  },
  {
    id: "C-16", vehicle: "wildwood", severity: "blocking",
    what: "The land is deployed at a third of what the model values it at.",
    sides: [
      "Founder, 20 Sep 2026: ₹1.50 Cr, which is what the sponsor's 60% is struck on",
      "WLD-09-CA-001: ₹38 L per acre indicative, which is ₹4.56 Cr for the 12 acres",
    ],
    why:
      "The deployed value sets the sponsor's share and therefore every partner's. The model calls " +
      "its own figure indicative and not an appraisal, so this is not a contradiction of fact so " +
      "much as an unpriced asset — and the price is the whole cap table.",
    settledBy: "An independent valuation, which the model already lists as a formation cost",
  },
  {
    id: "C-17", vehicle: "wildwood", severity: "advisory",
    what: "Neither the brand nor the property code is ratified.",
    sides: [
      "Draft property canon cover: ESKAPE",
      "LLP intake: no brand recorded for this property",
      "The code WLD is on five filenames; the canon holds it open and asks for a ruling",
    ],
    why:
      "Advisory rather than blocking because no figure moves with it, and because changing the " +
      "operator or brand is already a reserved matter. It decides the design pack and the price " +
      "position, so it should not remain open long.",
    settledBy: "A ruling on the brand, and on whether WLD is the code",
  },
  {
    id: "C-01", vehicle: "solace", severity: "advisory",
    what: "Site area disagrees with the portfolio registry.",
    sides: [
      "Intake sheet 2: 1.55 acres (0.20 owned + 1.35 leased)",
      "Spatial ledger: site area 0.6 acres, buildable envelope 0.2 acres",
    ],
    why:
      "The ledger narrows this rather than settling it. Its 0.2-acre buildable envelope matches the " +
      "intake's 0.20 owned exactly, which suggests the registry measures the owned parcel and the " +
      "intake measures owned plus leased. That is a reading, not a confirmation, and the difference " +
      "decides what a partner is told they have a share of.",
    settledBy: "Confirmation that 0.6 acres is the owned parcel and 1.55 includes the lease",
  },
  {
    id: "C-02", vehicle: "coorgcreek", severity: "advisory",
    what: "The vehicle is The Creek. Its name says otherwise. — SETTLED 4 Aug 2026",
    sides: [
      "Intake: Coorg Coffee Creek LLP, 10 acres, 20 keys",
      "Spatial ledger: The Creek, Coorg, 10.0 acres, 5.0 buildable, 20 keys",
    ],
    why:
      "Founder confirmed the Coorg vehicle is The Creek, which the matching area and key count had " +
      "already suggested. What remains is only the name: 'Coorg Coffee Creek' borrows its middle " +
      "word from Coffee Fields Forever, a different estate three acres in size, and a reader " +
      "searching either name should not land on the wrong ground. Kept as advisory so the naming " +
      "is fixed deliberately rather than forgotten.",
    settledBy: "Settled. The registered name is the remaining tidy-up.",
  },
  {
    id: "C-03", vehicle: "solace", severity: "advisory",
    what: "The capital stack disagrees with the offering sheet. — SETTLED 20 Sep 2026",
    sides: [
      "Sheet 3 (Capital stack): equity ₹2.00 Cr, project ₹5.00 Cr",
      "Sheet 4 (Units & ladder): equity ₹2.50 Cr, offering ₹1.50 Cr, project ₹5.50 Cr",
      "Sheet 4 units: 4 × ₹25 lakh = ₹1.00 Cr, which is ₹50 lakh short of its own offering",
    ],
    why:
      "The 16:21 intake cut Solace from six units to four without moving the offering, so sheet 4 " +
      "now contradicts itself as well as sheet 3 — by the same ₹50 lakh. Both discrepancies " +
      "disappear if equity is ₹2.00 Cr with a ₹1.00 Cr promoter stake and a ₹1.00 Cr offering, " +
      "which is sheet 3 plus four units at their stated price. That reading is arithmetically " +
      "clean and it is not what sheet 4 says.",
    settledBy:
      "Settled 20 Sep 2026: the offering is ₹1.00 Cr, four units of ₹25 lakh, on sheet 3's ₹2.00 Cr equity with a ₹1.00 Cr sponsor stake. Sheet 4's ₹1.50 Cr was the figure left behind when the intake was cut from six units to four.",
  },
  {
    id: "C-04", vehicle: "slowspace", severity: "advisory",
    what: "Site area disagrees with the figure the platform has been showing. — SETTLED 20 Sep 2026; re-ruled 7 Dec 2026 at 0.29 acre",
    sides: [
      "Intake sheet 2: .3 acres · dual frontage",
      "Spatial ledger, genesis registry (16:20): Confluence 0.3",
      "Spatial ledger, land profile: a larger site figure, since superseded",
      "app/_assemblies/data.ts, from the site dossier: 1.42 acres",
    ],
    why:
      "The 16:20 ledger changed its registry row for Confluence to 0.3 and left its own " +
      "land-and-development profile unchanged. Two of the four sources now say 0.3, which makes " +
      "that the likeliest figure and makes the ledger internally inconsistent. Still blocking, and " +
      "for the same reason as before: this is the vehicle with five of six units already " +
      "subscribed, and somebody has been shown one of these numbers.",
    settledBy:
      "Settled 20 Sep 2026 at 0.3 acres, dual frontage, as the intake and the genesis registry both stated. A ruling of 15 Oct 2026 for the larger figure was withdrawn: on 7 Dec 2026 the founder ruled 29 cents.",
  },
  {
    id: "C-05", vehicle: "solace", severity: "advisory",
    what: "The waterfall closes, but no reserve floor is set. — SETTLED 4 Aug 2026",
    sides: [
      "Waterfall: 4,000 · 1,500 · 250 · 250 · 2,308 · 1,692 = 10,000 bps",
      "Reserve floor: still blank, on both this vehicle and its sinking fund stage",
    ],
    why:
      "The six stages now close at 100%, so a partner share can finally be computed. What is still " +
      "absent is the floor stage 6 is tested against — L1-16 §2.6a stops a distribution that would " +
      "take the reserve below it, and with no floor that test cannot run at all.",
    settledBy: "The reserve floor for this vehicle",
  },
  {
    id: "C-06", vehicle: "slowspace", severity: "advisory",
    what: "The unit structure disagrees with the modelled canon. — SETTLED 20 Sep 2026",
    sides: [
      "Intake sheet 4: 6 units at ₹40,00,000, 5 subscribed, 1 available",
      "app/_assemblies/slowspace.ts: 20 units at ₹20,00,000, 11 subscribed, 45% remaining, no promoter",
    ],
    why:
      "These are different instruments, not different roundings. The intake introduces a 40% " +
      "sponsor stake the canon does not model, and moves availability from 45% to 10%. The public " +
      "offering page currently reads from the canon.",
    settledBy:
      "Settled 20 Sep 2026: six units of ₹40,00,000 with the sponsor stake, per the intake. slowspace.ts published twenty units of ₹20,00,000 and no sponsor; it was the wrong one.",
  },
  {
    id: "C-07", vehicle: "coorgcreek", severity: "advisory",
    what: "The brand disagrees.",
    sides: [
      "Intake sheet 2: SlowSpace brand",
      "Spatial ledger: The Creek is ESKAPE",
    ],
    why:
      "Both Coorg estates in the ledger are ESKAPE and the intake puts this one under SlowSpace. " +
      "The brand decides which design pack, which price position and which name a partner is " +
      "buying into, so it is not a labelling detail.",
    settledBy: "Which brand The Creek is being developed under",
  },
  {
    id: "C-08", vehicle: "solace", severity: "advisory",
    what: "The studios exceed the platform's own maximum.",
    sides: [
      "Spatial ledger, SOLACE sheet: keys at 565 sqft",
      "Platform financial constitution: maximum standard key size 550 sqft",
    ],
    why:
      "Fifteen square feet, and the standard is stated in the same document. Either Solace is a " +
      "declared exception or the maximum has moved; leaving it unstated makes the constitution " +
      "decorative. constants/spatial.ts reports it on every render.",
    settledBy: "Whether Solace is an exception or the standard is now 565",
  },
  {
    id: "C-09", vehicle: "slowspace", severity: "advisory",
    what: "Entitlement begins five months after construction ends. — SETTLED 20 Sep 2026",
    sides: [
      "Intake sheet 6: entitlement begins at handover, Jan 2028",
      "Spatial ledger gantt: Confluence runs Sep 2026 – Aug 2027",
    ],
    why:
      "A partner subscribing today is told when they can first use the place. The two documents " +
      "disagree by five months, and the earlier date is the one in the construction programme " +
      "while the later one is in the document a partner reads.",
    settledBy:
      "Settled 20 Sep 2026: handover, Jan 2028. The date subscribers were given stands; the programme's Aug 2027 finish is the building, not the entitlement.",
  },
  {
    id: "C-18", vehicle: "coorgcreek", severity: "advisory",
    what: "The survey measures more land than the deed conveys.",
    sides: [
      "Sale deed, 21 Jun 2024: 8.00 acres at Cherala",
      "Total-station survey, 4 Aug 2023: 9.46 acres, with three different totals on its own sheet",
    ],
    why:
      "The capital plan, the cost plan and every drawing stand on the deed's 8.00 acres, and the " +
      "land is contributed at a figure struck on it. The survey has not been read by a surveyor " +
      "against the deed, so which boundary the plan sits inside is not yet established.",
    settledBy: "A surveyor's reading of the survey against the deed",
  },
  {
    id: "C-19", vehicle: "coorgcreek", severity: "advisory",
    what: "The vehicle states an order of payment; the canon states six shares.",
    sides: [
      "LLP intake, 4 Aug 2026: six stages as shares of gross revenue (40 / 15 / 2.5 / 2.5 / 15 / 25)",
      "Capital structure CRK-09-CA-006, 2 Oct 2026: an order of payment, the lender ahead of every partner, no share fixed",
    ],
    why:
      "The record now carries the order of 2 Oct, and the public page shows it. It is advisory and " +
      "not blocking because nothing is published from the superseded side. It is recorded because " +
      "the platform's own account of a waterfall, on How it works, still describes six shares, and " +
      "because the operator's fee inside tier two is not ruled, so what reaches a partner cannot yet be computed.",
    settledBy: "The founder: whether this vehicle keeps the order of payment, and the operator's fee",
  },
  {
    id: "C-20", vehicle: "coorgcreek", severity: "advisory",
    what: "Who the designated partners are, and what Getaway Collective is to this vehicle.",
    sides: [
      "LLP intake, 4 Aug 2026: Getaway Collective is the designated partner and is paid from one stage of the waterfall",
      "Draft term sheets CRK-09-CT-001, 2 Oct 2026: the founders are the designated partners; Getaway Collective introduces participants and nothing else, and its fee is not ruled",
    ],
    why:
      "The record now carries the term sheets' position. The site at large still says Getaway " +
      "Collective governs every vehicle and is paid from a disclosed stage; for this vehicle that " +
      "is no longer what the documents propose. The term sheets are a draft for counsel.",
    settledBy: "The founder and counsel: the platform's role at this vehicle, and whether it may take a fee",
  },
  {
    id: "C-10", vehicle: "coorgcreek", severity: "advisory",
    what: "The Creek is SlowSpace, not ESKAPE. — SETTLED 4 Aug 2026",
    sides: [
      "Spatial ledger registry and codex: The Creek is ESKAPE, T3 Flagship (ESKAPE-class)",
      "Founder, 4 Aug 2026: all three vehicles in scope are SlowSpace",
    ],
    why:
      "Scope resolves C-07 in the founder's favour, and the ledger has not caught up — its Creek " +
      "codex still reads T3 FLAGSHIP (ESKAPE-CLASS). Recorded rather than closed silently, because " +
      "the brand decides the design pack and the price position, and the ledger will be read again " +
      "by somebody who was not in this conversation.",
    settledBy: "Settled. The ledger needs updating to match.",
  },
];
