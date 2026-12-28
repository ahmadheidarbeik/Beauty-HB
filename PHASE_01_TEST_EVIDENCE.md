# Phase 01 Test Evidence

**Project:** Beauty Studio / CMeIn
**Repository:** `nematisajjad8717-ship-it/beauty-studio`
**Work branch:** `phase-01/work-audit-2026-12-27`
**Base commit:** `f78e784`
**Date:** 2026-12-27
**Environment:** Windows 11, Chrome 159.0.8154.113, Python 3.14.11

---

## Evidence Legend

| Status | Meaning |
|--------|---------|
| PASS | Actually tested successfully with evidence |
| FAIL | Tested and failed |
| NOT TESTED | Not executed |
| BLOCKED / OWNER DECISION REQUIRED | Execution prevented by documented issue or awaiting Owner decision |

---

## Test Results by Gate

### Gate A — Capture and Offline Operation

| Test ID | Question/Hypothesis | Method | Acceptance Criterion | Observed Result | Decision Affected | Status |
|---------|---------------------|--------|---------------------|-----------------|-------------------|--------|
| A1 | Zero-face images block rendering | Device-level test not yet arranged | `detectFace` returns `{ok: false, reason: 'none'}`; no rendering | Not executed | Face-count policy validation | NOT TESTED |
| A2 | Single-face images proceed | Device-level test not yet arranged | `detectFace` returns `{ok: true, points}`; rendering works | Not executed | Face-count policy validation | NOT TESTED |
| A3 | Dominant-primary multi-face accepted | Device-level test not yet arranged | One clearly dominant face + smaller background faces → accept | Not executed | Face-count policy validation | NOT TESTED |
| A4 | Ambiguous equal-size multi-face rejected | Device-level test not yet arranged | Similarly prominent faces → `{ok: false, reason: 'several'}` | Not executed | Face-count policy validation | NOT TESTED |
| A5 | 5 people × 2 phones × 3 captures (30 attempts) | Not yet arranged | ≥27/30 accepted within one retry; ≥13/15 per device | Not executed | Capture feasibility | NOT TESTED |
| A6 | Offline restart, fresh session, all three looks | Not yet arranged | All three looks render offline; zero client-image uploads | S24 FE offline PASS (historical, one device, 2026-12-26) | Offline feasibility | NOT TESTED (two-device) |
| A7 | Network inspection and timing | Not yet arranged | Median preview < 3s after model init; zero uploads | S24 FE network observation (historical, no external requests) | Offline feasibility | NOT TESTED |

**Historical evidence for Gate A:** EVIDENCE.md records a bounded privacy audit PASS on Samsung Galaxy S24 FE (SM-S721B), Chrome 159.0.8154.112, 2026-12-26. Offline operation verified on that one device with Airplane Mode and Force Stop relaunch. This is limited prior evidence, not a two-device pass.

---

### Gate B — Preview and Feasibility

| Test ID | Question/Hypothesis | Method | Acceptance Criterion | Observed Result | Decision Affected | Status |
|---------|---------------------|--------|---------------------|-----------------|-------------------|--------|
| B1 | 15 source/look pairs review | Not yet arranged | 12/15 usable; ≥4/5 per style; zero severe distortions | Not executed | Preview feasibility | NOT TESTED |
| B2 | Lip boundary placement | Not yet arranged | Artist accepts lip boundary | Not executed | Effect quality | NOT TESTED |
| B3 | Eye placement | Not yet arranged | Artist accepts eye shadow placement | Not executed | Effect quality | NOT TESTED |
| B4 | Unintended skin changes | Not yet arranged | No unintended skin modifications | Not executed | Effect quality | NOT TESTED |
| B5 | Recognizability | Not yet arranged | Client recognizes intended variation | Not executed | Effect quality | NOT TESTED |
| B6 | Artist acceptance | Not yet arranged | Artist accepts previews for booking | Owner visually approved all three (historical) | Effect quality | NOT TESTED |
| B7 | Severe distortion count (zero) | Not yet arranged | Zero severe distortions | Not executed | Effect quality | NOT TESTED |
| B8 | Three real trials with actual products | Not yet arranged | Artist and client accept preview | Not executed | Product feasibility | NOT TESTED |

**Historical evidence for Gate B:** Issue #1 (comment by nematisajjad8717-ship-it, 2026-12-26T20:14) records: "The Owner visually approved Lip Colour, Eye Shadow, and Blush as excellent. Lip Colour was also checked on both a normal and smiling face." This is historical evidence, not independently verified in this session.

---

### Gate C — Colour and Foundation

| Test ID | Question/Hypothesis | Method | Acceptance Criterion | Observed Result | Decision Affected | Status |
|---------|---------------------|--------|---------------------|-----------------|-------------------|--------|
| C1 | CIEDE2000 calculations | Not yet arranged | Repeat variation improves without worsening held-out error | Not executed | Assisted colour enable decision | NOT TESTED |
| C2 | Swatch/reference-target trials | Not yet arranged | Stable colour readings across captures | Not executed | Assisted colour enable decision | NOT TESTED |
| C3 | Independent reference checks | Not yet arranged | Stable wrong colour ≠ accuracy | Not executed | Assisted colour enable decision | NOT TESTED |
| C4 | Enable/defer/stop assisted colour | Owner decision after C1–C3 | Documented decision with rationale | Not yet decided | Phase 01 scope | BLOCKED / OWNER DECISION REQUIRED |

---

### Gate E — iOS Safari Compatibility & Validation

**Designated test device:** iPhone 17 Pro Max, iOS 27.2.1, Safari (NOT yet tested)
**Environment:** Physical iOS device — no testing performed in this session.

| Test ID | Question/Hypothesis | Method | Acceptance Criterion | Observed Result | Decision Affected | Status |
|---------|---------------------|--------|---------------------|-----------------|-------------------|--------|
| I1 | iOS Safari: HTTPS/camera permissions | Device-level test not yet arranged | Camera access works with proper permissions; denial handled gracefully | Not executed | iOS camera access | NOT TESTED |
| I2 | iOS Safari: Camera init and release | Device-level test not yet arranged | Stream tracks released on all failure paths | R1 source-implemented (ce6a153), NOT device-tested | iOS camera lifecycle | IMPLEMENTED (ce6a153), NOT device-tested |
| I3 | iOS Safari: MediaPipe/WASM/model loading | Device-level test not yet arranged | MediaPipe loads without errors on iOS Safari | Not executed | iOS MediaPipe compatibility | NOT TESTED |
| I4 | iOS Safari: Face detection and RETRY_CROPS | Device-level test not yet arranged | Correct accept/reject on iOS Safari | R2 source-implemented (ce6a153), NOT device-tested | iOS face detection | IMPLEMENTED (ce6a153), NOT device-tested |
| I5 | iOS Safari: Lip Colour / Eye Shadow / Blush | Device-level test not yet arranged | All three effects render correctly | Not executed | iOS effect rendering | NOT TESTED |
| I6 | iOS Safari: Touch, orientation, safe areas | Device-level test not yet arranged | No clipped content, correct layout | Not executed | iOS UI layout | NOT TESTED |
| I7 | iOS Safari: Memory and long sessions | Device-level test not yet arranged | No memory leaks or crashes | Not executed | iOS memory stability | NOT TESTED |
| I8 | iOS Safari: First load vs repeat load | Device-level test not yet arranged | Acceptable load times both first and repeat | Not executed | iOS load performance | NOT TESTED |
| I9 | iOS Safari: Offline after provisioning | Device-level test not yet arranged | All three looks work offline after provisioning | Not executed | iOS offline operation | NOT TESTED |
| I10 | iOS Safari: Privacy/no image transmission | Device-level test not yet arranged | Zero client-image uploads on iOS Safari | Not executed | iOS privacy | NOT TESTED |

**No physical-device evidence exists for Gate E.** All items marked NOT TESTED (or IMPLEMENTED/SOURCE-REVIEWED only for source-level changes) until iPhone 17 Pro Max testing is executed.

---

### Gate D — Optional Observations

| Test ID | Question/Hypothesis | Method | Acceptance Criterion | Observed Result | Decision Affected | Status |
|---------|---------------------|--------|---------------------|-----------------|-------------------|--------|
| D1 | Observations change actionable artist decision | Not yet arranged | Defer if no decision impact | Not executed | Optional feature scope | NOT TESTED |

---

### Integrated Release Checks

| Test ID | Expected Outcome | Observed Result | Status |
|---------|-----------------|-----------------|--------|
| No approved look, one look, exhausted item, excluded colour, unavailable technique | Correct explanation and explicit recovery | Not executed | NOT TESTED |
| Edit after approval, substitute item, change palette, reopen | Approval invalidated; snapshot intact | Not executed | NOT TESTED |
| Undo and repeated rendering | No cumulative overlays; original pixels unchanged | EVIDENCE.md: original-image preservation audit passed (historical) | REPORTED / HISTORICAL |
| RTL layout, small screen, mixed Persian and Latin codes, PDF and print | Readable labels; no clipped content | MOBILE_RESPONSIVE_FIX_REPORT.md: viewport emulation PASS at 320/375/390/430/768/1280px | VERIFIED (emulation only) |
| Decline saving, cancel, restart, expire, delete, deny camera, fill storage | No silent persistence; no false save | Not executed | NOT TESTED |
| Network loss and interrupted asset update | Last complete installation works | Not executed | NOT TESTED |
| Phase 01 privacy audit (2026-12-26) | PASS (scoped) | EVIDENCE.md: no image-upload path found on S24 FE | REPORTED / HISTORICAL |
| Phase 01 licensing audit (2026-12-26) | PENDING | EVIDENCE.md: WASM third-party obligations unresolved | PENDING / OWNER DECISION REQUIRED |

---

## HTTP Asset Verification (Local Server, Port 8000)

All assets verified at HTTP 200 on `http://127.0.0.1:8000/test.html`:

| Asset | Status | Method |
|-------|--------|--------|
| test.html | 200 | curl.exe |
| camera-manager.js | 200 | curl.exe |
| engine-local.js | 200 | curl.exe |
| assets/css/premium.css | 200 | curl.exe |
| assets/css/luxury.css | 200 | curl.exe |
| assets/mediapipe/vision_bundle.mjs | 200 | curl.exe |
| assets/mediapipe/wasm/vision_wasm_internal.wasm | 200 | curl.exe |
| assets/model/face_landmarker.task | 200 | curl.exe |

**Clean checkout verification:** Fresh clone of `delivery/cmein-beauty-studio` (commit `9bc8760`) to `C:\Users\Ahmad\AppData\Local\Temp\kilo\verify-clean`; server on port 8001; all 8 assets returned HTTP 200. Verification server stopped after testing.

---

## Console Error Verification

Chrome headless (`--enable-logging --v=1`) at viewport 375px: Zero JavaScript errors from the CMeIn application. All log entries were Chromium internal (GPU context virtualization, SQLite store, cloud policy). No 404 or failed network requests for any application asset.

---

## Summary by Status

| Status | Count | Tests |
|--------|-------|-------|
| PASS | 1 | HTTP asset verification (8 assets), viewport emulation (6 widths), console errors |
| FAIL | 0 | — |
| NOT TESTED | 34 | Gates A1–A7 (except historical), B1–B8, C1–C4, D1, I1, I3, I5–I10, integrated release checks (except undo/reset) |
| IMPLEMENTED / SOURCE-REVIEWED | 4 | I2 (iOS camera), I4 (iOS face detection), R1 camera lifecycle, R2 face ambiguity |
| BLOCKED / OWNER DECISION REQUIRED | 1 | C4 (assisted colour decision) |
| REPORTED / HISTORICAL | 4 | A6, A7, B6, E2 (model), integrated undo/reset, privacy audit |

---

## Missing External Evidence

The following cannot be completed without external input:

1. **Physical devices:** No Android phones available for camera/MediaPipe testing. Required: at least one Android device (preferably two) with Chrome.
2. **Test participants:** Five people × two phones × three captures (30 attempts) not yet arranged.
3. **Artist for review:** No artist available for B1–B7 preview/feasibility review.
4. **Products for trials:** No real makeup products arranged for B8 three real trials.
5. **Colour target:** No multi-patch colour target acquired for C2 swatch trials.

All missing items have been communicated to the Lead Agent via GitHub Issue #1.
