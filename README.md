# Sujan S · Personnel briefing

Sujan S’s developer portfolio. Joint Intelligence Command is a fictional visual identity. The map marks Chennai at city level and the opening uses local graphics. There is no location request, live tracking, biometric analysis or government affiliation.

## Run locally

Use Node.js 22.14+ and npm. Install with `npm ci`, then start `npm run dev`. Run `npm run lint` and `npm run build` before release. Serve the compiled site with `npm run preview`. Vercel can use its Vite preset with the `dist` output directory and the root `api` folder.

## Private personnel configuration

- Locally, set `PERSONNEL_BIRTH_DATE` to the private calendar date in `YYYY-MM-DD` format in the ignored root `.env.local`. Restart Vite after changes. Never prefix this variable with `VITE_`, add it to public assets or commit its value.
- In Vercel, open the portfolio project's Settings → Environment Variables. Add the same server-only variable as Sensitive for the intended environments (Preview and/or Production). Deploy from the repository root once after configuration. Uploading only `dist` cannot run the function.
- `GET /api/identity` calculates completed age on the server and returns only public fields with caching disabled. Never pass dates in the URL. The operation and subject IDs share the same age-based code. Both are null when the private date is missing or invalid. The ID intentionally discloses current age; observing annual changes may reveal the birthday.
- The client refreshes at midnight in Asia/Kolkata and catches up when the tab resumes. An unavailable endpoint leaves the age unset and retries with backoff. No annual builds or edits are necessary. The revision and engineering phase follow the IST calendar; phase counts calendar years since 2023 inclusive, not employment tenure.
- The main page and the separate `telegram-received.html` entry each use one `PersonnelProvider`. Use `<SubjectId/>` for personnel labels and `useOperationLabel()` for the opening, browser title and footer. Keep the static HTML and social preview free of age-based IDs.

## Interface

- The introduction runs once per tab session. Skip it with Escape or the visible button. A direct section link bypasses it. Reduced motion skips autoplay and uses a static replay.
- The header Index (Ctrl/Command + K) searches sections, projects, résumé actions and social links. Use arrows to navigate, Enter to follow a result and Escape to close. The speaker toggles synthesized interface sounds. Audio starts off.
- Project links: `/#projects/qutemail`, `/#projects/target-recognition`, `/#projects/sentineliq` and `/#projects/cerberus`. The evidence viewer supports pinch or +/− to zoom, dragging to pan, 0 to reset, left/right to change images at fit size, and Escape to close. Each new image decodes before replacing the previous frame.
- The Qualification Record groups education, credentials and honors without changing their individual anchors. Only include issuer names, dates and certificate links when supported by source documents.
- The résumé opens in a native dialog with a WebP preview and separate open and download links. The public copy omits the private phone number and category-specific exam rank. Keep the PDF and preview in sync.
- The contact form uses the existing Web3Forms public access key and honeypot. Only a successful API response opens the confirmation page. On error, a mailto link carries the draft. Do not enter private API secrets into client code.

## Design and maintenance

The briefing follows a geographic zoom from orbit to Chennai, then a portrait reveal. The portrait and acquisition guides share a 1122 × 1402 coordinate system. The personnel file, city image and capability links appear beside the portrait on desktop and below it on mobile. The subject rail links to personnel records. Layout and motion are in `src/components/briefing.css`, with global fallbacks and reduced motion in `src/index.css`.

Edit project records in `src/projects.ts` and other portfolio data in `src/data.ts`. The Cerberus repository is not publicly accessible; its source action opens an email request. Keep each operation ID and its link stable. Each record has one summary and a three-stage workflow. The opening runs on a single 6.7-second clock in `Sequence.tsx`. `score.ts` synthesizes the optional audio. `atlas.ts` projects the city coordinate, labels and scale bar from the same camera used for the image crops. The final shot uses the homepage’s own portrait and geographic panel.

## Asset credits

- The original fixed-angle processor illustration in `public/processor-module.svg` shares a 640 × 390 coordinate system with six interactive ports in `TechnicalCore.tsx`. Selection lives in HTML controls; no WebGL context or 3D library is required.
- Barlow Condensed and IBM Plex Sans/Mono Latin WOFF2 subsets via Fontsource. OFL notices are included in `public`.
- [EOxCloudless](https://cloudless.eox.at/) by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The local atlas uses the 2016 `s2cloudless` WMS layer, cropped, color graded, overlaid with boundaries and encoded as WebP at two resolutions. The globe is an orthographic projection centered at 75° E / 16° N with added lighting and graticule. For flat images, use EPSG:4326 with the exact west/south/east/north extents in `atlas.ts` and keep the mobile crops identical.
- [Natural Earth](https://www.naturalearthdata.com/) public domain borders and state boundaries, including world-atlas country geometry. The local fallback orbital SVG uses world-atlas coastlines and graticules rendered with D3 Geo.
- [Chennai, India (PIA23300)](https://science.nasa.gov/photojournal/chennai-india/), NASA/METI/AIST/Japan Space Systems and U.S./Japan ASTER Science Team. The legacy `chennai.webp` is a monochrome derivative. The current map and cinematic use the same EOX city crop.
- Cinematic portrait and résumé supplied by Sujan S. The image and guides use the same aspect ratio. The original résumé remains separate from the curated project list.
- [QuteMail inbox crop](https://github.com/wolfieexd/QuteMail/blob/32d19c5/client/src/assets/image.png) and [SentinelIQ dashboard and scenario images](https://github.com/wolfieexd/SentinelIQ/tree/22b2fad/docs/assets) from the project repositories. The [computer vision preview](https://github.com/wolfieexd/AI-powered-target-recognition-system/blob/710c3fa/Picture1.jpg) is the original JPEG linked by the project README, saved unchanged as `public/target-recognition.jpg`. The [Cerberus](https://github.com/wolfieexd/Project-Cerberus) gallery includes offscreen captures of the native PySide6 vault and password dialog at revision `1978ac6`. The widgets were rendered in isolation with an empty file list and no live vault. The last figure is a source-derived diagram, not a screenshot. Repository access may be required. Credentials link to the résumé because certificate files were unavailable.
- Update the canonical origin, social metadata and sitemap if the production domain changes.

## Review checklist

Use Chrome at 360, 390, 430, 768, 1024, 1280, 1366, 1440, 1920 and 2560 px. Verify the first load, skip, replay, Escape, reduced motion, failed atlas requests, map controls, keyboard navigation, project deep links, browser history, résumé dialog and download. Intercept Web3Forms responses in tests to avoid sending real email. Run axe on desktop and mobile and Lighthouse against the local production preview. Lab scores vary by machine and do not measure real-user INP.

## Local validation

The redesigned briefing and records were captured at 1920 × 1080, 1440 × 900, 1366 × 768, 1024 × 768, 390 × 844 and 360 × 800. Playwright checked navigation, capability disclosures, project routes, résumé preview and download, intro controls, and simulated Web3Forms failure and success. Live delivery was not exercised. Axe reported no violations on the initial desktop and mobile views.
