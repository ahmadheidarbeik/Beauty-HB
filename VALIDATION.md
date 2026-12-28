# Validation playbook

[Master Plan](MASTER_PLAN.md) · Proposed engineering gates for the first pilot

## Phase 01 | Smallest useful experiment

Use consenting adults and products already available to the participating professional. No training set. Start with one phone and an artist before expanding. Use one fixed light, a marked stand, a neutral reference and a second phone for replication. Test a genuine multi-patch target separately if available. No sensor purchase is required.

| Window | Work | Evidence returned |
|---|---|---|
| Days 1–2 | Verify candidate sources, licensing and local asset paths. Run the existing renderer on one phone | Dependency record, first-load network trace, offline restart, timings and screenshots without client data |
| Days 2–3 | Repeat guided captures on two phones. Include a second face, no face, shadow, blur, wrong orientation and a missing reference | Capture and rejection counts by device and reason |
| Days 3–5 | Compare three approved looks on five volunteers and review specific effects with one artist | Per-look judgments, failure examples described without identifiers, product and technique gaps |
| Days 5–8 | Compare real swatches where available. Conduct at least one real trial for each selected style with permission | Decisions A–D and a revised effort estimate. Record missing trials as pending |

## A · Capture and offline operation

Test five people × two phones × three independent repositioned captures, 30 attempts. Use the same lighting and distance marks. Record first-pass failures and one guided retry separately. Aim for at least 27/30 accepted within one retry, at least 13/15 per device.

**Face-count policy:** zero detected faces must block rendering. One detected face may proceed. When multiple faces are detected, proceed only when one clearly dominant primary face is identified and the other faces are materially smaller; reject ambiguous cases with similarly prominent faces. This is intentional for realistic salon environments where a bystander may appear in the background. Recommend that users capture in a quieter setting, but do not reject every multi-face image automatically. Validate the dominance threshold on target devices and record accepted/rejected cases by reason. An unreadable target must disable reference-based conclusions.

After provisioning, disable connectivity, restart the browser, open a fresh session and render all three looks. Inspect network activity online too. Require zero client-image uploads and no remote dependency during consultation. Report cold start and median and worst preview times by phone. Initial target is median under three seconds after model initialization. Record unsupported devices explicitly.

**Previously observed offline result (exploratory, one device):** On 2026-12-26, the owner tested the installed CMeIn experiment on a Samsung Galaxy S24 FE. With Airplane Mode enabled, Lip Colour, Eye Shadow and Blush worked; after Force Stop, relaunch in Airplane Mode and another run, all three also worked. The result supports offline feasibility on that device and tested experiment. Candidate/build identity and timings were not recorded here, so this does not close the fresh-session, two-phone, timing or release gates above.

**Privacy audit (bounded PASS):** On 2026-12-26, source inspection of `test.html`, `engine-local.js`, `service-worker.js` and `manifest.json`, plus Chrome Remote Debugging Network observation during image selection and execution of all three looks on a Samsung Galaxy S24 FE (SM-S721B), Chrome 159.0.8154.112, found no client-image upload path or external image-data transmission in the inspected files/session. The selected image appeared as a local `blob:http://localhost:8081/...` URL; observed MediaPipe JS/WASM/model resources were local, Service Worker-served or cached. No external requests appeared when filtering out `localhost`. Local `favicon.ico` and `manifest.json` fetches failed with `ERR_CONNECTION_REFUSED`; these were local resource failures, not uploads. See [EVIDENCE.md](EVIDENCE.md), “Phase 01 — Privacy / No Image Transmission Audit”. This PASS is scoped to the named files, device, browser and session; it is not a universal guarantee for future builds or all environments. Repeat after changes to image handling, networking, runtime dependencies or Service Worker behavior.

## B · Preview and feasibility

Review 15 source/look pairs using one accepted capture per person. Rate lip boundary, eye placement, unintended skin changes and recognizability separately. Count a usable preview only when the artist accepts placement and the client recognizes the intended variation. Target 12/15 usable, at least 4/5 per retained style and zero severe distortions in enabled settings. Remove failing effects and rerun affected cases.

For each of three real trials, record what the artist actually used, unavailable products, adjustments, and whether both people would accept the preview for a booking discussion. A look with no executable recipe remains disabled. If no style survives, stop for owner review. Report the small sample and repeated subjects. Never advertise these fractions as accuracy.

## C · Colour and foundation

Compare raw, neutral-corrected and, if available, chart-corrected copies of the same frames. For each person and device, compute all three pairwise CIEDE2000 distances for a consistently marked region. Report the median of those distances per person, then the median across people per phone. Check colour accuracy separately on held-out reference patches. A stable wrong colour can pass a repeatability test.

Enable assisted colour only if repeat variation improves on both devices without worsening held-out error. If no independent reference exists, retain visual comparison only. Compare two or three actual jawline samples in three independent photos per trial. Record the artist's choice before revealing the ranking. Establish the tie margin from the largest observed repeated change in a sample-to-skin distance in calibration trials. Freeze it before independent evaluation.

For an optional ranking pilot use ten new comparison sessions. Require eight or more stable unique first choices across the three photos and agreement with the artist in at least eight of ten sessions. Count ties and abstentions separately and include them in the denominator. Without enough trials, retain side-by-side photos and manual selection. Never delay the core pilot for this gate.

## D · Optional observations

Offer simple regional notes only when the artist says they change an actionable choice. Use separate single-use blotting sheets under the salon's hygiene practice. Record qualitative observation and source, never a sebum percentage. Skip on request. Defer hydration pens, magnifiers and polarizers. If this step adds time without changing a decision, omit it.

## E · iOS Safari Compatibility & Validation

**Designated physical test device:** iPhone 17 Pro Max, iOS 27.2.1, Safari (assigned for Stage 0 device testing, not yet executed).

**Minimum test matrix (proposed for Owner review):**
- iPhone 17 Pro Max, iOS 27.2.1, Safari — primary test device
- HTTPS secure-context requirement for camera access (getUserMedia)
- LAN access via `http://<laptop-ip>:8000/test.html` (HTTP only — camera blocked on iOS Safari without HTTPS)

**Test cases (all NOT TESTED until physical device execution):**

| Test ID | Requirement | Acceptance Criterion | Status |
|---------|-------------|---------------------|--------|
| I1 | HTTPS and camera permissions | Camera access works with proper permissions on HTTPS; denial handled gracefully on HTTP | NOT TESTED |
| I2 | Camera init and release | Stream tracks released on all start/stop/restart/interrupted session paths | NOT TESTED |
| I3 | MediaPipe JS/WASM/model loading | MediaPipe loads without errors; WASM initializes correctly | NOT TESTED |
| I4 | Face detection and RETRY_CROPS | Correct accept/reject for single-face, dominant-primary, ambiguous multi-face | NOT TESTED |
| I5 | Lip Colour / Eye Shadow / Blush | All three effects render correctly separately and together | NOT TESTED |
| I6 | Touch, orientation, safe areas | No clipped content; correct layout in portrait and landscape; safe areas respected | NOT TESTED |
| I7 | Memory pressure and long session | No memory leaks or crashes over extended use | NOT TESTED |
| I8 | First load vs repeat load | Acceptable load times on both first and repeat loads | NOT TESTED |
| I9 | Offline after provisioning | All three looks work offline after a complete online provisioning pass | NOT TESTED |
| I10 | Privacy/no image transmission | Zero client-image uploads on the tested iOS build | NOT TESTED |

**Important:** Desktop emulation does not prove iOS Safari compatibility. All Gate E items require physical iPhone 17 Pro Max (iOS 27.2.1, Safari) testing with evidence (build/commit, Safari version, test steps, outcomes, screenshots/logs).

**HTTPS requirement:** iOS Safari enforces secure contexts for `getUserMedia`. The current development server serves HTTP only on `0.0.0.0:8000`. Camera access on iOS Safari will be blocked over HTTP. A self-signed certificate may be used for local testing; iOS Safari will display a certificate warning that the user must manually accept. This does not weaken browser security.

## Integrated release checks

| Test | Expected outcome |
|---|---|
| No approved look, one look, exhausted item, excluded colour, unavailable technique | No fabricated matches. Correct explanation and explicit recovery |
| Edit after approval, substitute an item, change the palette and reopen | Approval invalidated where appropriate. Historical snapshot remains intact |
| Undo and repeated rendering | No cumulative overlays. Original pixels unchanged |
| RTL layout, small screen, mixed Persian and Latin codes, PDF and print | Readable labels, correct shade codes, no clipped content or accidental private notes |
| Decline saving, cancel, restart, expire, delete, deny camera, fill storage | No silent persistence, cross-session leakage or false save confirmation |
| Network loss and interrupted asset update | Last complete installation works. Missing assets give actionable instructions |
| Consented recall on event day | Correct client, artist, selected revision and real trial clearly distinguished |
| Phase 01 privacy audit, 2026-12-26 | **PASS (scoped):** source inspection and live Network observation found no image-upload path or external image-data transmission in the inspected files/session; see EVIDENCE.md. Re-audit after relevant changes |
| Phase 01 licensing audit, 2026-12-26 | **PENDING:** CMeIn MIT and MediaPipe model commercial-use basis documented; `@mediapipe/tasks-vision@0.10.14` third-party WASM notice/source obligations remain unresolved. Exclude unlicensed demo JPGs from release bundles; see EVIDENCE.md |

Block release for unauthorized disclosure, silent data loss, wrong-client recall, unresolved required rights, unapproved substitutions or reproducible severe distortion. Retest every fix, then repeat one full offline consultation. Revert to the last verified bundle or disable the affected optional function.

## Evidence and pilot decision

Every report must include date, candidate SHA, dependency hashes, device/browser versions, conditions, expected result, actual result, numerator and denominator, exclusions, failure reason, reviewer, decision and next action. Use anonymous run IDs. No identifiable photos or raw client records in Git. Mark unrun checks PENDING. Distinguish PASS, DEFER and STOP.

Start with two or three salons. Record setup minutes, consultation minutes, offers, completed sessions, sessions without founder help, accepted recipes, bookings, actual payments for consultations, repeat use and support minutes. Track trial length and denominators by salon. Define booking conversion as bookings within seven days divided by eligible completed consultations with seven days of follow-up. Exclude existing bookings. Record pre-pilot comparison figures if available. Do not infer causation from a small cohort.

Proposed targets are setup within 30 minutes per salon, median digital consultation within ten minutes excluding physical application and waiting, eight executable choices per ten completed sessions and independent repeat use in at least two salons. Offer a specific renewal price before the free period ends. Count paid renewals separately from expressions of interest. Expand only after at least two paid renewals and positive contribution after support time and kit costs. Otherwise review workflow, pricing or closure before adding features.


## Phase 01 — Licensing gate status (reviewed 2026-12-26)

- CMeIn engine MIT obligations: preserve copyright notice and license text.
- MediaPipe Face Landmarker `float16/1` model: commercial use and redistribution are supported by a MediaPipe maintainer statement; retain the exact artifact hash and source evidence.
- `@mediapipe/tasks-vision@0.10.14`: Apache-2.0 is declared, but third-party obligations for the exact bundled WASM artifacts remain unresolved. The upstream issue #6431 was closed as stale, not resolved. Do not mark the licensing gate PASS until the applicable notices/source obligations are addressed or the exact artifacts are replaced with a reviewed release.
- The 17 demo JPGs with unknown provenance must remain outside product and demo distribution unless their rights are established.

**Current licensing gate: PENDING.** This is a scoped documentation assessment, not a legal opinion. No code, dependency, asset or runtime changes are implied.


### MediaPipe WASM follow-up decision (2026-12-26)

The read-only comparison of selected later MediaPipe Tasks Vision releases did not establish a licensing-evidence improvement over the pinned `0.10.14` WASM artifacts. Do not upgrade solely to address this issue. Keep the current experiment unchanged for controlled internal development; do not include or deploy these exact WASM artifacts in a salon release or commercial trial while their third-party license/notice/source obligations remain unresolved. Reassess only if authoritative compliance evidence becomes available or a specific replacement is proposed. Any replacement requires its own licensing review and local/offline compatibility check. This does not change the model's separately documented CLEAR* commercial-use basis.

**Release implication:** licensing remains **PENDING**; no commercial distribution clearance is granted by this decision. See [EVIDENCE.md](EVIDENCE.md), “Phase 01 — MediaPipe WASM follow-up and interim decision”.
