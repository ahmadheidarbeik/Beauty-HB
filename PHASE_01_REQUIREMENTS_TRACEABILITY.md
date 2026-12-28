# Phase 01 Requirements Traceability Matrix

**Project:** Beauty Studio / CMeIn
**Repository:** `nematisajjad8717-ship-it/beauty-studio`
**Work branch:** `phase-01/work-audit-2026-12-27`
**Base commit:** `f78e784`
**Date:** 2026-12-27
**Source workspace:** `Z:\Ai\beauty studio\kilo-test-cmein\repo` (HEAD `1f11ed5`, detached)
**Test UI workspace:** `Z:\Ai\beauty studio\kilo-test-cmein\test`

---

## Traceability Legend

| Status | Meaning |
|--------|---------|
| VERIFIED | Actually tested and confirmed with evidence |
| REPORTED / HISTORICAL | Reported in documentation or prior comments; not independently verified in this session |
| NOT TESTED | Requirement exists but no test has been performed |
| PENDING | Awaiting Owner decision or external input |
| OWNER DECISION REQUIRED | Requires Project Owner approval before proceeding |

---

## Requirements Traceability Matrix

| # | Phase 01 Requirement | Source | Existing Implementation | Existing Evidence | Evidence Quality | Remaining Gap | Proposed Action | Acceptance Criterion | Status |
|---|---------------------|--------|------------------------|-------------------|------------------|---------------|-----------------|---------------------|--------|
| A1 | Zero detected faces must block rendering | CONTRACTS.md line 28; VALIDATION.md line 20 | `engine-local.js` line 100: `return { ok: false, reason: 'none' }` | EVIDENCE.md privacy audit (scoped PASS, one device) | REPORTED / HISTORICAL | No device-level test of zero-face rejection | Device-level test: capture image with no face, verify detection returns `none` and rendering is blocked | Zero-face image → `detectFace` returns `{ok: false, reason: 'none'}`; UI does not render makeup | NOT TESTED |
| A2 | One detected face may proceed | CONTRACTS.md line 28; VALIDATION.md line 20 | `engine-local.js` lines 102–104: accepts `faces[0]` when no ambiguity | EVIDENCE.md: 49/49 portraits processed (desktop, historical) | REPORTED / HISTORICAL | No device-level test of single-face acceptance | Device-level test: single-face image, verify detection proceeds and rendering works | Single-face image → `detectFace` returns `{ok: true, points}`; UI renders all three looks | NOT TESTED |
| A3 | Multiple faces: proceed only if one clearly dominant primary face, others materially smaller | CONTRACTS.md line 28; VALIDATION.md line 20; Owner-approved policy (Issue #1 comment 8123766690) | `engine-local.js` line 102: `faces[1].width > faces[0].width * 0.85` → reject as 'several'; 0.85 threshold is provisional | No validation evidence for 0.85 threshold | NOT TESTED | Threshold not validated; RETRY_CROPS path skips ambiguity check | Validate 0.85 threshold on target devices; add ambiguity re-check in RETRY_CROPS path; document threshold as provisional | Correct accept/reject for dominant-primary vs ambiguous equal-size multi-face on each test device | NOT TESTED |
| A4 | Multiple similarly sized or ambiguous faces → reject | Owner-approved policy (Issue #1) | Same as A3 | None | NOT TESTED | Same as A3 | Same as A3 | Ambiguous faces → `detectFace` returns `{ok: false, reason: 'several'}` | NOT TESTED |
| A5 | 5 people × 2 phones × 3 captures = 30 attempts; first-pass and guided-retry outcomes | VALIDATION.md lines 18–19 | No test harness exists | None | NOT TESTED | No test participants, devices, or captures arranged | Arrange 5 participants × 2 phones × 3 captures; record first-pass and retry outcomes separately | At least 27/30 accepted within one retry; at least 13/15 per device | NOT TESTED |
| A6 | Offline restart and fresh-session execution of all three looks | VALIDATION.md lines 22–24 | Local MediaPipe assets bundled; Service Worker caches assets | EVIDENCE.md: S24 FE offline PASS (Airplane Mode, Force Stop relaunch, one device) | REPORTED / HISTORICAL | Not a two-device pass; timings not recorded | Fresh browser session offline test on at least one device; record cold-start and median/worst preview times | All three looks render offline after provisioning; zero client-image uploads | NOT TESTED |
| A7 | Network inspection and timing measurements | VALIDATION.md line 22 | No timing instrumentation exists | EVIDENCE.md: Network observation on S24 FE (no external requests) | REPORTED / HISTORICAL | No reproducible timing measurement method | Add simple timing measurement; inspect network traffic offline and online | Median preview time under 3 seconds after model initialization; zero client-image uploads | NOT TESTED |
| B1 | 15 source/look pairs review | VALIDATION.md line 30 | No review harness exists | Owner visually approved all three effects (historical, Issue #1) | REPORTED / HISTORICAL | No source/look pairs defined; no artist availability | Define 15 source/look pairs; conduct artist review | 12/15 usable; at least 4/5 per retained style; zero severe distortions | NOT TESTED |
| B2 | Lip boundary placement validation | VALIDATION.md line 30 | `engine-local.js` LIPS_OUTER/LIPS_INNER landmark groups | None | NOT TESTED | No lip boundary test cases | Artist review of lip placement on test images | Artist accepts lip boundary placement | NOT TESTED |
| B3 | Eye placement validation | VALIDATION.md line 30 | `engine-local.js` EYES landmark groups | None | NOT TESTED | No eye placement test cases | Artist review of eye shadow placement | Artist accepts eye placement | NOT TESTED |
| B4 | Unintended skin changes | VALIDATION.md line 30 | `engine-local.js` renderLook paints only through masks | None | NOT TESTED | No skin change test cases | Artist review for unintended skin modifications | No unintended skin changes detected | NOT TESTED |
| B5 | Recognizability | VALIDATION.md line 30 | Original-image preservation: each render starts from original | EVIDENCE.md: Original-image preservation/undo-reset source audit passed (historical) | REPORTED / HISTORICAL | No recognizability test with clients | Client recognizability review | Client recognizes intended variation | NOT TESTED |
| B6 | Artist acceptance | VALIDATION.md line 30 | None | Owner visually approved all three effects (historical) | REPORTED / HISTORICAL | No artist acceptance test conducted | One artist review session | Artist accepts previews for booking discussion | NOT TESTED |
| B7 | Severe distortion count (zero target) | VALIDATION.md line 30 | None | None | NOT TESTED | No distortion measurement | Artist review for severe distortions | Zero severe distortions in enabled settings | NOT TESTED |
| B8 | Three real trials with actual products | VALIDATION.md line 32 | None | None | NOT TESTED | No products, artist, or client arranged | Conduct three real trials; record products used, adjustments, acceptance | Both artist and client accept preview for booking discussion | NOT TESTED |
| C1 | CIEDE2000 calculations | VALIDATION.md lines 36–38 | No colour difference computation in engine | None | NOT TESTED | No colour measurement setup | Implement or integrate CIEDE2000; compare raw vs corrected vs chart-corrected | Repeat variation improves on both devices without worsening held-out error | NOT TESTED |
| C2 | Swatch/reference-target trials | VALIDATION.md line 36 | No swatch capture in UI | None | NOT TESTED | No colour target or swatches | Acquire multi-patch target; conduct swatch trials | Stable colour readings across repeated captures | NOT TESTED |
| C3 | Independent reference checks | VALIDATION.md line 38 | None | None | NOT TESTED | No held-out reference patches | Establish held-out references; verify colour accuracy | A stable wrong colour does not pass repeatability as accuracy | NOT TESTED |
| C4 | Decision: enable/defer/stop assisted colour | VALIDATION.md lines 38–40 | No assisted colour feature in engine | None | OWNER DECISION REQUIRED | No basis for decision without C1–C3 results | Owner decision after colour testing | Documented decision with rationale | PENDING |
| D1 | Optional observations: only if actionable | VALIDATION.md lines 42–44 | No observation capture in UI | None | NOT TESTED | No observation protocol | Defer unless artist confirms actionable value | Deferred if no decision impact | NOT TESTED |
| E1 | CMeIn engine MIT license obligations preserved | EVIDENCE.md line 82; LICENSE | LICENSE file present in delivery | LICENSE file inspected | VERIFIED | None | None | MIT copyright notice and full license text in redistributed copies | VERIFIED |
| E2 | MediaPipe model commercial-use basis documented | EVIDENCE.md lines 83–83; VALIDATION.md lines 73–75 | `face_landmarker.task` (SHA-256 `64184E22...BC9FF`) included | MediaPipe maintainer statement (issue #6431) | REPORTED / HISTORICAL | Not a legal opinion | Retain exact artifact hash and source evidence | Documented commercial-use basis for model weights | VERIFIED (project assessment) |
| E3 | @mediapipe/tasks-vision@0.10.14 WASM third-party obligations | EVIDENCE.md lines 84–86; VALIDATION.md lines 75–76 | WASM binaries included in delivery (force-added past .gitignore) | MediaPipe issue #6431 closed as stale, not resolved | PENDING | Unresolved third-party notice/source obligations | Owner decision on proceeding with unresolved WASM obligations | Documented decision: proceed with caveats or defer commercial distribution | PENDING / OWNER DECISION REQUIRED |
| E4 | 17 demo JPG images excluded from distribution | EVIDENCE.md line 86; VALIDATION.md line 76 | Not included in delivery branch | Unverified provenance | VERIFIED (exclusion decision) | None | None | Demo JPGs excluded from product/demo release bundles | VERIFIED |
| E5 | No secrets, credentials, personal data in delivery | EVIDENCE.md line 39; Issue #1 Owner clarification | Audit of delivered files performed | All 25 files inspected | VERIFIED | None | None | No secrets or personal data in committed files | VERIFIED |
| E6 | Beauty Studio project's own license (separate from CMeIn MIT) | MASTER_PLAN.md line 49; Issue #1 decision inputs | No Beauty Studio LICENSE file exists | None | OWNER DECISION REQUIRED | No project license established | Owner decision on Beauty Studio license | Documented project license | PENDING / OWNER DECISION REQUIRED |
| F1 | Mobile responsive layout (no horizontal scroll, no overlap) | MOBILE_RESPONSIVE_FIX_REPORT.md | premium.css breakpoints: 1100px, 768px, 480px | Chrome headless screenshots at 320/375/390/430/768/1280px | VERIFIED (viewport emulation) | Real-device testing not performed | Request physical-device testing | No horizontal scroll; no overlapping sections; navigation fits viewport | VERIFIED (emulation) / NOT TESTED (device) |
| F2 | Three approved effects preserved: Lip Colour, Eye Shadow, Blush | MASTER_PLAN.md line 37; Issue #1 | `engine-local.js` renderLook, defaultLook; test.html button handlers | Owner visually approved all three (historical) | REPORTED / HISTORICAL | No regression test after CSS changes | Verify all three effects still work after mobile CSS fixes | All three effects render correctly on desktop and mobile | NOT TESTED (regression) |
| I1 | iOS Safari: HTTPS/camera permissions | Gate E — iOS Safari Compatibility | Not yet implemented | None | NOT TESTED | No iOS device testing performed | Test camera permission grant/deny/revoke on iPhone 17 Pro Max (iOS 27.2.1, Safari) | Camera access works with proper permissions; denial handled gracefully | NOT TESTED |
| I2 | iOS Safari: Camera init and release | Gate E — iOS Safari Compatibility | `camera-manager.js` start()/stop() (R1 fixes applied) | None | IMPLEMENTED (ce6a153), NOT device-tested | Stream release on iOS Safari not verified | Test start/stop/restart/interrupted sessions on iPhone 17 Pro Max | Stream tracks released on all iOS failure paths | IMPLEMENTED (ce6a153), NOT device-tested |
| I3 | iOS Safari: MediaPipe/WASM/model loading | Gate E — iOS Safari Compatibility | Local assets bundled; `.task` and `.wasm` force-added past .gitignore | None | NOT TESTED | WebAssembly compatibility on iOS Safari not verified | Test WASM loading, model initialization on iPhone 17 Pro Max | MediaPipe loads without errors on iOS Safari | NOT TESTED |
| I4 | iOS Safari: Face detection and RETRY_CROPS | Gate E — iOS Safari Compatibility | `engine-local.js`/`engine-local.ts` detectFace() (R2 fixes applied) | None | IMPLEMENTED (ce6a153), NOT device-tested | Ambiguity threshold not validated on iOS | Test single-face, dominant-primary, ambiguous multi-face on iPhone 17 Pro Max | Correct accept/reject on iOS Safari | IMPLEMENTED (ce6a153), NOT device-tested |
| I5 | iOS Safari: Lip Colour / Eye Shadow / Blush | Gate E — iOS Safari Compatibility | `engine-local.js` renderLook for all three looks | Owner visually approved (historical) | NOT TESTED | No iOS device testing | Test each effect separately on iPhone 17 Pro Max | All three effects render correctly on iOS Safari | NOT TESTED |
| I6 | iOS Safari: Touch, orientation, safe areas | Gate E — iOS Safari Compatibility | premium.css mobile breakpoints (1100px, 768px, 480px) | Chrome headless viewport emulation | NOT TESTED | No iOS Safari touch/orientation testing | Test touch interactions, orientation, safe areas on iPhone 17 Pro Max | No clipped content, correct layout in all orientations | NOT TESTED |
| I7 | iOS Safari: Memory and long sessions | Gate E — iOS Safari Compatibility | No memory instrumentation | None | NOT TESTED | No iOS Safari memory testing | Test long session stability on iPhone 17 Pro Max | No memory leaks or crashes over extended use | NOT TESTED |
| I8 | iOS Safari: First load vs repeat load | Gate E — iOS Safari Compatibility | Local assets cached by Service Worker | None | NOT TESTED | No iOS Safari load performance testing | Compare first-load and repeat-load times on iPhone 17 Pro Max | Acceptable load times on both first and repeat loads | NOT TESTED |
| I9 | iOS Safari: Offline after provisioning | Gate E — iOS Safari Compatibility | Local MediaPipe assets bundled | None | NOT TESTED | No iOS Safari offline testing | Test offline behavior after online provisioning on iPhone 17 Pro Max | All three looks work offline after provisioning | NOT TESTED |
| I10 | iOS Safari: Privacy/no image transmission | Gate E — iOS Safari Compatibility | No upload path in inspected files | Privacy audit PASS (historical, S24 FE) | NOT TESTED | No iOS Safari privacy testing | Verify no client-image transmission on iPhone 17 Pro Max | Zero client-image uploads on iOS Safari | NOT TESTED |
| F3 | Camera lifecycle: stream release on all failure paths | PR #2 Finding C | `camera-manager.js` start() has cleanup gaps fixed in ce6a153 | None | IMPLEMENTED (ce6a153), NOT device-tested | Stream released on error/timeout, timeout handle stored/cleared, null check added | Device-level test on iPhone 17 Pro Max (iOS 27.2.1, Safari): deny permission, no camera, timeout | All camera failure modes release tracks and leave no hanging resources | IMPLEMENTED (ce6a153), NOT device-tested |
| F4 | Face ambiguity threshold documented as provisional | PR #2 Finding A | 0.85 threshold documented in engine-local.js/ts, RETRY_CROPS ambiguity re-check added | None | IMPLEMENTED (ce6a153), NOT device-tested | No validation evidence for threshold | Device-level test on iPhone 17 Pro Max (iOS 27.2.1, Safari): single-face, dominant-primary, ambiguous multi-face | Threshold documented; device test plan created | IMPLEMENTED (ce6a153), NOT device-tested |

---

## Summary by Status

| Status | Count | Requirements |
|--------|-------|--------------|
| VERIFIED | 5 | E1, E2, E4, E5 (licensing), F1 (emulation) |
| REPORTED / HISTORICAL | 6 | A1, A2, B5, B6, E2 (model), F2 |
| NOT TESTED | 27 | A3, A4, A5, A6, A7, B1–B8, C1–C4, D1, F2 (regression), I1, I3, I5–I10 |
| IMPLEMENTED / SOURCE-REVIEWED | 4 | F3, F4, I2 (iOS camera), I4 (iOS face detection) |
| PENDING | 2 | C4, E3 |
| OWNER DECISION REQUIRED | 3 | C4, E3, E6 |

**Total requirements mapped: 40**
