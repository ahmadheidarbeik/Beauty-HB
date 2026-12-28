# Phase 01 Final Remediation Backlog

**Project:** Beauty Studio / CMeIn
**Repository:** `nematisajjad8717-ship-it/beauty-studio`
**Audited branch:** `phase-01/work-audit-2026-12-27`
**Audited commit:** `bce2447`
**Backlog date:** 2026-12-28
**Owner:** Engineer Ahmad (decision authority), Babak (implementation), Bahram (independent review)

---

## 1. Backlog Prioritization Scheme

| Priority | Definition | Examples |
|----------|------------|----------|
| P0 | Critical blockers — Phase 01 cannot close without resolution | Device testing of R1/R2, HTTPS certificate trust on iPhone |
| P1 | Required before Phase 01 closure | Gates A–D device testing, Owner license decisions |
| P2 | Required before commercial distribution | CI browser-app validation, TypeScript in CI |
| P3 | Deferred improvements | Documentation updates after device testing |

---

## 2. Prioritized Backlog Items

### P0 — Critical Blockers (Phase 01 cannot close without resolution)

#### P0-1: Device-level testing of R1 (camera lifecycle) on iPhone 17 Pro Max

| Field | Value |
|-------|-------|
| Description | Test camera start failure paths on iOS Safari: deny permission, no camera available, video timeout. Verify stream tracks released on all failure paths. |
| Evidence | R1 source-fixed in commit `ce6a153` (camera-manager.js), NOT device-tested. PR #2 Finding C identified four cleanup gaps, all fixed in source. |
| Risk | High — unhandled camera failures could leak MediaStream tracks, hang timeouts, or crash the page |
| Action | Execute camera failure scenarios on physical iPhone 17 Pro Max (iOS 27.2.1, Safari) with HTTPS server on port 8443 |
| Responsible | Engineer Ahmad (device) + Babak (test execution) |
| Dependency | iPhone device, HTTPS certificate trusted on iOS (P0-3) |
| Acceptance criteria | All camera failure modes release tracks; no hanging timeout handles; no event listeners left attached |

#### P0-2: Device-level testing of R2 (face ambiguity) on iPhone 17 Pro Max

| Field | Value |
|-------|-------|
| Description | Test face detection ambiguity on iOS Safari: single-face accept, dominant-primary-with-smaller-background accept, ambiguous equal-size multi-face reject. Verify 0.85 threshold behavior on target device. |
| Evidence | R2 source-fixed in commit `ce6a153` (engine-local.js/ts lines 94–109), NOT device-tested. PR #2 Finding A identified threshold as provisional. |
| Risk | High — ambiguous faces may pass undetected or valid faces may be incorrectly rejected |
| Action | Execute face detection test cases on physical iPhone 17 Pro Max with local HTTPS server |
| Responsible | Engineer Ahmad (device) + Babak (test execution) |
| Dependency | iPhone device, HTTPS certificate trusted on iOS (P0-3) |
| Acceptance criteria | Correct accept/reject for all three test cases; threshold behavior documented with actual device measurements |

#### P0-3: HTTPS certificate trust installation on iPhone

| Field | Value |
|-------|-------|
| Description | Install ca-cert.cer on iPhone 17 Pro Max and enable trust in Settings > General > About > Certificate Trust Settings for "CMeIn Local Test CA". |
| Evidence | CA certificate generated with CA=TRUE, critical. Server certificate (CA=FALSE, EKU=TLS Server Auth, SANs include IP 192.168.1.114) signed by CA. All assets verified HTTP 200 over HTTPS on port 8443. |
| Risk | Medium — iOS Safari blocks getUserMedia over HTTP; camera features unusable without HTTPS trust |
| Action | Transfer ca-cert.cer to iPhone via AirDrop/email; install profile; enable trust in Certificate Trust Settings |
| Responsible | Engineer Ahmad |
| Dependency | iPhone device, ca-cert.cer file (available at C:\Users\Ahmad\AppData\Local\Temp\kilo\certs\ca-cert.cer) |
| Acceptance criteria | Certificate trusted on iPhone; Safari indicates secure context; camera permission dialog appears over HTTPS |

---

### P1 — Required Before Phase 01 Closure

#### P1-1: Gate A device testing (capture and offline)

| Field | Value |
|-------|-------|
| Description | Execute 5 people × 2 phones × 3 captures (30 attempts). Record first-pass and guided-retry outcomes. Test offline restart and fresh-session execution of all three looks. |
| Evidence | Gate A NOT TESTED. EVIDENCE.md has historical S24 FE offline PASS (one device only). |
| Risk | High — capture feasibility and offline behavior unknown on target devices |
| Action | Arrange 5 participants and 2 phones; execute capture protocol; test offline mode |
| Responsible | Engineer Ahmad |
| Dependency | 5 participants, 2 phones (one Android preferred), test devices |
| Acceptance criteria | ≥27/30 accepted within one retry; ≥13/15 per device; all three looks render offline after provisioning |

#### P1-2: Gate B artist review (preview and feasibility)

| Field | Value |
|-------|-------|
| Description | Define 15 source/look pairs. Conduct artist review of lip boundary, eye placement, unintended skin changes, recognizability. Count severe distortions. |
| Evidence | Gate B NOT TESTED. Historical owner approval only (not independently verified). |
| Risk | High — artist acceptance and effect quality unknown |
| Action | Define source/look pairs; conduct artist review session; document judgments |
| Responsible | Engineer Ahmad + participating artist |
| Dependency | Artist availability, 15 test images, three effect implementations |
| Acceptance criteria | 12/15 usable; ≥4/5 per retained style; zero severe distortions; artist accepts previews |

#### P1-3: Gate C colour testing (CIEDE2000, swatch trials)

| Field | Value |
|-------|-------|
| Description | Acquire multi-patch colour target. Conduct swatch trials under repeated capture conditions. Compute CIEDE2000 distances. Establish held-out reference checks. |
| Evidence | Gate C NOT TESTED. No colour measurement setup exists. |
| Risk | High — colour accuracy unvalidated; assisted colour decision blocked |
| Action | Acquire colour target; conduct trials; compute CIEDE2000; Owner decision on C4 |
| Responsible | Engineer Ahmad |
| Dependency | Colour target, test devices, controlled lighting |
| Acceptance criteria | Stable colour readings across repeated captures; CIEDE2000 calculations documented; Owner decision recorded |

#### P1-4: Owner decision — Beauty Studio project license (R3)

| Field | Value |
|-------|-------|
| Description | Establish Beauty Studio project license, separate from CMeIn MIT license. Required before any distribution. |
| Evidence | MASTER_PLAN.md line 49; Issue #1 decision inputs; no Beauty Studio LICENSE file exists |
| Risk | Medium — no project license means unclear redistribution terms for project code |
| Action | Owner selects and documents project license |
| Responsible | Engineer Ahmad |
| Dependency | None |
| Acceptance criteria | Documented project license in repository |

#### P1-5: Owner decision — MediaPipe WASM third-party obligations (R4)

| Field | Value |
|-------|-------|
| Description | Decide whether to proceed with unresolved @mediapipe/tasks-vision@0.10.14 WASM third-party notice/source obligations, or defer commercial distribution. |
| Evidence | EVIDENCE.md Phase 01 licensing audit; MediaPipe issue #6431 closed as stale, not resolved |
| Risk | High — commercial distribution blocked until resolved |
| Action | Owner documents decision: proceed with caveats or defer commercial distribution |
| Responsible | Engineer Ahmad |
| Dependency | None |
| Acceptance criteria | Documented decision with rationale |

#### P1-6: Owner decision — Assisted colour enable/defer/stop (C4)

| Field | Value |
|-------|-------|
| Description | Decide whether to enable, defer, or stop assisted colour feature. Requires C1–C3 test results first. |
| Evidence | VALIDATION.md lines 38–40; no colour testing performed |
| Risk | Medium — scope decision pending colour validation |
| Action | Owner decision after C1–C3 results available |
| Responsible | Engineer Ahmad |
| Dependency | C1–C3 test results |
| Acceptance criteria | Documented decision with rationale |

---

### P2 — Required Before Commercial Distribution

#### P2-1: CI browser-app validation

| Field | Value |
|-------|-------|
| Description | Add browser-app smoke test to CI workflow (.github/workflows/build.yml). Currently only runs `tsc`. Should launch test.html, verify HTTP 200 for all assets, verify engine loads without console errors. |
| Evidence | PR #2 Finding B — CI only validates TypeScript compilation, no browser execution |
| Risk | Low — CI does not catch runtime or asset loading issues |
| Action | Add CI step to load test.html in headless browser, verify all assets HTTP 200 |
| Responsible | Babak |
| Dependency | CI environment with browser |
| Acceptance criteria | Clean checkout launches test.html; all 8 key assets HTTP 200; zero CMeIn JS errors |

#### P2-2: TypeScript compilation in CI

| Field | Value |
|-------|-------|
| Description | Add `tsc --noEmit --strict` to CI build workflow. TypeScript compiler not currently installed locally. |
| Evidence | Build validation gap identified in source audit |
| Risk | Low — type errors would not be caught before distribution |
| Action | Install TypeScript in CI; add compilation step to build.yml |
| Responsible | Babak |
| Dependency | TypeScript package installation |
| Acceptance criteria | `tsc --noEmit --strict engine-local.ts` passes with zero errors |

---

### P3 — Deferred Improvements

#### P3-1: Documentation update after device testing

| Field | Value |
|-------|-------|
| Description | Update all Phase 01 reports (completion audit, traceability, test evidence, remediation report) with device test results once physical testing is complete. |
| Evidence | All reports currently mark device tests as NOT TESTED |
| Risk | Low — documentation drift after testing |
| Action | Update reports with actual test results, adjust statuses accordingly |
| Responsible | Babak |
| Dependency | Device test completion (P0-1, P0-2, P1-1, P1-2, P1-3) |
| Acceptance criteria | All reports consistent with test evidence; no false PASS claims |

---

## 3. Engineering Work vs Owner Decisions

### Engineering Work (Babak / Bahram)
- P0-1: Device-level testing execution (with Engineer Ahmad's device)
- P0-2: Device-level testing execution (with Engineer Ahmad's device)
- P2-1: CI browser-app validation
- P2-2: TypeScript compilation in CI
- P3-1: Documentation updates after testing

### Owner Decisions (Engineer Ahmad)
- P0-3: Certificate trust installation on iPhone
- P1-1 through P1-3: Test execution and participant arrangement
- P1-4: Beauty Studio project license
- P1-5: MediaPipe WASM licensing decision
- P1-6: Assisted colour enable/defer/stop decision

---

## 4. Items Explicitly NOT in Scope

- No `main` branch modification
- No PR #2 merge
- No deployment or external hosting
- No Phase 02 work
- No licensing decisions made on Owner's behalf
- No physical-device testing without Engineer Ahmad's participation
- No source code changes during this audit (defects documented only)

---

## 5. Backlog Status Summary

| Priority | Count | Items |
|----------|-------|-------|
| P0 | 3 | P0-1, P0-2, P0-3 |
| P1 | 6 | P1-1 through P1-6 |
| P2 | 2 | P2-1, P2-2 |
| P3 | 1 | P3-1 |
| **Total** | **12** | |

**Phase 01 closure requires:** All P0 and P1 items completed with evidence, Owner decisions documented (P1-4, P1-5, P1-6), and no gate marked PASS without device test evidence.

---

**Backlog date:** 2026-12-28
**Audited commit:** `bce2447`
**Audited branch:** `phase-01/work-audit-2026-12-27`