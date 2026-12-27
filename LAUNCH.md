# CMeIn Beauty Studio — Launch Instructions

## Overview

This delivery contains the complete, runnable CMeIn browser test application:
- **UI entry point:** `test.html`
- **CMeIn engine:** `engine-local.js` (compiled from `engine-local.ts`)
- **Camera manager:** `camera-manager.js`
- **Styles:** `assets/css/premium.css`, `assets/css/luxury.css`
- **MediaPipe runtime:** `assets/mediapipe/vision_bundle.mjs` + WASM binaries
- **Face model:** `assets/model/face_landmarker.task`

## Preserved functionality

The following approved effects are implemented and unchanged:
1. **Lip Colour** — `engine-local.js` / `engine-local.ts` (`renderLook`, `defaultLook`)
2. **Eye Shadow** — `engine-local.js` / `engine-local.ts` (`renderLook`, `defaultLook`)
3. **Blush** — `engine-local.js` / `engine-local.ts` (`renderLook`, `defaultLook`)

No engine code, UI layout, or visual identity was modified during this handoff.

## Prerequisites

- Python 3 (for local HTTP serving)
- A Chromium-based browser (Chrome, Edge) — tested

## Launch

The page must be served over HTTP (ES modules are used). From the project root:

```bash
python -m http.server 8000 --bind 0.0.0.0
```

Then open:

- **Local (this laptop):** `http://localhost:8000/test.html`
- **LAN (mobile, same Wi-Fi):** `http://<your-laptop-ip>:8000/test.html`

## Alternative: npm package

The CMeIn engine is also published as an npm package (`cmein-makeup`):

```bash
npm install github:BarakBurger/cmein-makeup
```

See `README.md` for the package API and demo instructions.

## File inventory

| File | Purpose |
|------|---------|
| `test.html` | Browser UI entry point |
| `camera-manager.js` | Live camera handling module |
| `engine-local.js` | Compiled CMeIn engine (detectFace, renderLook, defaultLook, etc.) |
| `engine-local.ts` | TypeScript source for the engine |
| `assets/css/premium.css` | Premium dark luxury UI styles (mobile-responsive) |
| `assets/css/luxury.css` | Base luxury UI styles |
| `assets/mediapipe/vision_bundle.mjs` | MediaPipe Tasks Vision bundle |
| `assets/mediapipe/vision_bundle.mjs.map` | Source map for the bundle |
| `assets/mediapipe/vision.d.ts` | MediaPipe TypeScript definitions |
| `assets/mediapipe/wasm/vision_wasm_internal.js` | MediaPipe WASM glue (SIMD) |
| `assets/mediapipe/wasm/vision_wasm_internal.wasm` | MediaPipe WASM binary (SIMD) |
| `assets/mediapipe/wasm/vision_wasm_nosimd_internal.js` | MediaPipe WASM glue (no SIMD) |
| `assets/mediapipe/wasm/vision_wasm_nosimd_internal.wasm` | MediaPipe WASM binary (no SIMD) |
| `assets/model/face_landmarker.task` | MediaPipe Face Landmarker model (Apache 2.0) |
| `src/engine.ts` | Engine TypeScript source |
| `src/index.ts` | Package entry point |
| `src/looks.ts` | Look presets |
| `package.json` | npm package manifest |
| `package-lock.json` | Dependency lockfile |
| `tsconfig.json` | TypeScript configuration |
| `LICENSE` | MIT license |
| `README.md` | Package documentation |
| `.github/workflows/build.yml` | CI build workflow |
| `MOBILE_RESPONSIVE_FIX_REPORT.md` | Mobile responsive fix report |

## Excluded files

- 17 demo JPG images (`test/assets/images/` and `.github/assets/looks/`) — excluded due to unverified provenance/licensing
- Demo directory (`demo/`) — not required to run the UI
- `node_modules/`, `dist/` — build artifacts

## Licensing

- Application code: MIT (see `LICENSE`)
- MediaPipe Face Landmarker model: Apache 2.0, loaded from Google's servers at runtime; the `.task` file is included for offline/local use
- TypeScript dev dependency: Apache-2.0
- MediaPipe Tasks Vision bundle: subject to Google's MediaPipe terms; no redistribution clearance claimed
