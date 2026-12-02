# Data dictionary

## Dataset inventory

| Classification | Artifact or location | Grain and interpretation |
| --- | --- | --- |
| Historical GA4 Reference | `public/data/historical-reference.json`, GA4 section | Supplied summary, configured funnel stage, device, channel or example item |
| Historical Synthetic Reference | Same JSON, historical synthetic section | CIA 2 summary, campaign, selected platform, category and peak-day figures |
| Reconstructed Synthetic Data | `public/data/reconstructed-sales.csv` | One generated order line |
| Reconstructed Synthetic Data | `public/data/reconstructed-social.csv` | One generated post |
| Actual CIA 4 Data | Browser-local CSV imports | One measured aggregate at the selected report grain |
| Projected Data | `public/data/scenarios.csv` and simulator exports | One hypothetical scenario-month or pricing simulation |

Product identifiers, options and synthetic cost assumptions are defined in `src/catalog.js`. Store prices and costs use integer **USD cents**. The BI CSV exports use **USD dollars**. Local demonstration receipts describe simulated baskets, shipping and final order values.

## Reconstructed sales

| Fields | Definition |
| --- | --- |
| classification | Literal provenance label |
| orderId, lineId | Order grouping identifier and unique line identifier |
| date | UTC calendar date in YYYY-MM-DD format |
| product, category | Fictional product and analytic grouping |
| quantity, price | Units and unit list price in USD |
| discount | Total line discount in USD |
| net | Unit price × quantity less line discount, rounded to cents |
| shipping, tax | Separate allocations by line, excluded from net merchandise sales |
| status | Delivered, Pending or Cancelled, shared by lines of one order |
| campaign, channel | Generated campaign and acquisition labels assigned at order grain |

## Reconstructed social

| Fields | Definition |
| --- | --- |
| classification, postId, date | Provenance, unique post key and posting date |
| campaign, platform, content | Assigned campaign, network and content format |
| reach, impressions | Generated post audience and display counts |
| likes, comments, shares, saves | Generated interaction counts by type |
| engagement | Sum of the four interaction counts |
| clicks | Allocated campaign link clicks attached to the post date |

## Actual report templates

Headers below describe the supplied templates. Map the corresponding source columns before committing. Use non-negative whole counts. Remove subtotal/footer rows, advertiser details and personal identifiers. Keep the reporting period and extraction settings with the original export.

| Template | Required columns | Grain |
| --- | --- | --- |
| traffic.csv | channel, sessions, engaged_sessions | Channel for a defined reporting period. Optional campaign, total_users and returning_users |
| events.csv | event_name, event_count | GA4 event name for a period |
| device.csv | device, initial_users, completions | Device category in a consistently defined funnel |
| funnel.csv | stage, users | Users at each configured step in sequence |
| post.csv / reel.csv | post_id or reel_id, reach, engagement | Aggregate insights per piece of content. Optional campaign |
| account.csv | period, reach, engagement | Instagram account-level reporting period |
| campaign.csv | campaign, sessions, link_clicks | Campaign-level counts from documented sources |
| market.csv | Topic, Value, Unit, Geography, Source, Published, Collected, URL | One sourced external market indicator |

Deduplicated visitors require a period total. User counts by channel and reach by post can include the same person more than once. Event counts measure actions, so a single shopper may contribute several events. Enter a measured zero only if the source report supports it. An import replaces that report type in the current browser.

## Metric formulas

| Metric | Definition |
| --- | --- |
| Stage progression | Current-stage users / prior-stage users |
| Stage drop-off | 1 − progression |
| Configured funnel completion | Final-stage users / initial-stage users |
| Engagement rate, GA4 | Engaged sessions / sessions |
| Item purchase-to-view | Items purchased / items viewed |
| Delivered sales and AOV | Sum of net line sales on delivered orders. Divide by distinct delivered order IDs for AOV |
| Social engagement rate, reconstructed | Total post interactions / sum of post reach, expressed as a percentage |
| Clicks per post | Link clicks / post count |
| Revenue per session | Revenue / sessions within the same source, channel, currency and period |
| Gross margin | (Effective revenue − cost of goods sold) / effective revenue |
| Contribution margin | Contribution profit / effective revenue |
| Campaign share | Campaign metric / the corresponding total under the same filters |

The scenario CSV includes the scenario name, editable inputs, one-based month, sessions, expected orders, revenue, gross profit, operating result and cumulative revenue. See the [scenario definitions](FORECAST_METHODOLOGY.md).
See [distributed file profiles](DATA_AUDIT.md) for row and duplicate counts, field types, nulls, periods and reproducibility checks.
