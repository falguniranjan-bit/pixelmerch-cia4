# Verification report

## Revised public GitHub Pages verification · 6 December 2026

The [GitHub Pages run](https://github.com/falguniranjan-bit/pixelmerch-cia4/actions/runs/47660216567) published commit `900cb71c66643dcbee661452f9fe1b6f04c6b110`. The workflow passed locked dependency installation, unit tests and the production build.

- The final run passed 14 Chromium acceptance tests against the public project path. These covered the storefront checkout, images and navigation, educational notice, persisted analytics decline, executive summary, historical comparison, KPI linkage, scenario carry-over and sanitized Instagram export. The initial targeted test matched both a KPI label and its explanatory text. Narrowing the selector fixed the test without an application change.
- The live chart and calculator check at 1440 and 390 CSS pixels validated the 2.09% historical and 4.38% base-case values and the 2.28 percentage-point gap. A separate edited scenario produced 100 expected completions, USD 4,000 projected sales and USD 2,400 gross profit on both widths.
- The independent dashboard sweep passed 108 route and viewport combinations, selected controls and browser-local import persistence. The Instagram export check used an isolated fixture. The published aggregate file was empty.
- All 30 served public assets matched the deployment's Git blobs byte for byte. Seven private-file path probes returned HTTP 404 and four served code/style assets passed the credential-pattern scan. The clean browser session made no GA4 requests. Receipt in a real GA4 property was outside this verification.

## Revised CIA 4 analytics verification · 6 December 2026

- `npm test` passed 21 tests. The new tests cover equality with the supplied CIA 1/CIA 2 reference, chained scenario arithmetic, count/rate deltas, zero and unavailable baselines, and Instagram sanitization.
- `npx tsc -p tsconfig.json` and `npm run build` passed.
- `npm run test:e2e` passed 14 Chromium tests, including the existing storefront and Pages-subpath regressions, revised scenario calculations, dashboard navigation and the isolated Instagram import/export fixture.
- `node tests/bi-browser.mjs` checked 108 combinations of dashboard route and viewport, as well as filters, pricing, projection horizon and local import persistence.
- `node scripts/profile-data.mjs` verified field-level reproduction of the two detailed CSVs and validated the empty public Instagram aggregate file.

Original raw GA4 and CIA 2 exports were unavailable. Reconciliation uses the supplied project reference and documented counts. The browser Instagram fixture is test data and remains outside the public dataset.

## Public GitHub Pages verification

On 2 December 2026, the deployed revision `082537c86190b1de3bffb7f14ba1846779ee0180` passed 10 Chromium storefront and dashboard tests at the public Pages origin. A separate live BI run passed 78 route and viewport combinations, plus filters, pricing, projection horizon and browser-local CSV persistence. All 29 files under public/ matched the deployed Git blobs byte for byte. Seven probes for environment files, Git configuration, private exports, handover documents and the review archive returned HTTP 404. The committed-source and served-code scans found no matching credential patterns. The clean browser session made no GA4 requests. [Deployment run](https://github.com/falguniranjan-bit/pixelmerch-cia4/actions/runs/46932827649)

## Migration audit

| Command | Result |
|---|---|
| `npm.cmd ci --no-audit --no-fund` | Passed in a fresh local clone of the migration checkpoint. Installed 25 locked dependencies. |
| `npm.cmd test` | 17 passed, 0 failed in the fresh clone. |
| `npx.cmd --no-install tsc -p tsconfig.json` | Passed in the fresh clone. Covers TypeScript contracts, configs and browser specs. The initial PowerShell wildcard command failed to resolve the file list. The next attempt exposed missing Node declarations, now included in the lockfile. |
| `npm.cmd run build` | Passed in the fresh clone. Dashboard assets remain separately bundled. |
| `npm.cmd run test:e2e` | 12 passed, 0 failed. The production subpath test and 21 browser screenshots are included. |
| `node tests/bi-browser.mjs` | Passed with the local Vite URL and installed Chromium. Checked 78 route/width combinations and selected interactions. |
| `node scripts/profile-data.mjs` | Passed. Verified field-level regeneration of both detailed CSVs. |

The repository does not configure a linter. Live Pages and GA4 need separate verification. Browser tests used Chromium. The evidence suite uses a fresh test context and generated demonstration order only.

Executed on 2 December 2026 on Windows with Node 26.13.1, Vite 7.3.8 and Playwright Chromium.

| Check | Result | Coverage |
| --- | --- | --- |
| Production build | Passed | Static HTML, bundled application and separate BI JavaScript and stylesheet in dist |
| Node tests | 17 passed | Currency, search, filtering, cart and wishlist mutations, variant requirements, coupon eligibility, shipping threshold, bundle savings, duplicate completion, historical calculations, seeded records, separate campaign aggregation, pricing, break-even, projections, UTM generation, CSV validation and event item payload |
| Playwright acceptance suite | 11 passed | Homepage to demo confirmation, invalid code feedback, retained cart and wishlist, wishlist transfer with size selection, mobile navigation, bundle options, empty results, routes, image loading, browser console checks and funnel filtering |
| Static subpath | Passed within the Playwright suite | Loaded the built product page and image under /PixelMerch/, opened the dashboard and verified dashboard assets loaded on navigation |
| Detailed BI sweep | Passed | 78 route and width combinations, sales filter and reset, pricing comparison, projection horizon, mapped traffic CSV import, reload persistence and mobile BI navigation |

Tested viewport widths were 360, 390, 768, 1024, 1440 and 1920 CSS pixels. Desktop and mobile storefront screenshots and the desktop BI overview were visually inspected. The mobile hero was adjusted to keep the shopping controls above the product photograph. Wide BI tables scroll inside their panels. The route sweep detected no uncaught page errors.

## Reproduction

Run `npm test` for the unit tests. Install Chromium with `npx playwright install chromium` and run `npm run test:e2e`. The latter builds the production bundle and launches or reuses the local test server. To run the detailed dashboard sweep, start Vite and set `PIXELMERCH_TEST_URL` to its local URL, then run `node tests/bi-browser.mjs`. For an existing nonstandard browser installation, set `PLAYWRIGHT_BROWSERS_PATH` to its Playwright browser directory.

## Verification boundaries

Browser automation used Chromium emulated viewport sizes. Safari, Firefox, physical devices and assistive technology require separate review. The local Pages subpath test verifies build behaviour. The GitHub-hosted workflow, public URL and GA4 Realtime/DebugView require the owner's accounts. Temporary import fixtures used isolated browser contexts. Actual CIA 4 measurements remain empty in a fresh visitor session.
