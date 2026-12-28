# Phase 01 Remediation Report

**Project:** Beauty Studio / CMeIn
**Repository:** `nematisajjad8717-ship-it/beauty-studio`
**Work branch:** `phase-01/work-audit-2026-12-27`
**Base commit:** `f78e784`
**Date:** 2026-12-27
**Environment:** Windows 11, Chrome 159.0.8154.113

---

## Remediation Scope

This report documents confirmed, bounded Phase 01 remediation items identified from the PR #2 review findings (A–E) and the read-only audit. All changes are reversible, traceable to a Phase 01 requirement or confirmed defect, and preserve the three approved effects (Lip Colour, Eye Shadow, Blush).

R1 and R2 are implemented in commit `ce6a153` on branch `phase-01/work-audit-2026-12-27`. Both changes are source-reviewed but NOT device-tested. Implementation follows Owner review.

---

## Remediation Item R1: Camera lifecycle stream cleanup

**Requirement:** F3 — Camera lifecycle: stream release on all failure paths  
**Source:** PR #2 Finding C; `camera-manager.js` lines 44–134  
**Severity:** Medium — resource leak on camera start failure  
**Reversible:** Yes  
**Risk:** Low — confined to camera start error paths; does not affect successful operation

### Defect

`CameraManager.start()` acquires a MediaStream via `getUserMedia` but fails to release it on multiple failure paths:

1. **Video dimensions timeout/rejection** (lines 80–86): If the 5-second timeout fires without video dimensions, the promise rejects but `this.stream` tracks are never stopped.
2. **Video error event** (lines 76–78): If the video element fires an `error` event, the promise rejects but stream tracks are not released.
3. **Timeout handle not stored** (line 80): The `setTimeout` handle is discarded, preventing cleanup if video loads before timeout.
4. **No null check on `videoElement`** (line 49): Accessing `videoElement.srcObject` or `videoElement.videoWidth` on a null element throws.

### Proposed Fix

In `camera-manager.js` `start()`:

1. Store the timeout handle: `this._videoTimeout = setTimeout(...)`
2. On any rejection (timeout or error), stop all stream tracks:
   ```js
   if (this.stream) {
     this.stream.getTracks().forEach(t => t.stop());
     this.stream = null;
   }
   ```
3. Clear timeout on success: `clearTimeout(this._videoTimeout); this._videoTimeout = null;`
4. Add null check on `videoElement` at the start of `start()`.
5. Remove event listeners on failure path (or rely on `{ once: true }` which is acceptable).

### Files to Modify
- `camera-manager.js` only

### Test Requirement
- Device-level test: deny camera permission → verify no hanging tracks
- Device-level test: no camera available → verify clean error, no resource leak
- Device-level test: video timeout → verify stream released, timeout cleared

### Status

IMPLEMENTED — commit `ce6a153`. Source-reviewed, NOT device-tested.

---

## Remediation Item R2: Face ambiguity threshold documentation

**Requirement:** F4 — Face ambiguity threshold documented as provisional  
**Source:** PR #2 Finding A; `engine-local.js` line 102  
**Severity:** Low — policy alignment issue, no functional defect  
**Reversible:** Yes  
**Risk:** None — documentation only

### Defect

The multi-face ambiguity threshold `0.85` at line 102 is provisional with no validation evidence:
```js
if (faces.length > 1 && faces[1].width > faces[0].width * 0.85) return { ok: false, reason: 'several' };
```

The Owner-approved policy requires "one clearly dominant primary face" with "materially smaller" background faces. The 0.85 ratio permits the second face to be 85% of the primary width, which may not be "clearly dominant" or "materially smaller."

Additionally, the RETRY_CROPS path (lines 86–99) finds a face in a cropped region but does not re-apply the multi-face ambiguity check on the cropped result.

### Proposed Fix

1. Add a code comment documenting the 0.85 threshold as provisional, pending device-level validation.
2. Add a multi-face ambiguity re-check in the RETRY_CROPS path after a face is found in a crop.
3. Create a device-level test plan for dominant-face detection (single face, dominant-primary-with-smaller-background, ambiguous equal-size multi-face).

### Files to Modify
- `engine-local.js` (comment + RETRY_CROPS ambiguity check)
- `engine-local.ts` (equivalent comment + check, to keep TypeScript and JavaScript synchronized)

### Test Requirement
- Device-level test on each target phone: single-face, dominant-primary-with-smaller-background-faces, ambiguous equal-size multi-face
- Record accept/reject outcome for each case

### Status

IMPLEMENTED — commit `ce6a153`. Source-reviewed, NOT device-tested.

---

## Remediation Item R3: No new dependencies

**Requirement:** E6 — Beauty Studio project license decision  
**Source:** MASTER_PLAN.md line 49; Issue #1 decision inputs  
**Severity:** N/A — decision required, not a code change  
**Reversible:** N/A  
**Risk:** None

### Status
OWNER DECISION REQUIRED — No Beauty Studio LICENSE file exists. Owner must decide on project license (separate from CMeIn MIT license) before any distribution.

---

## Remediation Item R4: Licensing gate — no action

**Requirement:** E3 — MediaPipe WASM third-party obligations  
**Source:** EVIDENCE.md lines 84–86; VALIDATION.md lines 75–76  
**Severity:** N/A — blocking decision, not a code change  
**Reversible:** N/A  
**Risk:** Commercial distribution blocked until resolved

### Status
PENDING / OWNER DECISION REQUIRED — The exact `@mediapipe/tasks-vision@0.10.14` WASM artifacts have unresolved third-party notice/source obligations (MediaPipe issue #6431 closed as stale, not resolved). No code change is proposed. Owner must decide whether to proceed with unresolved obligations or defer commercial distribution.

**Constraint:** Do not upgrade or replace the runtime without Owner review. Do not claim commercial-distribution clearance.

---

## Summary of Remediation Items

| Item | Requirement | File(s) | Risk | Status | Owner Decision Required? |
|------|-------------|---------|------|--------|--------------------------|
| R1 | Camera lifecycle stream cleanup | `camera-manager.js` | Low | IMPLEMENTED (ce6a153), NOT device-tested | No |
| R2 | Face ambiguity threshold documentation | `engine-local.js`, `engine-local.ts` | None | IMPLEMENTED (ce6a153), NOT device-tested | No |
| R3 | Beauty Studio project license | N/A | None | PENDING | Yes |
| R4 | MediaPipe WASM licensing gate | N/A | N/A | PENDING | Yes |

---

## Implementation Rules (Adhered To)

- [x] Preserve the three approved effects: Lip Colour, Eye Shadow, Blush
- [x] No redesign or unrelated refactoring
- [x] No Phase 02 features
- [x] No deployment or external hosting
- [x] No third-party service or spending
- [x] No unapproved dependency replacement
- [x] No secrets, personal data, or identifiable client images committed
- [x] All changes traceable to a Phase 01 requirement or confirmed defect

---

## Next Actions

1. Commit and push reconciled Stage 0 documentation to `phase-01/work-audit-2026-12-27`
2. Device-level testing of R1 and R2 on iPhone 17 Pro Max (iOS 27.2.1, Safari)
3. Owner review of R3 (project license) and R4 (WASM licensing)
4. Report results to Issue #1
