# PixelMerch

PixelMerch is a static ecommerce demonstration for an MBA Business Analytics assignment at Christ University. A visitor can choose merchandise, compare kits and complete a local demonstration order. Merch Intelligence 2.0 connects the shopping experience to the CIA 1 funnel, CIA 2 campaign study and measurements collected during CIA 4.

## Run locally

Install Node.js 22.12 or later with npm. From the project directory run the following commands. In PowerShell, use `npm.cmd` if script execution policy blocks `npm.ps1`.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. The storefront opens at the root. Select **Merch Intelligence 2.0** in the footer or append `#/analytics` to the base URL.

| Command | Purpose |
| --- | --- |
| `npm run build` | Produce the static site in `dist/` |
| `npm run preview` | Serve the existing production build locally |
| `npm test` | Run automated unit and business-logic tests |
| `npx playwright install chromium` | Install the browser used by Playwright |
| `npm run test:e2e` | Run browser acceptance tests |
| `node src/bi/generate.mjs` | Recreate the deterministic CSV datasets, templates and historical reference JSON |

## Architecture

React and Vite serve a hash-routed single-page application. The storefront uses shared catalogue and cart functions, Lucide icons, project-local WebP product art and responsive CSS. The dashboard loads on demand, renders charts in the browser and uses Papa Parse to import CSV reports. The primary application source uses JavaScript and JSX. Vite configuration uses TypeScript. Node's test runner and Playwright cover business logic and customer journeys.

Product prices, variant choices and bundle contents live in `src/catalog.js`. Cart pricing and checkout rules live in `src/commerce.js`. Analytics consent and the GA4 adapter live in `src/tracking.js`. The dashboard model and reproducible generator live in `src/bi/`. Public datasets and blank report templates ship in `public/data/` and `public/templates/`.

## Configuration and handover

- For the revised CIA 4 research design, see the [historical-to-projected methodology](docs/REVISED_ANALYTICS_METHODOLOGY.md), [dataset register](docs/REVISED_DATASET_REGISTER.md), and [academic compliance matrix](docs/REVISED_ACADEMIC_COMPLIANCE.md).

- Start with the [independent review handover](CHATGPT_HANDOVER.md), [release status](PROJECT_STATUS.md), and [Codex Cloud setup](docs/CLOUD_SETUP.md).

An empty GA4 ID and Instagram URL support local demonstration. Configure real values when the account owner is ready. A checkout uses a demonstration delivery profile. Each browser stores its own cart, wishlist, demo orders, preferences and imported aggregate reports.

- Run the deployment and measurement setup using [Deployment guide](docs/DEPLOYMENT_GUIDE.md) and [GA4 setup](docs/GA4_SETUP.md).
- Interpret the dashboard using the [data dictionary](docs/DATA_DICTIONARY.md), [data methodology](docs/DATA_METHODOLOGY.md) and [projection methodology](docs/FORECAST_METHODOLOGY.md).
- Trace the assignment using [academic context](docs/ACADEMIC_CONTEXT.md), [feature-to-KPI mapping](docs/FEATURE_KPI_MAPPING.md), [pricing strategy](docs/PRICING_STRATEGY.md) and [marketing strategy](docs/MARKETING_STRATEGY.md).
- Review the [prompt log](docs/PROMPT_LOG.md), [image sources](docs/IMAGE_SOURCES.md), [QA report](docs/QA_REPORT.md) and [project status](docs/PROJECT_STATUS.md) before submission.
