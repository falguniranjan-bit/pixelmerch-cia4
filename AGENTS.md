# Working on PixelMerch

Read PROJECT_STATUS.md and CHATGPT_HANDOVER.md first. This is Christ University MBA Business Analytics CIA 4, due 8 December 2026. CIA 1 is the historical Google Merchandise Store funnel case; CIA 2 consists of previously reported synthetic sales/social aggregates. CIA 3 is outside scope. The business goal is to test discovery, mobile checkout, merchandising, campaign attribution and unit economics under an independent academic brand.

1. Inspect Git status, branch, HEAD and approved remote. On a clean branch use fast-forward-only synchronization. Preserve local work and pause on divergent changes.
2. Identify the approved task. Retain the working storefront and BI navigation. Keep React components readable, business calculations separate, USD cart values in integer cents, and the dashboard lazy-loaded. Hash routes and relative assets must survive project-path hosting.
3. Keep supplied GA4 observations, historical synthetic aggregates, reconstructed records, actual imported metrics and projections distinct. Preserve missing figures and reconciliations. Do not infer causation, invent customer reviews or claim real sales. Maintain the educational notices and consent gate.
4. Keep real exports, passwords, tokens, personal details and .env values outside version control. Commit the blank .env.example only. Keep checkout simulated. Upload social content, publish Pages or modify external settings only under the owner's applicable approval.
5. Run npm test, npx tsc -p tsconfig.json and npm run build. Use npm run test:e2e for affected shopping, import, pricing, routing or responsive behaviour. Regenerate and inspect synthetic files after changing the model.
6. Update CHANGELOG.md, PROJECT_STATUS.md, CHATGPT_HANDOVER.md and affected documentation with evidence, limitations, and tested commands. Commit approved changes; record HEAD through git rev-parse HEAD or the export manifest. Push only the approved branch to the verified remote, then compare the remote commit. End with results and remaining owner actions.

Use GitHub as the shared source of truth after verified upload. Pages publication is manually dispatched. Avoid publishing imported data. See docs/DEPLOYMENT_GUIDE.md and docs/CLOUD_SETUP.md.
