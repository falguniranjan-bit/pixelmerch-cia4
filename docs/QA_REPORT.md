# Verification report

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
