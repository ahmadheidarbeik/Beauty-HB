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
| [MediaPipe Face Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker/web_js) | Upstream engine references @mediapipe/tasks-vision 0.10.14 from jsDelivr and [float16 latest](https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/latest/face_landmarker.task). Upstream sets numFaces to 4 | Resolve immutable model version, digest and separate distribution terms. Bundle matching JS, WASM and task locally. Reject no-face inputs and ambiguous multi-face inputs with similarly prominent faces; accept a clearly dominant primary face when secondary faces are materially smaller. Recommend a quieter capture setting and validate the threshold on target devices |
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
