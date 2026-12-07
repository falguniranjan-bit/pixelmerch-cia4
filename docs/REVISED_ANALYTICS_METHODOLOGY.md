# CIA 4 revised analytics methodology

Archived academic evidence from the 6 December iteration. Use the [current actual analytics methodology](ACTUAL_ANALYTICS_SUBMISSION.md) for the final submission.

## Research question and evidence

What could happen if the interventions implemented in PixelMerch changed selected funnel and acquisition rates? The historical baseline is the Google Merchandise Store GA4 evidence reported in CIA 1 for 24 September–21 October 2026. The original supplied values remain in historical-reference.json, with their reporting scopes. Automated tests reconcile the model against that file and known stage counts. The independent original GA4 report and raw CIA 2 exports were unavailable in the project, so verification against those exports remains pending. CIA 2 was itself a synthetic sales/social study. Its supplied aggregates and the seeded detail reconstructions remain separate from CIA 1 and from the new model.

Google Merchandise Store and PixelMerch are different stores. Their visitors, date context, and purchase versus simulated checkout events differ. A historical rate and a simulated target describe a gap under assumptions. This design cannot estimate an observed improvement, treatment effect or statistically validated forecast. PixelMerch GA4 consent and imports remain available for future observations and are optional for this comparison.

## Reproducible 28-day model

| Input | Pessimistic | Base | Optimistic |
|---|---:|---:|---:|
| Starting configured funnel users | 90,809 | 90,809 | 90,809 |
| Starting acquisition sessions | 131,106 | 131,106 | 131,106 |
| One-time traffic change | −5% | +5% | +10% |
| Product discovery | 25% | 35% | 40% |
| View to cart | 25% | 35% | 40% |
| Cart to checkout | 45% | 55% | 65% |
| Checkout to demo completion | 50% | 65% | 75% |
| Engaged session rate | 40% | 50% | 58% |
| Organic search / social / unassigned share | 24% / 0.5% / 6% | 27% / 1% / 4% | 30% / 2% / 3% |
| Average basket (USD) | 25 | 35 | 45 |
| Gross margin | 40% | 50% | 55% |

The starting volumes are historical anchors. Every rate, price, and traffic change in the table is an assumption. The one-time traffic multiplier applies separately to funnel starts and acquisition sessions. Multiply each projected stage by its conditional rate to obtain the next stage. Projected demo completions are expected counts and can be fractional. Multiply by average basket to obtain hypothetical merchandise sales. Gross profit equals projected sales times margin. Cost of goods is the remainder. Sales exclude marketing, operating costs, and tax. Sessions × engagement rate yields engaged sessions. Sessions × each channel share yields channel volume. Remaining share represents all other channels.

Historical configured completion is 1,902 ÷ 90,809, about 2.09%. Base scenario completion is 35% × 35% × 55% × 65%, about 4.38%, a modeled gap of 2.28 percentage points using unrounded rates. The same base scenario yields about 4,175.71 expected demo completions and $146,149.85 in projected merchandise sales. Absolute count/currency change is projected minus historical, retaining the sign. Percentage points use the difference between rates expressed as percentages. Relative change uses (projected − actual) ÷ actual. A zero baseline makes relative change unavailable. Undefined conditional rates, invalid channel mixes and incompatible historical financial metrics remain unavailable. Historic acquisition and item revenue retain their reported amounts in the historical module.

The simulator and comparison share scenario state while the dashboard is open. Reload restores defaults. Reproduce the defaults from src/bi/impact.js with projectImpact(scenarios[name]), or download the numerical comparison table as CSV. The original 3-, 6-, and 12-month Future Projections page remains an independent planning tool.

## Instagram publication workflow

Import an authorized Meta Insights CSV into Actual CIA 4 performance. In Actual Instagram insights, choose its report type and enter the source dates. Review the export before committing the aggregate JSON to public/data/instagram-aggregate.json in an approved release. The file allows only report type, inclusive dates, export row count, reach, and interactions. Account reports require one period total. Post and reel reports require unique content rows before aggregating. Record the reporting period and source separately. Keep IDs, handles, URLs, raw reports, and all other fields out of the public file. Review small or sensitive populations before release. The dashboard never combines account reach with post or reel sums. Report repeated audiences and overlapping periods explicitly. The public file is empty pending genuine data and approval.
