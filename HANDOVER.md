# Developer handover

Read CHATGPT_HANDOVER.md for the business and academic evidence, and docs/MASTER_PROMPT.md for the complete original specification. The audit brief is in docs/AUDIT_BRIEF.md. The project is a static React/Vite storefront plus a lazy-loaded analytical application; executable components use JSX, shared contracts/configuration use TypeScript. Papa Parse handles CSV import. Charts are rendered locally with SVG and HTML. Node tests cover mathematical rules and Playwright drives the browser.

## Start in a clean checkout

Use Node 22.12+ and npm. Run `npm ci`, `npm test`, `npx tsc -p tsconfig.json`, `npm run build` and `npm run dev`. Open the printed URL. Add `#/analytics` for BI. To test release output use `npm run preview`. Install the browser with `npx playwright install chromium`, then `npm run test:e2e`. On Linux, missing browser libraries can be installed with `npx playwright install --with-deps chromium`.

Catalogue and bundle assumptions are in src/catalog.js. Integer-cent checkout rules live in src/commerce.js. For GA4 and campaign attribution inspect src/tracking.js. Data and math are in src/bi/model.js. Run `node src/bi/generate.mjs` when intentionally regenerating shipped datasets and `node scripts/profile-data.mjs` to verify reproduction. Test contexts are isolated from real imports. Screenshots live in review-evidence/screenshots.

The academic build, business models and local QA are complete. External repository authentication, Pages publication, real account configuration, genuine collection and final faculty materials follow the priorities in PROJECT_STATUS.md. Use docs/DEPLOYMENT_GUIDE.md for a manually approved release. Keep original aggregation scopes, dataset labels, the opt-in analytics gate and hash routing intact. See AGENTS.md for subsequent development sessions.
