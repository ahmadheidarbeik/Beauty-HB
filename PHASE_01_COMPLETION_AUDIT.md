# Phase 01 Completion Audit

**Project:** Beauty Studio / CMeIn
**Repository:** `nematisajjad8717-ship-it/beauty-studio`
**Work branch:** `phase-01/work-audit-2026-12-27`
**Base commit:** `f78e784` (Tidy face geometry contract wording)
**Date:** 2026-12-27
**Environment:** Windows 11, Chrome 159.0.8154.113, Python 3.14.11, Node.js v26.15.1
**Source workspace:** `Z:\Ai\beauty studio\kilo-test-cmein\repo` (HEAD `1f11ed5`, detached)
**Test UI workspace:** `Z:\Ai\beauty studio\kilo-test-cmein\test`
**Local server:** `python -m http.server 8000 --bind 0.0.0.0` (restarted as needed; not persistently running)
**Local server URL:** `http://localhost:8000/test.html`
**Designated iOS test device:** iPhone 17 Pro Max, iOS 27.2.1, Safari (NOT yet tested)

---

## Executive Summary

Phase 01 is in progress. The CMeIn UI delivery (PR #2, commit `9bc8760`) is complete and under review with "Changes requested". The Phase 01 work branch `phase-01/work-audit-2026-12-27` has been created from reconciliation head `f78e784` with all CMeIn UI files copied in. R1 (camera lifecycle fix) and R2 (face ambiguity documentation) have been implemented and pushed as commit `ce6a153`. All four required report documents exist. Gate E (iOS Safari Compatibility) has been added with the designated test device (iPhone 17 Pro Max, iOS 27.2.1, Safari) but no device-level testing has been performed.

**Overall Phase 01 status: IN PROGRESS — no gate has PASS or DEFER/STOP decision yet. R1 and R2 implemented but NOT device-tested.**

---

## 1. Audit Scope

This audit covers:
- All Phase 01 requirements from MASTER_PLAN.md, CONTRACTS.md, VALIDATION.md
- Existing implementation in `engine-local.js`, `engine-local.ts`, `camera-manager.js`, `test.html`
- Existing evidence in EVIDENCE.md, VALIDATION.md, MOBILE_RESPONSIVE_FIX_REPORT.md
- PR #2 review findings (A–E)
- Licensing and security audit results
- GitHub Issue #1 coordination items

---

## 2. PR #2 Review Findings — Investigation Results

### Finding A: Face ambiguity policy

**Files inspected:**
- `engine-local.js` lines 50–111 (`facesIn`, `RETRY_CROPS`, `detectFace`)
- `engine-local.ts` lines 50–111 (equivalent TypeScript source)
- `CONTRACTS.md` line 28 (Geometry component boundary)

**Finding:** The `detectFace` function implements a multi-face ambiguity check at line 102:
```js
if (faces.length > 1 && faces[1].width > faces[0].width * 0.85) return { ok: false, reason: 'several' };
```
The 0.85 threshold is provisional — no validation evidence supports it. The Owner-approved dominant-face policy requires "one clearly dominant primary face" with "materially smaller" background faces. The 0.85 ratio means the second face can be up to 85% of the primary face width, which may not qualify as "clearly dominant" or "materially smaller."

**Additional gap:** The RETRY_CROPS path (lines 86–99) finds a face in a cropped region but does NOT re-apply the multi-face ambiguity check on the cropped result. If a crop contains multiple similarly-sized faces, they pass undetected.

**Engine sync:** `engine-local.ts` and `engine-local.js` appear functionally equivalent for face detection logic, but the `.ts` file uses CDN URLs while `.js` uses local assets — this is intentional for the local test build.

**Status:** IMPLEMENTED (commit `ce6a153`) — NOT device-tested.

The 0.85 threshold is documented as provisional in both `engine-local.js` and `engine-local.ts`. The RETRY_CROPS path now re-applies the multi-face ambiguity check on cropped results. TypeScript and JavaScript are synchronized.

**Proposed action:** Device-level validation required on iPhone 17 Pro Max (iOS 27.2.1, Safari) — single-face, dominant-primary-with-smaller-background, and ambiguous equal-size multi-face cases.

**Acceptance criterion:** Device-level test showing correct accept/reject for single-face, dominant-primary-with-smaller-background, and ambiguous equal-size multi-face cases.

---

### Finding B: Browser app and CI

**Files inspected:**
- `test.html` — uses local `./assets/mediapipe/vision_bundle.mjs` and `./assets/model/face_landmarker.task`
- `src/engine.ts` — uses CDN `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14` and `https://storage.googleapis.com/mediapipe-models/...`
- `.github/workflows/build.yml` — runs `tsc` only (TypeScript compilation)
- `package.json` — `"build": "tsc"`, `"prepare": "tsc"`

**Finding:** The CI workflow (`build.yml`) only validates TypeScript compilation (`tsc`). It does NOT:
- Launch the browser app
- Load `test.html` in a browser
- Verify MediaPipe/WASM/model asset loading
- Test offline operation
- Test any of the three approved effects

**Drift between `src/engine.ts` and `engine-local.js`:**
- `src/engine.ts` (line 19): `const CDN = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';`
- `src/engine.ts` (line 20): `const MODEL = 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/latest/face_landmarker.task';`
- `engine-local.js` (line 19): `const CDN = './assets/mediapipe/vision_bundle.mjs';`
- `engine-local.js` (line 20): `const MODEL = './assets/model/face_landmarker.task';`

The `.ts` source uses remote CDN URLs; the delivered `.js` uses local bundled assets. This is intentional for offline/local operation but means the TypeScript source does not directly compile to the delivered JavaScript without modification.

**Status:** NOT TESTED — no browser-app validation exists in CI.

**Proposed action:** Add a browser-app smoke test (load test.html, verify HTTP 200 for all assets, verify engine loads) as a reproducible offline validation step.

**Acceptance criterion:** A clean checkout can launch test.html and all assets return HTTP 200; engine-local.js loads without console errors.

---

### Finding C: Camera lifecycle

**Files inspected:**
- `camera-manager.js` lines 44–134 (`start`, `stop`, `_frameLoop`)

**Finding:** Multiple cleanup gaps in `CameraManager.start()`:

1. **Stream not released on video dimension failure** (lines 70–87): If `getUserMedia` succeeds but the video dimensions promise rejects (timeout at line 84–85, or `error` event at line 76–78), `this.stream` is never released. Tracks are not stopped.

2. **Timeout handle not stored** (line 80): The `setTimeout` handle is not stored, so it cannot be cleared if the video loads before the 5-second timeout fires.

3. **No null check on videoElement** (line 49): If `videoElement` is null/undefined, accessing `videoElement.srcObject` or `videoElement.videoWidth` throws.

4. **Event listeners not explicitly cleaned on failure:** The `loadedmetadata` and `error` listeners use `{ once: true }`, so they auto-remove after one fire. However, if the promise rejects due to timeout, a late `loadedmetadata` event could fire on an already-rejected promise (harmless but untidy).

5. **UI error handling** (test.html lines 406–408): Camera startup errors are caught and displayed in the UI, so error reporting to the user is partially covered.

**Status:** IMPLEMENTED (commit `ce6a153`) — NOT device-tested.

All four cleanup gaps from PR #2 Finding C have been fixed in `camera-manager.js`:
1. ✅ Stream released on video dimension timeout rejection (`releaseStream()` called before `reject()`)
2. ✅ Stream released on video `error` event (`releaseStream()` called before `reject()`)
3. ✅ Timeout handle stored in `this._videoTimeout`, cleared on successful video load
4. ✅ Null check on `videoElement` at start of `start()`

**Proposed action:** Device-level testing required on iPhone 17 Pro Max (iOS 27.2.1, Safari) — deny camera permission, no camera available, video timeout scenarios.

**Acceptance criterion:** Camera start failure (denied permission, no camera, timeout) releases all tracks and leaves no hanging timeout or listeners on iOS Safari.

---

### Finding D: Mobile evidence

**Files inspected:**
- `premium.css` — mobile-responsive breakpoints (1100px, 768px, 480px)
- `MOBILE_RESPONSIVE_FIX_REPORT.md` — viewport verification report

**Finding:** Mobile verification was performed via Chrome headless viewport emulation at 320/375/390/430/768/1280px. All screenshots rendered without clipping. However, NO physical-device testing was performed. No camera permission/touch behavior on actual mobile devices was tested. No MediaPipe results on mobile were observed.

**Status:** VERIFIED (viewport emulation only) / NOT TESTED (real device).

**Proposed action:** Clearly distinguish viewport emulation from real-device testing in all reports. Request physical-device access for camera/MediaPipe mobile validation.

**Acceptance criterion:** Real-device testing on at least one Android phone with camera permission and MediaPipe face detection.

---

### Finding E: Licensing

**Files inspected:**
- `EVIDENCE.md` — Phase 01 licensing and commercial-distribution audit (2026-12-26)
- `VALIDATION.md` — Phase 01 licensing gate status
- `LICENSE` — MIT
- `package.json` — MIT declared

**Finding:**
- CMeIn engine: MIT license — CLEAR
- MediaPipe Face Landmarker model (`face_landmarker.task`, SHA-256 `64184E22...BC9FF`): commercial use/redistribution supported by MediaPipe maintainer statement — CLEAR (project compliance assessment, not legal opinion)
- `@mediapipe/tasks-vision@0.10.14` JS/WASM/declarations: Apache-2.0 declared, but third-party notice/source obligations for the exact bundled WASM artifacts UNRESOLVED (MediaPipe issue #6431 closed as stale, not resolved)
- 17 demo JPG images: EXCLUDED from distribution (unverified provenance)
- `.gitignore` excludes `*.task` and `*.wasm` — these were force-added to the delivery branch because they are required runtime files

**Status:** LICENSING GATE PENDING — WASM third-party obligations unresolved.

**Proposed action:** Document the unresolved WASM obligations precisely; do not claim commercial-distribution clearance; do not upgrade or replace the runtime without Owner review.

**Acceptance criterion:** Owner decision on whether to proceed with unresolved WASM obligations or defer commercial distribution.

---

### Finding E+1: iOS Safari Compatibility (Gate E)

**Files inspected:**
- `camera-manager.js` — `start()`, `stop()`, `_frameLoop()` (R1 fixes applied in ce6a153)
- `engine-local.js` / `engine-local.ts` — `detectFace()`, `RETRY_CROPS` (R2 fixes applied in ce6a153)
- `test.html` — UI entry point
- `assets/mediapipe/vision_bundle.mjs`, `assets/mediapipe/wasm/*.wasm`, `assets/model/face_landmarker.task`

**Finding:** Gate E has been added to VALIDATION.md and all Phase 01 tracking documents with the designated physical iOS test device (iPhone 17 Pro Max, iOS 27.2.1, Safari). No device-level testing has been performed. All iOS-specific items are marked NOT TESTED.

**Designated test device:** iPhone 17 Pro Max, iOS 27.2.1, Safari (assigned for Stage 0 device testing, not yet executed).

**Proposed action:** Device-level testing required on iPhone 17 Pro Max for all Gate E test cases (camera permissions, MediaPipe/WASM loading, face detection, all three effects, touch/orientation/safe areas, memory, offline behavior, privacy).

**Acceptance criterion:** Physical iPhone 17 Pro Max (iOS 27.2.1, Safari) testing executed with evidence (build/commit, Safari version, test steps, outcomes, screenshots/logs).

---

## 3. Phase 01 Gate Status Summary

| Gate | Requirement | Current Status | Evidence |
|------|-------------|----------------|----------|
| A · Capture and offline operation | 5 people × 2 phones × 3 captures = 30 attempts; offline restart; all three looks | NOT TESTED | EVIDENCE.md: S24 FE offline PASS (one device, limited) |
| B · Preview and feasibility | 15 source/look pairs; lip/eye/blush placement; artist acceptance | NOT TESTED | Owner visually approved all three effects (historical) |
| C · Colour and foundation | CIEDE2000; swatch trials; held-out references | NOT TESTED | No colour testing performed |
| D · Optional observations | Regional notes only if actionable | NOT TESTED | NOT TESTED — DEFERMENT PROPOSED — NOT FORMALLY APPROVED — OPEN |
| E · iOS Safari Compatibility | iPhone 17 Pro Max, iOS 27.2.1, Safari; camera, MediaPipe, all three effects | NOT TESTED | Gate E added to VALIDATION.md and all tracking docs; device not yet tested |
| Licensing gate | MediaPipe WASM third-party obligations | PENDING | EVIDENCE.md: CONDITIONAL/UNRESOLVED |

---

## 4. Workspace State

| Location | Branch | HEAD | Status |
|----------|--------|------|--------|
| Source repo (`Z:\Ai\beauty studio\kilo-test-cmein\repo`) | detached | `1f11ed5` | Untracked `face_landmarker.task`; no modifications |
| Test UI (`Z:\Ai\beauty studio\kilo-test-cmein\test`) | N/A | N/A | Not a git repo |
| Delivery clone (`C:\Users\Ahmad\AppData\Local\Temp\kilo\delivery`) | `phase-01/work-audit-2026-12-27` | `2ae84c9` | R1 and R2 implemented; 5 report docs updated; Gate E added; AI_MASTER_CONTEXT_REMINDER.md added; FINAL audit reports added |
| GitHub target repo | `delivery/cmein-beauty-studio` | `9bc8760` | Pushed; PR #2 open (Changes requested) |

---

## 5. Files in Phase 01 Work Branch

**Documentation (tracked, on branch phase-01/work-audit-2026-12-27):**
- `MASTER_PLAN.md` — Phase 01 plan (5–8 days, gates A–D)
- `CONTRACTS.md` — Face-count policy, capture/color protocols
- `EVIDENCE.md` — Privacy audit PASS, licensing PENDING, WASM follow-up
- `VALIDATION.md` — Validation playbook, release checks (Gate E added)
- `PHASE_01_COMPLETION_AUDIT.md` — Overarching audit, PR #2 findings A–E+1, gate status
- `PHASE_01_REQUIREMENTS_TRACEABILITY.md` — Requirements mapped to implementation/evidence/gap/action
- `PHASE_01_REMEDIATION_REPORT.md` — R1–R4 remediation status
- `PHASE_01_TEST_EVIDENCE.md` — Test results by gate

**UI/runtime files (copied from source workspace, unmodified):**
- `test.html`, `camera-manager.js` (R1 fixes applied), `engine-local.js` (R2 fixes applied), `engine-local.ts` (R2 fixes applied)
- `assets/css/premium.css`, `assets/css/luxury.css`
- `assets/mediapipe/vision_bundle.mjs`, `.mjs.map`, `vision.d.ts`
- `assets/mediapipe/wasm/vision_wasm_internal.js`, `.wasm`, `vision_wasm_nosimd_internal.js`, `.wasm`
- `assets/model/face_landmarker.task`
- `MOBILE_RESPONSIVE_FIX_REPORT.md`

**Excluded (not copied):**
- 17 demo JPG images — unverified provenance/licensing
- `demo/` directory — not required to run the UI
- `node_modules/`, `dist/` — build artifacts

---

## 6. Next Actions

1. Device-level testing of R1 and R2 on iPhone 17 Pro Max (iOS 27.2.1, Safari) — Gate E
2. Owner review of R3 (project license) and R4 (WASM licensing)
3. Report results to Issue #1

---

## Limitations

- No physical device testing performed; all mobile verification via Chrome headless viewport emulation
- R1 (camera lifecycle) and R2 (face ambiguity) implemented in commit `ce6a153` but NOT device-tested
- Gate E (iOS Safari Compatibility) added to all docs but NOT device-tested — iPhone 17 Pro Max (iOS 27.2.1, Safari) is the designated test device
- No CI browser-app validation exists
- Licensing assessment is project compliance, not a legal opinion
- Source repo (`BarakBurger/cmein-makeup`) is the upstream; target repo (`nematisajjad8717-ship-it/beauty-studio`) is the delivery destination
