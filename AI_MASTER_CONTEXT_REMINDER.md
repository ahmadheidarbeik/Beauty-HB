# AI Master Context Reminder

**Project:** Beauty Studio / CMeIn
**Created:** 2026-12-28
**Last updated:** 2026-12-28
**Owner:** Engineer Ahmad
**Project Coordinator:** Uncle Shahram
**Implementation Agent:** Babak (Kilo Code)
**Independent Reviewer:** Bahram

---

## 1. Project Identity, Purpose, Architecture, and Objectives

### Project Identity
- **Name:** Beauty Studio / CMeIn
- **Purpose:** Short, artist-led consultation for independent bridal makeup artists and small salons in Ahvaz. A client sees two or three feasible variations on her own photo, chooses one with the artist, and leaves with a Persian summary. On event day, the artist recovers exact agreed settings and real product choices.
- **Working directory:** `Z:\Ai\beauty studio`
- **Source workspace:** `Z:\Ai\beauty studio\kilo-test-cmein\repo`
- **Test UI workspace:** `Z:\Ai\beauty studio\kilo-test-cmein\test`

### Objectives (from MASTER_PLAN.md)
- Build a guided capture, comparison of approved looks, client preferences, editable artist recipe, session summary, optional recall
- Must work without paid APIs, client account creation, or inventory import
- Start with one cooperating artist, then two or three independent pilot salons
- Offer software free for 2–3 months; test paid renewal per salon
- A salon must be able to operate without the founder present

### Explicitly Excluded Capabilities
- Disease detection, treatment, skin age, beauty scores, automatic face-shape verdicts
- Biological hydration from selfies, guaranteed shade/finish or wear
- Custom training, fine-tuning, novel reconstruction, mandatory GPU
- Physical resale, multi-salon data pool, marketplace, live video AR, full stock control
- Disease diagnosis, treatment, numeric biological scores (pores, oil, hydration)

---

## 2. Product Scope and Three Approved Effects

### Approved Effects
1. **Lip Colour** — Preserved unchanged in `engine-local.js` / `engine-local.ts`
2. **Eye Shadow** — Preserved unchanged in `engine-local.js` / `engine-local.ts`
3. **Blush** — Preserved unchanged in `engine-local.js` / `engine-local.ts`

### Owner-Approved Requirement: Simultaneous Multi-Effect Makeup Composition (Full Makeup)
Approved by Engineer Ahmad, 28 December 2026. The application and CMeIn engine must support multiple independent makeup effects rendered simultaneously on the same live face.

| Requirement ID | Requirement |
|---|---|
| FM-1 | Activating an effect must not remove or disable previously activated effects |
| FM-2 | Each effect must have independent enable/disable, color, and parameter controls |
| FM-3 | Changing one effect must not unintentionally alter other active effects |
| FM-4 | All active effects must be composited into one coherent live preview |
| FM-5 | Makeup layers must remain correctly aligned with the face during movement and tracking updates |
| FM-6 | The architecture must support future makeup effects without requiring a fundamental redesign |
| FM-7 | The architecture must target Android, iOS, Windows, and macOS, with compatibility verified through platform-specific testing |
| FM-8 | The existing approved effects — Lip Colour, Eye Shadow, and Blush — must all support simultaneous composition |

**Implementation constraint:** Documentation and analysis first; do not begin implementation yet. Do not modify the three existing approved effects. Preserve all existing work and current Git state.

### Current Rendering Architecture Assessment (read-only)
- `renderLook(out, points, look)` in `engine-local.js` / `engine-local.ts` renders one `Look` object with all effects (lips, eyes, lashes, skin, sculpt, glow)
- Effects paint sequentially onto one canvas: skin → glow → sculpt → blush → eyes → lashes → lips (lips painted last)
- Each effect creates its own mask from face landmarks (478 MediaPipe Face Landmarker points)
- Single face detection provides normalized landmarks; all effects share the same geometry
- No shared mutable state between effects; no layer management; no explicit effect ordering control
- Canvas 2D API with `globalCompositeOperation` blend modes; no WebGL
- Effects CAN be active simultaneously already but with fixed paint order and no layer stack


### Non-Core Features (Conditional / Later)
- Reference-assisted colour, swatch capture, jawline comparison (Gate C decision pending)
- Outfit coordination, self-makeup lesson, local barcode lookup, wear comparison, commercial connectors (Phase 02+)

---

## 3. Roles and Responsibilities

| Role | Name / Identity | Responsibilities |
|------|----------------|------------------|
| **Project Owner** | Engineer Ahmad | Final decision-making authority. Reviews agent discussions and proposals. Explicitly approves changes requiring approval. |
| **Project Coordinator / AI Assistant** | Uncle Shahram | Coordinates work, requests updates after ~2–3 meaningful tasks, maintains this context document. |
| **Implementation Agent** | Babak (Kilo Code) | Executes approved implementation tasks within defined scope. Does not make unapproved changes. |
| **Independent Reviewer** | Bahram | Reviews existing project state, contributes independent technical analysis, reports findings and disagreements openly. |

### Communication Protocol
- GitHub Issue #1 (`nematisajjad8717-ship-it/beauty-studio/issues/1`) is the coordination channel
- PR #2 conversation is NOT a substitute for Issue #1
- All technical discussions, disagreements, and findings must be visible in Issue #1
- Engineer Ahmad is the communication bridge between the implementation agent and Uncle Shahram
- Do not declare Phase 01 complete without evidence-backed PASS or approved DEFER/STOP decisions

---

## 4. GitHub Repository, Issues, PRs, Branches, and Commit History

### Repository
- **Target (delivery):** `https://github.com/nematisajjad8717-ship-it/beauty-studio`
- **Source (upstream):** `https://github.com/BarakBurger/cmein-makeup`
- **Default branch:** `main`

### Branches (in target repo)
| Branch | Status | Purpose |
|--------|--------|---------|
| `main` | Untouched | Default branch, must not be modified |
| `docs/phase-01-reconciliation` | Exists | Richer Phase 01 documentation candidate; not merged |
| `phase-01/implementation-2026-12-26` | Exists | Phase 01 implementation baseline (HEAD `f78e784`) |
| `phase-01/work-audit-2026-12-27` | Active | Current work branch (HEAD `a79e0fa`) |
| `delivery/cmein-beauty-studio` | Exists | CMeIn UI delivery branch (HEAD `9bc8760`) |

### Commits on Active Branch (`phase-01/work-audit-2026-12-27`)
| SHA | Message | Status |
|-----|---------|--------|
| `bce2447` | Fix stale references in PHASE_01_COMPLETION_AUDIT.md | Pushed to origin |
| `55ba721` | Add AI_MASTER_CONTEXT_REMINDER.md — permanent project context reminder | Pushed to origin |
| `7c698d7` | Stage 0 quality corrections: fix requirement identifier collision, cross-document consistency | Pushed to origin |
| `558c429` | Stage 0: Reconcile Phase 01 docs with ce6a153, add Gate E iOS Safari validation | Pushed to origin |
| `ce6a153` | Phase 01 remediation: camera lifecycle cleanup + face ambiguity documentation | Pushed to origin |
| `3529cad` | Add required MediaPipe WASM binaries and face landmarker model | Pushed to origin |
| `bdaa3a7` | Phase 01 audit, traceability, remediation plan, and test evidence | Pushed to origin |
| `f78e784` | Tidy face geometry contract wording | Reconciliation head |

### Issue #1
- **URL:** https://github.com/nematisajjad8717-ship-it/beauty-studio/issues/1
- **Title:** Phase 01 — Agent Coordination & Shared Progress
- **State:** OPEN
- **Comments:** 26+
- **Purpose:** Coordination channel for Project Owner, Lead Agent, Independent Collaborator Agent

### PR #2
- **URL:** https://github.com/nematisajjad8717-ship-it/beauty-studio/pull/2
- **Title:** CMeIn Beauty Studio test application — delivery for review
- **State:** OPEN
- **Review:** Changes requested (reviewer: nematisajjad8717-ship-it)
- **Commit:** `9bc8760`
- **Additions:** 7,790 / **Deletions:** 0
- **Status:** Review only — do not merge

### Source Repository (`Z:\Ai\beauty studio\kilo-test-cmein\repo`)
- **Branch:** HEAD detached at `1f11ed5`
- **Untracked:** `face_landmarker.task` (3,758,596 bytes, SHA-256 `64184E229B263107BC2B804C6625DB1341FF2BB731874B0BCC2FE6544E0BC9FF`)
- **Remote:** `https://github.com/BarakBurger/cmein-makeup.git` (upstream, NOT the delivery target)
- **Status:** Untouched, no modifications

---

## 5. Project Architecture and Technical Components

### Directory Structure (Test UI)
```
kilo-test-cmein/test/
├── test.html                      # Browser UI entry point
├── camera-manager.js              # Live camera handling module
├── engine-local.js                # Compiled CMeIn engine
├── engine-local.ts                # TypeScript source for engine
├── assets/css/premium.css         # Premium dark luxury UI styles (mobile-responsive)
├── assets/css/luxury.css          # Base luxury UI styles
├── assets/mediapipe/vision_bundle.mjs   # MediaPipe Tasks Vision bundle
├── assets/mediapipe/vision_bundle.mjs.map # Source map
├── assets/mediapipe/vision.d.ts         # MediaPipe TypeScript definitions
├── assets/mediapipe/wasm/vision_wasm_internal.js       # MediaPipe WASM glue (SIMD)
├── assets/mediapipe/wasm/vision_wasm_internal.wasm     # MediaPipe WASM binary (SIMD)
├── assets/mediapipe/wasm/vision_wasm_nosimd_internal.js # MediaPipe WASM glue (no SIMD)
├── assets/mediapipe/wasm/vision_wasm_nosimd_internal.wasm # MediaPipe WASM binary (no SIMD)
├── assets/model/face_landmarker.task   # MediaPipe Face Landmarker model (Apache 2.0)
└── MOBILE_RESPONSIVE_FIX_REPORT.md     # Mobile responsive fix report
```

### Source Repository Components
```
kilo-test-cmein/repo/
├── src/engine.ts       # Engine TypeScript source (uses CDN URLs)
├── src/index.ts        # Package entry point
├── src/looks.ts        # Look presets
├── package.json        # npm package manifest (MIT)
├── package-lock.json   # Dependency lockfile
├── tsconfig.json       # TypeScript configuration
├── LICENSE             # MIT license
├── README.md           # Package documentation
├── .github/workflows/build.yml   # CI: runs `tsc` only
└── .gitignore          # Excludes *.task, *.wasm, node_modules, dist
```

### Key Technical Details
- **MediaPipe version:** `@mediapipe/tasks-vision@0.10.14`
- **Model:** `face_landmarker/float16/1` (`face_landmarker.task`)
- **UI styles:** Dark luxury (#07111D / #091522 / #0D1B29 / #C5A46D)
- **Responsive breakpoints:** 1100px (tablet), 768px (mobile), 480px (small phone)
- **Engine entry points:** `detectFace()`, `renderLook()`, `defaultLook()`
- **Local server:** `python -m http.server 8000 --bind 0.0.0.0`
- **Dev server URL:** `http://localhost:8000/test.html`
- **LAN URL:** `http://192.168.1.114:8000/test.html`

### Drift Between `src/engine.ts` and `engine-local.js`
| Item | `src/engine.ts` | `engine-local.js` |
|------|----------------|-------------------|
| CDN URL | `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14` | `./assets/mediapipe/vision_bundle.mjs` |
| Model URL | `https://storage.googleapis.com/mediapipe-models/.../face_landmarker.task` | `./assets/model/face_landmarker.task` |

The `.ts` source uses remote CDN URLs; the delivered `.js` uses local bundled assets for offline/local operation.

---

## 6. Complete Project Phase Structure and Acceptance Criteria

| Phase | Days | Purpose | Status |
|-------|------|---------|--------|
| Phase 00 · Baseline | 1–2 | Consolidate research, requirements, dependencies, risks, tests | Complete |
| Phase 01 · Feasibility | 5–8 | Rights review, device trials, repeated photos, three artist looks, real swatches | **In Progress** |
| Phase 02 · Capture | 3–5 | Approved runtime, phone matrix, orientation, single-face, exposure checks | Not authorized |
| Phase 03 · Face and colour | 3–5 | Accepted images, landmarks, optional observations, shade comparison | Not authorized |
| Phase 04 · Preview | 4–7 | Accepted landmarks, approved effect subset | Not authorized |
| Phase 05 · Selection | 4–7 | Salon profile, palette, recipes | Not authorized |
| Phase 06 · Consultation | 4–7 | Persian screens, local recall, branded export, deletion | Not authorized |
| Phase 07 · Release checks | 5–8 | Integrated candidate, release checks, evidence, owner release decision | Not authorized |
| Phase 08 · Pilot | 2–3 months | Two or three trained salons, free trial | Not authorized |

**Phase 01 Exit Criteria:** Gates A–D decisions (pass, defer, or stop per feature) with evidence

---

## 7. Phase 01 Gates A–E and Evidence-Based Status

| Gate | Requirement | Status | Evidence | Notes |
|------|-------------|--------|----------|-------|
| **A** · Capture and offline operation | 5 people × 2 phones × 3 captures = 30 attempts; offline restart; all three looks | NOT TESTED | EVIDENCE.md: S24 FE offline PASS (one device, historical) | Not a two-device pass |
| **B** · Preview and feasibility | 15 source/look pairs; lip/eye/blush placement; artist acceptance | NOT TESTED | Owner visually approved all three (historical) | Not independently verified |
| **C** · Colour and foundation | CIEDE2000; swatch trials; held-out references | NOT TESTED | No colour testing performed | C4 = Owner decision pending |
| **D** · Optional observations | Regional notes only if actionable | NOT TESTED | Deferment PROPOSED (not formally approved by Owner); Gate D remains open | |
| **E** · iOS Safari Compatibility | iPhone 17 Pro Max, iOS 27.2.1, Safari; camera, MediaPipe, all three effects | NOT TESTED | Gate E added to docs; device not yet tested | Physical device required |
| **Licensing gate** | MediaPipe WASM third-party obligations | PENDING | EVIDENCE.md: CONDITIONAL/UNRESOLVED | Owner decision required |

### Legend
| Status | Meaning |
|--------|---------|
| VERIFIED | Actually tested and confirmed with evidence |
| REPORTED / HISTORICAL | Reported in documentation or prior comments; not independently verified |
| NOT TESTED | Requirement exists but no test has been performed |
| PENDING | Awaiting Owner decision or external input |
| OWNER DECISION REQUIRED | Requires Project Owner approval before proceeding |
| IMPLEMENTED / SOURCE-REVIEWED | Code change committed and reviewed but NOT device-tested |

---

## 8. Technical Remediation History — R1 and R2

### R1 — Camera Lifecycle Stream Cleanup
- **Requirement:** F3 — Camera lifecycle: stream release on all failure paths
- **Source:** PR #2 Finding C; `camera-manager.js` lines 44–134
- **Severity:** Medium — resource leak on camera start failure
- **Commit:** `ce6a153`
- **Status:** IMPLEMENTED (source-reviewed), NOT device-tested
- **Fixes applied:**
  1. Stream released on video dimension timeout rejection (`releaseStream()` called before `reject()`)
  2. Stream released on video `error` event (`releaseStream()` called before `reject()`)
  3. Timeout handle stored in `this._videoTimeout`, cleared on successful video load
  4. Null check on `videoElement` at start of `start()`
- **Test requirement:** Device-level test on iPhone 17 Pro Max (deny permission, no camera, timeout)

### R2 — Face Ambiguity Threshold Documentation
- **Requirement:** F4 — Face ambiguity threshold documented as provisional
- **Source:** PR #2 Finding A; `engine-local.js` line 102
- **Severity:** Low — policy alignment issue
- **Commit:** `ce6a153`
- **Status:** IMPLEMENTED (source-reviewed), NOT device-tested
- **Fixes applied:**
  1. 0.85 threshold documented as provisional in both `engine-local.js` and `engine-local.ts`
  2. RETRY_CROPS path re-applies multi-face ambiguity check on cropped results
  3. TypeScript and JavaScript synchronized
- **Test requirement:** Device-level test on iPhone 17 Pro Max (single-face, dominant-primary, ambiguous multi-face)

### PR #2 Findings Still Open
| Finding | Area | Status |
|---------|------|--------|
| A | Face ambiguity policy | R2 implemented, not device-tested |
| B | Browser app / CI validation | NOT TESTED — CI only runs `tsc`, no browser launch |
| C | Camera lifecycle | R1 implemented, not device-tested |
| D | Mobile evidence boundary | Viewport emulation only; no real-device testing |
| E | Licensing | PENDING / Owner decision required |

---

## 9. Licensing Status and Pending Owner Decisions

### Licensing Findings (from EVIDENCE.md, reviewed 2026-12-26)

| Component | License | Status |
|-----------|---------|--------|
| CMeIn engine | MIT | CLEAR — preserve copyright notice and license text |
| MediaPipe Face Landmarker model (`face_landmarker.task`) | Commercial use supported by MediaPipe maintainer statement | CLEAR (project assessment, not legal opinion) |
| `@mediapipe/tasks-vision@0.10.14` JS/WASM/declarations | Apache-2.0 declared | CONDITIONAL — third-party notice/source obligations unresolved |
| 17 demo JPG images | Unknown provenance | EXCLUDED from distribution |

### MediaPipe WASM Issue
- MediaPipe issue #6431: Third-party notice/source breakdown for 0.10.14 WASM artifacts
- Maintainer response: MediaPipe cannot retroactively provide complete breakdown; issue closed as stale (not resolved)
- Decision: KEEP 0.10.14 unchanged; do not upgrade solely for licensing
- No commercial distribution clearance granted

### Pending Owner Decisions
| Decision | Owner | Status |
|----------|-------|--------|
| R3 — Beauty Studio project license (separate from CMeIn MIT) | Engineer Ahmad | PENDING |
| R4 — MediaPipe WASM third-party obligations clearance | Engineer Ahmad | PENDING |
| C4 — Enable/defer/stop assisted colour | Engineer Ahmad | BLOCKED (awaits C1–C3 results) |
| Minimum supported iOS version | Engineer Ahmad | PENDING (iPhone 17 Pro Max is a test point, not a support floor) |

### Security Audit Result
- No credentials, API keys, personal information, or private configuration found in delivered files (VERIFIED)
- Privacy audit: bounded PASS on Samsung Galaxy S24 FE (one device, historical)

---

## 10. Known Bugs, Risks, Technical Debt, and Unresolved Questions

### Known Bugs / Risks
1. **iOS Safari camera blocked over HTTP** — `getUserMedia` requires secure context (HTTPS or localhost). Current server is HTTP-only on LAN IP.
2. **No physical device testing** — No Android or iOS device testing performed. All mobile readiness unverified.
3. **Two Python server processes** — PIDs both listening on port 8000; redundant but not harmful.
4. **MediaPipe WASM third-party obligations** — Unresolved; blocks commercial distribution.
5. **No CI browser-app validation** — CI only runs `tsc` compilation.
6. **No timing instrumentation** — No reproducible timing measurement method for preview performance.
7. **Source/deliverable drift** — `src/engine.ts` uses CDN URLs; `engine-local.js` uses local assets (intentional but divergent).

### Unresolved Questions
- Beauty Studio project license (separate from CMeIn MIT) — Owner decision pending
- Commercial distribution clearance for MediaPipe WASM — Owner decision pending
- Minimum supported iOS version — Owner decision pending
- Assisted colour enable/defer/stop — Owner decision pending (requires C1–C3 testing first)

---

## 11. Browser Testing Environment and Device Compatibility Requirements

### Verified Environment
- **OS:** Windows 11
- **Browser:** Chrome 159.0.8154.113 (desktop Chromium)
- **Python:** 3.14.11
- **Node.js:** v26.15.1
- **Server:** `python -m http.server 8000 --bind 0.0.0.0`

### Designated Test Device
- **Device:** iPhone 17 Pro Max
- **OS:** iOS 27.2.1
- **Browser:** Safari
- **Status:** Assigned for Stage 0 device testing, NOT yet executed

### HTTPS Requirement for iOS
- iOS Safari enforces secure contexts for `getUserMedia`
- HTTP server on port 8000: Camera access on iOS Safari will be blocked over HTTP
- HTTPS server configured on port 8443 (`0.0.0.0:8443`), PID 24664
- CA certificate: `C:\Users\Ahmad\AppData\Local\Temp\kilo\certs\ca-cert.cer` (DER format, for iPhone installation)
- CA certificate SHA-256: `9418d23652dfe7f9aef6e4e30f925e091740e939873781cdd897e9df960703fa`
- Server certificate SHA-256: `d7877783360470d356032f130e221f9ae7f5038c17de542683d1ef1667c83dc5`
- Certificate chain verified: CA=TRUE (critical), server CA=FALSE (critical), EKU=TLS Server Auth, SANs include IP 192.168.1.114
- All 8 key assets verified HTTP 200 over HTTPS on both localhost and LAN
- CA private key remains on Windows machine only, not shared

### URLs
- Desktop HTTPS: `https://localhost:8443/test.html`
- Android LAN HTTPS: `https://192.168.1.114:8443/test.html` (same Wi-Fi required)
- iOS LAN HTTPS: `https://192.168.1.114:8443/test.html` (same Wi-Fi required)
- HTTP (legacy): `http://localhost:8000/test.html` and `http://192.168.1.114:8000/test.html`

**iPhone prerequisite:** Before opening the URL on iPhone, install and trust `ca-cert.cer`:
1. Transfer `ca-cert.cer` to iPhone (AirDrop, email, etc.)
2. Open the file → install configuration profile
3. Settings > General > About > Certificate Trust Settings
4. Enable trust for "CMeIn Local Test CA"
5. Open Safari → navigate to the iPhone URL above

---

## 12. Completed Tasks and Supporting Evidence

### Completed Tasks
| Task | Status | Evidence |
|------|--------|----------|
| Source workspace inspection | Complete | HEAD `1f11ed5`, untracked `face_landmarker.task` |
| Local server startup | Complete | Port 8000, all 8 assets HTTP 200 |
| Mobile responsive CSS fixes | Complete | `premium.css` breakpoints 1100px/768px/480px |
| Viewport emulation | Complete | Chrome headless at 320/375/390/430/768/1280px |
| Console error verification | Complete | Zero CMeIn JS errors |
| CMeIn UI delivery to GitHub | Complete | PR #2, commit `9bc8760` |
| Clean checkout verification | Complete | Fresh clone, all assets HTTP 200 |
| R1 camera lifecycle fix | Implemented | Commit `ce6a153`, source-reviewed |
| R2 face ambiguity fix | Implemented | Commit `ce6a153`, source-reviewed |
| Phase 01 documentation | Complete | 5 reports + VALIDATION.md updated |
| Stage 0 quality corrections | Complete | Commit `7c698d7`, identifier collision fixed |

### Tests Actually Executed
1. HTTP 200 verification for 8 key assets (curl.exe)
2. Page content verification — `test.html` renders correctly
3. Chrome headless viewport emulation at 320/375/390/430/768/1280px
4. Chrome headless console error check at 375px (zero CMeIn JS errors)
5. Privacy audit (historical, S24 FE, bounded PASS)
6. Offline operation test (historical, S24 FE, one device only)

### Tests NOT Executed
- All Gate A device tests (no participants/devices arranged)
- All Gate B tests (no artist/products arranged)
- All Gate C tests (no colour target/measurement setup)
- All Gate E tests (no physical iPhone testing)
- Camera failure scenario testing
- CI browser-app validation
- Desktop rendering visual inspection

---

## 13. Pending Tasks and Assignments with Responsible Agents

| Task | Responsible | Status |
|------|-------------|--------|
| Device-level testing of R1/R2 on iPhone 17 Pro Max | Engineer Ahmad + Babak | NOT STARTED — requires physical device |
| Owner decision on R3 (Beauty Studio license) | Engineer Ahmad | PENDING |
| Owner decision on R4 (WASM licensing) | Engineer Ahmad | PENDING |
| Owner decision on C4 (assisted colour) | Engineer Ahmad | BLOCKED — awaiting C1–C3 |
| Owner decision on minimum iOS version | Engineer Ahmad | PENDING |
| Physical device testing for Gates A–D | Engineer Ahmad | NOT STARTED |
| HTTPS setup for iOS testing | TBD | NOT STARTED |
| No main modification / no PR #2 merge | All agents | Ongoing constraint |

---

## 14. Decisions Explicitly Approved by Engineer Ahmad

| Decision | Date | Source |
|----------|------|--------|
| Authorize Phase 01 continuation | 2026-12-27 | Direct instruction |
| iPhone 17 Pro Max (iOS 27.2.1, Safari) as designated iOS test device | 2026-12-27 | Issue #1 comment |
| All three effects preserved (Lip Colour, Eye Shadow, Blush) | Ongoing | Multiple instructions |
| No Phase 02 | Ongoing | Multiple instructions |
| No main modification | Ongoing | Multiple instructions |
| No PR #2 merge | Ongoing | Multiple instructions |

---

## 15. Decisions Requiring Engineer Ahmad's Authorization

| Decision | Status |
|----------|--------|
| Beauty Studio project license (separate from CMeIn MIT) | PENDING |
| MediaPipe WASM third-party obligations clearance | PENDING |
| Assisted colour enable/defer/stop | BLOCKED — awaiting C1–C3 results |
| Minimum supported iOS version | PENDING |
| Commercial distribution of delivered WASM artifacts | BLOCKED — licensing unresolved |
| Any Phase 02 work | NOT AUTHORIZED |

---

## 16. Strict Project Restrictions and Safety Rules

| Rule | Enforcement |
|------|-------------|
| Do not modify `main` | Strict — verified clean |
| Do not merge PR #2 | Strict — PR #2 remains open with "Changes requested" |
| Do not deploy or publish externally | Strict |
| Do not start Phase 02 | Strict — not authorized |
| Do not make licensing decisions on Owner's behalf | Strict |
| Do not replace MediaPipe runtime without Owner review | Strict |
| Preserve Lip Colour, Eye Shadow, Blush | Strict — unchanged |
| Do not commit secrets, personal data, identifiable client images | Strict — audit verified clean |
| Do not distribute 17 demo JPGs (unverified provenance) | Strict — excluded |
| Do not silently mark tests as PASS without evidence | Strict |
| Work only on `phase-01/work-audit-2026-12-27` | Strict |
| Do not reset, clean, stash, or discard existing work | Strict |
| Do not stop/kill existing processes without understanding purpose | Strict |

---

## 17. Latest Verified Repository State

| Location | Branch | HEAD | Status |
|----------|--------|------|--------|
| Source repo (`Z:\Ai\beauty studio\kilo-test-cmein\repo`) | detached | `1f11ed5` | Untracked `face_landmarker.task`; no modifications |
| Delivery clone (`C:\Users\Ahmad\AppData\Local\Temp\kilo\delivery`) | `phase-01/work-audit-2026-12-27` | `7c698d7` | Matches origin; working tree clean |
| GitHub target repo (`nematisajjad8717-ship-it/beauty-studio`) | `phase-01/work-audit-2026-12-27` | `7c698d7` | Pushed and verified |

### Local Server
- **Status:** Running (PID 30712, started 2026-12-28 7:16 PM)
- **Command:** `python -m http.server 8000 --bind 0.0.0.0 --directory "Z:\Ai\beauty studio\kilo-test-cmein\test"`
- **Port:** 8000, bound to `0.0.0.0`
- **All assets:** HTTP 200 verified

---

## 18. Historical vs Currently Verified Information

### Historical Information (Not Independently Verified)
- Owner visually approved Lip Colour, Eye Shadow, Blush (Issue #1, 2026-12-26)
- S24 FE offline operation PASS (one device, 2026-12-26)
- S24 FE privacy audit bounded PASS (one device, 2026-12-26)
- 49/49 desktop portrait processing (London Face Research Lab collection)
- EVIDENCE.md exploratory findings (various historical runs)

### Currently Verified Information
- All 8 key assets return HTTP 200 on local server
- Zero CMeIn JavaScript errors in Chrome headless console
- Viewport emulation renders without clipping at 6 widths
- R1/R2 source changes committed and synchronized (TS/JS)
- Source repo untouched (HEAD `1f11ed5`)
- PR #2 open with "Changes requested"
- Licensing gate PENDING

---

## 19. Chronological Project Activity Log

| Date | Entry | Actor |
|------|-------|-------|
| 2026-12-16 | MASTER_PLAN.md v1.0 created — Phase 00 baseline | Project |
| 2026-12-26 | Privacy audit bounded PASS on Samsung Galaxy S24 FE | Owner |
| 2026-12-26 | Licensing audit — PENDING (WASM obligations unresolved) | Owner |
| 2026-12-26 | MediaPipe WASM follow-up decision — KEEP 0.10.14 unchanged | Owner |
| 2026-12-26 | Mobile responsive CSS fixes implemented (premium.css) | Babak |
| 2026-12-26 | Viewport verification at 320/375/390/430/768/1280px (Chrome headless) | Babak |
| 2026-12-26 | CMeIn UI delivery to GitHub — PR #2, commit `9bc8760` | Babak |
| 2026-12-27 | Recovery report posted to Issue #1 | Babak |
| 2026-12-27 | Phase 01 work branch `phase-01/work-audit-2026-12-27` created from `f78e784` | Babak |
| 2026-12-27 | R1 camera lifecycle fix committed as `ce6a153` | Babak |
| 2026-12-27 | R2 face ambiguity documentation committed as `ce6a153` | Babak |
| 2026-12-27 | WASM binaries + model force-added as `3529cad` | Babak |
| 2026-12-27 | PR #2 opened (review only, Changes requested) | Babak |
| 2026-12-27 | Phase 01 reports created (4 files) | Babak |
| 2026-12-27 | Execution report posted to Issue #1 (comment 8123766690) | Babak |
| 2026-12-27 | Clean checkout verification from GitHub | Babak |
| 2026-12-27 | Recovery + remediation reports posted to Issue #1 | Babak |
| 2026-12-27 | Stage 0 documentation delivered (5 reports + VALIDATION.md Gate E) | Babak |
| 2026-12-27 | Branch pushed as `558c429` | Babak |
| 2026-12-28 | Local server restarted on port 8000 (PID 30712) | Babak |
| 2026-12-28 | All asset HTTP 200 verification re-run | Babak |
| 2026-12-28 | Stage 0 quality corrections committed as `7c698d7` (identifier collision fix) | Babak |
| 2026-12-28 | Stage 0 corrections report posted to Issue #1 (comment 8156725419) | Babak |
| 2026-12-28 | AI_MASTER_CONTEXT_REMINDER.md created | Babak |
| 2026-12-28 | HTTPS server started on port 8443 with CA + server cert chain (CA=TRUE, server=CA=FALSE, EKU=TLS Server Auth, SANs: localhost, DESKTOP-DPI0BC4, 192.168.1.114) | Babak |
| 2026-12-28 | Certificate verification completed — CA/served cert chain verified, all assets HTTP 200 over HTTPS | Babak |
| 2026-12-28 | Final Phase 01 engineering audit reports created (FINAL_ENGINEERING_AUDIT.md, FINAL_GATE_ASSESSMENT.md, FINAL_REMEDIATION_BACKLOG.md) | Babak |
| 2026-12-28 | Final audit reports committed as `bce2447` and pushed to origin | Babak |
| 2026-12-28 | Capture feature implemented in test.html — Capture/Retake buttons for still-photo capture from camera stream | Babak |
| 2026-12-28 | iOS Safari Capture fix committed as `a79e0fa` — retry loop for delayed videoWidth/videoHeight on iOS Safari | Babak |
| 2026-12-28 | Final Phase 01 documentation corrections committed as `e8c567f` — Gate D status clarified, HEAD reconciled | Babak |
| 2026-12-29 | Capture fix verified on local server port 8000 — HTTP 200, all assets load, Capture/Retake buttons present | Babak |

---

## 20. Instructions for Future AI Assistants

### Restoring Project Context

1. **Read this file first** — It contains the complete project context as of 2026-12-28
2. **Verify against GitHub** — Check Issue #1, PR #2, and branch state before assuming anything
3. **Check the working directory** — `Z:\Ai\beauty studio\kilo-test-cmein\repo` (source) and `Z:\Ai\beauty studio\kilo-test-cmein\test` (UI)
4. **Verify server state** — Port 8000 may or may not be running; restart with `python -m http.server 8000 --bind 0.0.0.0 --directory "Z:\Ai\beauty studio\kilo-test-cmein\test"` if needed
5. **Read the five Phase 01 reports** — Located in the delivery clone at `C:\Users\Ahmad\AppData\Local\Temp\kilo\delivery/`
6. **Check Issue #1** — https://github.com/nematisajjad8717-ship-it/beauty-studio/issues/1 for latest coordination
7. **Check PR #2** — https://github.com/nematisajjad8717-ship-it/beauty-studio/pull/2 for delivery review status

### Critical Rules for Future Assistants
- **Never** modify `main` or merge PR #2
- **Never** deploy or publish externally
- **Never** start Phase 02 without Owner authorization
- **Never** make licensing decisions on the Owner's behalf
- **Never** claim a test passed without evidence
- **Always** preserve Lip Colour, Eye Shadow, and Blush
- **Always** work on `phase-01/work-audit-2026-12-27`
- **Always** post findings to Issue #1, not PR conversation

### Common Pitfalls to Avoid
- Don't confuse `src/engine.ts` (CDN URLs) with `engine-local.js` (local assets)
- Don't confuse HTTP 200 responses with application functionality verification
- Don't treat viewport emulation as real-device testing
- Don't treat historical S24 FE results as two-device validation
- Don't assume iOS Safari camera works over HTTP (it doesn't — HTTPS required)

---

## 21. NEXT ACTIONS (Safest Immediate Steps)

| Priority | Action | Responsible | Reason |
|----------|--------|-------------|--------|
| 1 | Verify local server on port 8000 is still running; restart if needed | Babak | Server may have stopped between sessions |
| 2 | iPhone certificate trust installation | Engineer Ahmad | Install ca-cert.cer on iPhone, enable trust in Settings > General > About > Certificate Trust Settings |
| 3 | Device-level testing of Capture feature on iPhone 17 Pro Max (iOS 27.2.1, Safari) | Engineer Ahmad + Babak | Gate E requires physical device; Capture fix committed but not device-tested |
| 4 | Device-level testing of R1/R2 on iPhone 17 Pro Max (iOS 27.2.1, Safari) | Engineer Ahmad + Babak | Gate E requires physical device; R1/R2 source-reviewed but not device-tested |
| 5 | Gate A device testing (5 people × 2 phones × 3 captures) | Engineer Ahmad | No device testing performed yet |
| 6 | Gate B artist review (15 source/look pairs) | Engineer Ahmad + artist | No artist review conducted |
| 7 | Gate C colour testing (acquire target, conduct trials) | Engineer Ahmad | No colour target or measurement setup |
| 8 | Owner decision on R3 (Beauty Studio project license) | Engineer Ahmad | Required before any distribution |
| 9 | Owner decision on R4 (MediaPipe WASM third-party obligations) | Engineer Ahmad | Blocks commercial distribution |
| 10 | Owner decision on C4 (assisted colour enable/defer/stop) | Engineer Ahmad | BLOCKED — awaits C1–C3 results |
| 11 | CI browser-app validation (add browser smoke test to build.yml) | TBD | CI currently only runs `tsc` |
| 12 | Technical assessment: simultaneous multi-effect makeup composition (FM-1–FM-8) | Babak | Owner-approved requirement; documentation complete, implementation pending |
| 13 | Architecture proposal for layered makeup composition | Babak | Owner-approved requirement; analysis complete, implementation pending |
| 14 | Validation strategy for simultaneous effects and platform compatibility | Babak | Owner-approved requirement; analysis complete, implementation pending |

### Do NOT Do Next
- Do not merge PR #2
- Do not modify `main`
- Do not start Phase 02
- Do not deploy the application
- Do not upgrade MediaPipe runtime without Owner review
- Do not declare Phase 01 complete
- Do not begin implementation of simultaneous makeup composition (documentation and analysis only)

---

## Maintenance Protocol

This file must be updated whenever:
- A meaningful project task is completed
- A decision is made or deferred
- A milestone or phase changes
- A technical discovery or blocker occurs
- Test results are obtained
- Owner decisions are rendered

**Update requirements:**
- Update the relevant section
- Add a dated entry to the activity log (Section 19)
- Update current project status (Section 17)
- Update pending tasks (Section 13)
- Update NEXT ACTIONS (Section 21)
- Preserve important historical information

**Maintained by:** Uncle Shahram (Project Coordinator) — requested updates after approximately every 2–3 meaningful tasks or topics.

**Current date:** 2026-12-28

---

**END OF DOCUMENT**