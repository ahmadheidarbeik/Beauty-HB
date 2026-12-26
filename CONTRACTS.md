# Consultation and technical contracts

[Master Plan](MASTER_PLAN.md) · v1.0

## Screens and state

The product is a Persian RTL web app for one salon on one controlled device. Start with still photos in Android Chrome. Use desktop Chromium for development. Treat iOS and other browsers as unverified until tested. Keep product codes, shade IDs and numbers readable left to right. Avoid colour-only status signals.

| Screen | Operator action | Required behavior |
|---|---|---|
| Setup | Enter display name, optional logo, techniques and approved looks | Edit or disable a look without re-entering inventory. No default claim of artist ability |
| New consultation | Explain purpose, obtain permission for processing and choose temporary or saved session | Temporary by default. Declining a photo leaves an artist-led style discussion available |
| Capture | Align one clearly dominant primary face, choose camera or local photo, retake as needed | Reject images with no face or with multiple similarly prominent/ambiguous faces. Accept one clear face, including a clearly dominant primary face with materially smaller background people. Recommend a quiet capture area without other people. Example Persian guidance: «چهره‌ی اصلی باید واضح و غالب باشد؛ بهتر است در محیطی خلوت و بدون افراد دیگر عکس بگیرید.» |
| Preferences | Select occasion, intensity, preferred and excluded colours, time, optional outfit colour | Keep unknown distinct from no preference. Avoid medical histories |
| Compare | View original and up to three eligible looks, edit lips, eyes or blush, undo/reset | Keep crop, scale and lighting constant. Mark every digital preview «پیش‌نمایش تقریبی» |
| Trial | Optionally compare real samples, record artist choice | A sample photo and a simulation carry distinct labels |
| Approve | Client selects appearance, artist verifies technique, product availability and exceptions | Any subsequent relevant change invalidates approval |
| Handoff | Inspect private recipe and separate client summary | Preview report before local export. No automatic sending |
| Recall and delete | Reopen an approved snapshot or erase a session | Preserve prior settings when current inventory changes. Recheck availability before reuse |

State order is draft, capture accepted or manual consultation, proposed, client selected, artist confirmed, finalized. Export is optional. Cancel clears temporary data at any step. Deletion removes the local record and derived assets. Editing a finalized record creates a new revision with an explicit link to its predecessor.

## Component boundaries

| Component | Input | Output and fallback |
|---|---|---|
| Capture | Local file or camera frame, device profile | Orientation-normalized sRGB working copy, size, quality flags. Preserve originals separately only with permission |
| Geometry | Working copy | Face count, relative face prominence, normalized landmarks, orientation and coordinate transform. Face count and relative prominence. Zero faces block rendering. One face proceeds. Multiple faces proceed only when one primary face is clearly dominant and all other faces are materially smaller; multiple similarly prominent or ambiguous faces block rendering. |
| Colour | Working copy, optional recognized chart, marked regions | Method, reference ID, quality state and relative colour readings. Invalid reference disables calibrated claims |
| Observations | Region and source | Optional qualitative note for forehead, nose, cheeks or chin. Missing stays unknown |
| Catalog | Artist profile and selected items | Eligible product and technique IDs, availability and optional substitutes |
| Selection | Preferences, catalog and approved recipes | Up to three variations, eligibility reasons and missing requirements |
| Renderer | Immutable working copy, landmarks, resolved look and renderer version | Same-size labeled preview. Always redraw from the original |
| Records | Selections, approvals and optional assets | Versioned snapshot, separate artist and client views, local deletion |

Use TypeScript, browser Canvas and locally packaged WebAssembly where supported. Serve the app shell through HTTPS, cache versioned static assets for offline use and store opted-in records in IndexedDB. No server inference, analytics, external fonts or dynamic model downloads in a session. Validate installation and asset integrity before relying on offline mode. If an update fails, retain the last complete bundle. Treat browser storage as device-local and potentially evictable. Warn before relying on it for event-day recall. Offer a separately authorized local export. Never cache client images in the service worker.

## Minimum records

| Entity | Required fields and rules |
|---|---|
| Salon | Local ID, display name, artist IDs, enabled techniques, approved recipe revisions |
| Product | Local ID, category, display label, availability, finish, shade family if applicable. Optional brand, shade code, barcode, swatch and source |
| Recipe | ID, revision, approving artist, occasion tags, intensity, steps in order, product requirements, technique, tool, placement, preview settings and unrendered details |
| Session | Random local ID, timestamps, consent choices, expiration if saved, preferences, quality flags, observations with source and optional asset references |
| Decision | Session revision, recipe snapshot, actual item IDs or explicitly unresolved families, substitutions, approval timestamps, renderer and model IDs |
| Trial | Optional marked sample locations, reference region, relative comparison, elapsed time, artist choice and reason |

Use a small bilingual vocabulary. Product families cover prep, foundation/concealer/corrector/powder, blush/contour/bronzer/highlighter, eye shadow/liner/mascara/lashes, brows, lip colour/liner/gloss and setting products. Tools are separate. Store formula, finish, coverage, shade family and buildability independently. A shade code is local to its brand and line. A palette may use a row and pan number. Barcode lookup is optional. Digital opacity never specifies grams, layers or brush pressure.

## Recommendation rules

Start with three reviewed combinations for feasibility. Aim for six templates at pilot only if the artist can execute them. Each artist enables their own subset. Filter by active artist, enabled technique, available item or approved substitute, time constraints and explicit exclusions. Unknown availability requires verification before confirmation. Preferences cannot override exclusions.

Sort remaining candidates by exact occasion match, distance from requested intensity, preferred colour match, then stable recipe ID. Compare distinct combinations. If only one qualifies, show one. If none qualify, explain the conflicting requirements and allow a deliberate edit. Never silently relax them. Mixing elements creates a draft and reruns the same checks. Keep preference-based ranking explainable.

Example: a client wants a soft evening look without red lips. The artist enables rose and peach looks and disables false lashes. A red look and any recipe requiring false lashes are excluded. If the peach product is depleted, display rose alone. Record the approved lip item, eye palette pan, brush and placement in the artist view. The client sees the chosen variation and agreed adjustments.

## Capture and colour protocol

Use the same phone, lens, marked distance, camera height, diffuse fixed light and neutral surroundings. Avoid mixed light, flash, beauty filters and digital zoom. Lock exposure and white balance where available. Record when a device cannot lock them. Place the reference near the jaw in the same illumination without shadow or glare. Compare unedited images. Reject clipped sample areas and obstructed regions. A failed chart may still permit a clearly labeled uncalibrated preview.

A neutral target supports white balance. A documented multi-patch target can support a fitted colour correction. Keep target model and reference values together. Evaluate on independent patches or a separate target. Never report training residuals as validation. Test OpenCV MCC/CCM offline first. Browser availability of these modules is unverified. If integration requires custom vision work, keep neutral capture and manual region selection.

For jawline trials the artist selects up to three products. Photograph labeled swatches and adjacent untreated skin together. Mark interior sample areas and comparable local skin by touch. Use median Lab values under the same documented colour conversion and CIEDE2000. Rank visible differences only. Differences within repeated-capture uncertainty are ties. Suppress ranking for inconsistent lighting, invalid areas or missing references. Repeat after a recorded interval if useful. Artist and client decide the actual shade. Never infer wear time or translate a card swatch into an exact on-skin result.

## Privacy and handoff

Require separate choices for local saving and identifiable export. Default report omits photos, private notes and contact details. Include salon name, chosen look, agreed colours, trial status and limitations. Generate a local print/PDF view with embedded Persian-capable fonts. Preview and confirm any inclusion of photos. Exported copies are outside app deletion control.

Use a locked, salon-controlled device. Avoid shared-device persistence until access controls are verified. No identity matching, face embeddings, cross-client search by face or storage of raw landmarks after processing. Clear object URLs, canvases and temporary assets on exit. Expire saved records on the chosen date at next app open and before display. If storage is unavailable or full, keep the temporary session and clearly indicate unsaved status. Keep consented test material outside Git.
