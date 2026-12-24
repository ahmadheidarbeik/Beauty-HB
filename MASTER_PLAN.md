# Beauty Studio | Master Plan

Version 1.0 · Phase 00 · 16 December 2026 · English engineering baseline

## Decision and business objective

Build a short, artist-led consultation for independent bridal makeup artists and small salons in Ahvaz. A client sees two or three feasible variations on her own photo, chooses one with the artist, and leaves with a Persian summary. On the event day the artist can recover the exact agreed settings and the real product choices. The first salon must benefit without other salons, a city directory or a training corpus.

The owner can reach roughly ten businesses. Start with one cooperating artist, then two or three independent pilot salons. Offer the software free for two to three months. Test paid renewal per salon. A salon may include the consultation in a booking or sell it separately. Record these routes separately. No price, conversion uplift or demand forecast is established.

## Scope decisions

| Priority | Deliverable | Boundary |
|---|---|---|
| Core | Guided capture, comparison of approved looks, client preferences, editable artist recipe, session summary and optional recall | Must work without paid APIs, account creation by clients or inventory import |
| Core | Artist profile, available techniques and a small set of real products or artist-approved product families | At least one executable look suffices for first use |
| Conditional | Reference-assisted colour, swatch capture, jawline comparison, optional regional observations | Enable each independently after its own test. Core remains usable when absent |
| Later | Outfit coordination, self-makeup lesson, local barcode lookup, wear comparison, optional commercial connectors | Require evidence of demand, rights, privacy review and a separate decision |
| Excluded | Disease detection, treatment, skin age, beauty scores, automatic face-shape verdicts, biological hydration from selfies, guaranteed shade/finish or wear | No product copy, UI or sales claim may imply these capabilities |

No custom training, fine-tuning, novel reconstruction, mandatory GPU, physical resale, multi-salon data pool, marketplace, live video AR or full stock control in v1. Use ready-made components and ordinary integration. Remove a weak optional feature before undertaking research.

## What success looks like

The client can point to the chosen variation and explain what will change. The artist can name the material and technique for every promised effect, mark uncertainties, and reproduce the instructions after closing the session. A salon can do this without the founder present. The pilot measures these outcomes separately from image generation success.

## Delivery sequence

Estimates are working days for one developer using existing components. They exclude equipment delivery, permission delays, partner scheduling and the pilot itself. Re-estimate after Phase 01. The 29–49 day envelope includes optional integration only where a ready implementation works.

| Phase | Days | Inputs and work | Exit evidence |
|---|---:|---|---|
| 00 · Baseline | 1–2 | Consolidate research, requirements, dependencies, risks and tests | This linked set reviewed in Git |
| 01 · Feasibility | 5–8 | Rights review, device trials, repeated photos, three artist looks, real swatches | [A–D decisions](VALIDATION.md) with pass, defer or stop per feature |
| 02 · Capture | 3–5 | Approved runtime and phone matrix, orientation, single-face and exposure checks, optional reference | Repeatable capture and recovery from poor input |
| 03 · Face and colour | 3–5 | Accepted images, landmarks, optional local observations and shade comparison | Test records separate measured, self-reported and artist-entered values |
| 04 · Preview | 4–7 | Accepted landmarks and approved effect subset | Original preserved, independent edits, deterministic replay, artist review |
| 05 · Selection | 4–7 | Salon profile, palette and recipes | Ineligible looks never recommended, replacements rechecked |
| 06 · Consultation | 4–7 | Persian screens, local recall, branded export and deletion | Complete session on target phones including offline reopen |
| 07 · Release checks | 5–8 | Integrated candidate | [Release checks](VALIDATION.md), evidence and owner release decision |
| 08 · Pilot | 2–3 months | Two or three trained salons, free trial | Measured use, renewal decisions and support burden |

Phases 02–07 describe the production build. Phase 01 uses disposable evaluations of existing tools. A test failure does not authorize a new algorithm. If core previews fail, pause and ask the owner whether a consultation-only product still has value.

## Operating agreement

The owner approves scope changes, phase transitions, new external services and publication. The developer prepares the evidence. A participating artist owns technique and product substitutions. The client controls retention and sharing. No participant can approve someone else's consent.

Use main as the accepted baseline. For future changes use a short branch such as phase/01-feasibility. Record the base commit, scope, changed files, test outcomes, unresolved risks and rollback target in a review. Keep a phase decision under docs/decisions/ when that decision actually occurs. Update this plan and the README status together when scope changes. Revert an accepted change through a reviewed commit. Preserve prior evidence.

This document governs scope. [Contracts](CONTRACTS.md) govern behavior, [evidence](EVIDENCE.md) governs dependency claims and [validation](VALIDATION.md) governs acceptance. Resolve conflicts explicitly before implementation. Thresholds are proposed engineering targets, adjustable with a dated rationale before measuring a candidate.

## Immediate handoff

The next decision is whether to authorize Phase 01. Its first deliverable is a verified dependency record and a repeatable comparison on one Android phone. Use existing lighting, a stand and a neutral reference. Borrow or acquire a single documented colour target only for the colour experiment. Do not buy kits for ten salons, publish a demo or collect client photos during Phase 00.
