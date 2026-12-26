# Evidence and dependency register

[Master Plan](MASTER_PLAN.md) · 2026-12-16

## Evidence levels

A source review confirms an interface or a published claim. A prior exploratory run demonstrates behavior in a particular setup. A reproduced test ties observations to pinned files and devices. Only a documented release decision enables a feature in the pilot. A limited device/session privacy audit is recorded below; broader salon, artist, client-outcome and field-feasibility results are not established yet.

## Prior exploratory findings

These are historical project notes. Raw runs and images are outside this baseline. The candidate revision below was inspected for planning. Its identity with the earlier tested build is unverified. Reproduce relevant findings before relying on them.

| Candidate and input | Observed result | Decision |
|---|---|---|
| MediaPipe + CMeIn, 49 frontal portraits from the London Face Research Lab collection | 49/49 processed on a desktop browser | Evaluate on target phones. Completion measures neither realism nor artist reproducibility |
| BeautyGAN and PSGAN, 12 portraits × two references each | Lip sample moved closer to reference in 19/24 and 20/24 cases respectively. Unwanted skin colour shifts and visible artifacts occurred | Exclude free-form reference transfer from core |
| HijabMatch | 19/49 labels changed after a 10% brightness reduction | No automatic seasonal colour verdict |
| Face-shape classifiers | Earlier class assignments were unstable or heavily concentrated, with mismatched label sets | Use landmarks for placement only |
| Skin Scan, 49 subjects × six conditions | Pore output zero in all 294 images. Lower resolution shifted oil and hydration scores by up to 20.06 and 18.42 points on a 100-point scale | Exclude numeric biological scores |
| Smart Beauty Pores wrinkle mask, same six conditions | Median mask area changed from 1,244 to 1,946 pixels after 5° rotation | No wrinkle count or severity claim |
| Glowlytics and acne experiments | Incomplete runtime or inadequate detection evidence | Exclude diagnosis and treatment |

Repeated conditions are correlated observations. No medical reference labels, local population validation, mobile acceptance or willingness-to-pay study is established. Do not redistribute research portraits or include them in demos.

## Candidate sources and integration decisions

| Component | Audited detail or starting point | Before use |
|---|---|---|
| [CMeIn Makeup 1.0.0](https://github.com/BarakBurger/cmein-makeup/tree/1f11ed56e7538f767323c515365b4f5a278328cf) | MIT declared in package metadata. [Engine](https://github.com/BarakBurger/cmein-makeup/blob/1f11ed56e7538f767323c515365b4f5a278328cf/src/engine.ts) exposes detectFace, renderLook and grouped controls. LOOK_PRESETS exported from index | Preserve notices, review dependencies and rebuild from pinned source. Screen presets individually |
| [MediaPipe Face Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker/web_js) | Experiment pins `@mediapipe/tasks-vision@0.10.14` and model `face_landmarker/float16/1`; the local model SHA-256 is recorded in the 2026-12-26 licensing audit below. MediaPipe maintainer statement supports commercial use and redistribution of published libraries, `.task` bundles and model weights. | Keep the exact package/model pins and hashes. Preserve applicable license and attribution material. The 0.10.14 WASM third-party notice/source breakdown remains unresolved; do not treat the package-level Apache-2.0 declaration as a complete third-party compliance record. Keep unlicensed demo JPGs out of release artifacts. Bundle matching JS, WASM and task locally. |
| [OpenCV colour correction](https://docs.opencv.org/4.x/d1/dc1/tutorial_ccm_color_correction_model.html) | Optional chart experiment. Target-specific reference data required | Pin actual build, check modules and target data rights. No dependency on custom WASM builds |
| [Colour Science](https://colour.readthedocs.io/en/latest/generated/colour.difference.delta_E_CIE2000.html) | Offline numerical reference for colour difference | Check browser implementation against fixtures. Record conversion, illuminant and version |
| [Shopify taxonomy](https://github.com/Shopify/product-taxonomy) | Candidate vocabulary import only | Pin release and preserve applicable notices if imported. Begin with a small local subset |
| [ZXing browser](https://github.com/zxing-js/browser), [Open Beauty Facts](https://github.com/openfoodfacts/openbeautyfacts) | Optional barcode and lookup layer | Check data terms and Iranian coverage separately. No dependency on successful lookup |
| [MediaPipe Image Segmenter](https://ai.google.dev/edge/mediapipe/solutions/vision/image_segmenter) | Optional hair, clothing and region masks | Defer until a tested workflow needs it |

The initial renderer subset is lip colour and strength, eye shadow and blush. Disable lip plumping, skin smoothing, tan, automatic blemish removal and unrelated effects. Verify whether grouped controls can isolate each approved effect. Omit unsupported controls. Keep the original one tap away. Exclude upstream external AI links.

For every shipped artifact record exact version or Git SHA, source URL, file name, SHA-256, license evidence, copyright and notices, redistribution and commercial status, runtime location, test device, reviewer and review date. Unresolved redistribution or commercial terms block salon deployment of that artifact, including free trials. Never assume a code license covers weights, photos, icons or third-party data. A floating URL cannot be a release pin.

## Research anchors

- [Smartphone capture geometry and colour](https://pubmed.ncbi.nlm.nih.gov/36772956/) motivates repeatable angle and distance.
- [Liquid foundation discoloration](https://pubmed.ncbi.nlm.nih.gov/?term=Discoloration+of+liquid+foundation+across+the+shade+color+diversity) motivates time-stamped trials.
- [Portable hydration device comparison](https://pubmed.ncbi.nlm.nih.gov/31957168/) concerns a particular instrument. No generic pen is approved.
- [Perfect Corp](https://www.perfectcorp.com/business) and [ModiFace](https://modiface.com/) are commercial comparators. Artist workflow references include Lookchart and Artist Archive. These products do not establish local demand.

Do not upload client images to commercial APIs. Any future connector needs a separate owner decision, cost ceiling, data-flow review, appropriate permission and an offline fallback.

## Phase 01 — Privacy / No Image Transmission Audit

**Date:** 2026-12-26  
**Device:** Samsung Galaxy S24 FE (SM-S721B)  
**Browser:** Chrome 159.0.8154.112 on Android  
**Test environment:** `C:\\kilo-test-cmein-pwa-experiment`, served at `http://localhost:8081/test.html`  
**Scope:** `test.html`, `engine-local.js`, `service-worker.js`, `manifest.json`, and the live browser Network activity during image selection and execution of Lip Colour, Eye Shadow and Blush.

### Static source inspection — PASS

The inspected files use a local file input and `URL.createObjectURL(file)` for the selected image, then process/render locally through canvas and the locally bundled MediaPipe runtime. The review found no image-upload path through XMLHttpRequest, `sendBeacon`, WebSocket, EventSource, external form actions, analytics, telemetry, tracking, remote logging or remote image-processing APIs. The Service Worker fetch handling inspected was same-origin; no external runtime URL was identified in these files.

### Live network observation — PASS

Chrome Remote Debugging Network activity was observed while a test image was selected and all three looks were run. The image appeared as a local `blob:http://localhost:8081/...` URL; this is a browser-local object URL, not an external upload destination. The observed MediaPipe JavaScript, WASM and `face_landmarker.task` resources were served locally, through the Service Worker or cache. Filtering out `localhost` showed no external requests during the observed test.

The failed `favicon.ico` and `manifest.json` requests reported `net::ERR_CONNECTION_REFUSED` against the local test server and were initiated by the local Service Worker. They were local resource failures, not evidence of image transmission.

### Result and limits

**Overall result: PASS for the inspected files and the observed test session.** No client-image upload or external image-data transmission path was found in the source review or observed Network activity.

This is a bounded result for the named files/build, Samsung Galaxy S24 FE, Chrome version and 2026-12-26 session. It is not a universal guarantee for future builds, other devices/browsers or uninspected execution paths. Repeat this audit when image-processing, networking, runtime dependencies or Service Worker behavior changes. This privacy audit is not a substitute for the remaining capture, artist-review, colour, licensing or salon-pilot validation.


## Phase 01 — Licensing and commercial-distribution audit

**Review date:** 2026-12-26  
**Scope:** Read-only inspection of `kilo-test-cmein.rar` and the extracted experiment package; no source, runtime or dependency changes were made.

### Findings

- **CMeIn engine — CLEAR:** The inspected engine source and generated JavaScript are covered by the repository's MIT license. Preserve the copyright notice and full license text in redistributed copies.
- **MediaPipe Face Landmarker model — CLEAR for commercial-use/redistribution basis:** The inspected artifact is `face_landmarker/float16/1/face_landmarker.task`, size 3,758,596 bytes, SHA-256 `64184E229B263107BC2B804C6625DB1341FF2BB731874B0BCC2FE6544E0BC9FF`. A MediaPipe maintainer stated that published MediaPipe libraries, `.task` bundles and model weights may be used and redistributed commercially ([MediaPipe issue #6431, maintainer comment](https://github.com/google-ai-edge/mediapipe/issues/6431#issuecomment-7611893160)). Retain this evidence and applicable license/attribution material. This is a project compliance assessment, not a legal opinion.
- **`@mediapipe/tasks-vision@0.10.14` JS/WASM/declarations — CONDITIONAL:** The package metadata declares Apache-2.0. Include the Apache-2.0 license text and preserve applicable notices. The package's local installation did not contain LICENSE/NOTICE files. Their absence alone does not prove a license violation, but the third-party obligations of the exact bundled WASM release are not fully documented.
- **Third-party WASM obligations — UNRESOLVED:** MediaPipe issue [#6431](https://github.com/google-ai-edge/mediapipe/issues/6431) specifically concerns the 0.10.14 Web WASM binaries, including the Eigen-related source/notice question. The maintainer's response says MediaPipe cannot retroactively provide a complete third-party notice/source breakdown for older published artifacts and that distributors must manage applicable obligations themselves. The issue was later closed as stale; closure is not evidence that the technical/licensing question was resolved.
- **Demo look images — EXCLUDE FROM DISTRIBUTION:** The archive contains 17 JPG files under `repo/.github/assets/looks/`; their provenance and reuse rights were not established. Keep them out of product, PWA and demo release bundles unless rights are separately verified.

### Gate decision

**Licensing gate: PENDING.** The model's commercial-use basis is supported by a MediaPipe maintainer statement, so model-weight rights are no longer the primary unknown. The remaining release blocker is the unresolved third-party license/notice/source compliance for the exact `@mediapipe/tasks-vision@0.10.14` WASM artifacts. The JPG demo assets are handled by excluding them from distribution.

No dependency upgrade, code change, asset replacement, runtime test or repeated privacy/offline test was performed as part of this audit. Revisit this gate only if the exact dependency artifacts change or new authoritative third-party compliance evidence becomes available.


## Phase 01 — MediaPipe WASM follow-up and interim decision

**Review date:** 2026-12-26  
**Scope:** Read-only comparison of the pinned `@mediapipe/tasks-vision@0.10.14` package with selected later releases; no package installation, download, migration, runtime test or project-file modification was performed during the comparison.

### Comparison outcome

- The reviewed later package versions continue to declare Apache-2.0 and did not provide a verified improvement in the third-party notice/source evidence for the bundled WASM artifacts.
- Version `0.10.36` did not establish a licensing advantage over the pinned `0.10.14`.
- Version `1.5.0` changes the default WASM loading behavior when no base path is supplied, using versioned resources from Google's hosted MediaPipe path. An offline deployment would therefore need an explicit local WASM base path and a separate compatibility review.
- Version `1.5.1-rc` is a pre-release candidate and is not an appropriate reason to migrate a currently working experiment.
- The upstream response in MediaPipe issue [#6431](https://github.com/google-ai-edge/mediapipe/issues/6431) does not provide a retrospective third-party notice/source breakdown for the older published 0.10.14 artifacts. The exact third-party obligations of the pinned WASM binaries therefore remain unresolved.

### Interim engineering and distribution decision

**Decision: KEEP the existing `0.10.14` experiment unchanged; DO NOT migrate solely to address this licensing question.**

The current version remains suitable for continued controlled internal development and evaluation, subject to the project's other gates. This decision is not commercial-distribution clearance. Do not package, distribute or deploy the exact 0.10.14 WASM artifacts in a salon release or commercial trial until their applicable third-party license, notice and source obligations are independently resolved, or the artifacts are replaced by a specifically reviewed alternative.

Preserve the previously observed visual and offline behavior as evidence; do not repeat those tests merely because this licensing follow-up was performed. Any future replacement must be reviewed for licensing and then checked for local/offline loading and compatibility with the three approved looks before adoption.

**Licensing gate remains PENDING.** The MediaPipe model's commercial-use basis remains CLEAR* as recorded above; this follow-up does not change that assessment. The unresolved item is the third-party compliance record for the exact WASM artifacts, not a finding that the whole MediaPipe package or model is prohibited.

No source code, dependency pin, runtime asset, experiment file, architecture, or `main` branch was changed. No commit was made to `main`.
