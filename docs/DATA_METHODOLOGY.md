# Data methodology and reconciliation

## Historical evidence

The 24 September–21 October 2026 reference tables reproduce the supplied CIA summaries. The student supplied aggregate figures, with no account access, transaction export or original post-level data. The machine-readable original values are in [historical-reference.json](../public/data/historical-reference.json).

CIA 1 reported 131,106 sessions, 57,382 engaged sessions, 43.77% engagement, $364,401.86 total revenue, 165,411 key events and a 24.88% session key event rate. The configured funnel counts were 90,809 → 21,670 → 6,704 → 3,625 → 1,902. Completion was 2.09% of initial funnel users. Stage-to-stage losses were 76.14%, 69.06%, 45.93% and 47.53%. GA4 ecommerce item revenue was $335,592.57 across 24,463 items purchased. Keep total revenue and item revenue as separately defined measures.

Device initial users sum to 91,059, exceeding the funnel's 90,809 by 250. The available summary does not establish the reason. Purchases total 1,902 across devices. Direct and Organic Search have sufficient information for revenue per session. The supplied Unassigned revenue is unknown. Channel rows constitute a partial breakdown. The examples Eco Tee Black and Recycled Black Hoodie have item purchase-to-view ratios of 488/1,861 and 12/2,566 respectively.

CIA 2 reported 2,881 order lines, 2,880 posts, 720,443 clicks, 1,726 delivered orders and $101,137.43 delivered sales. Merch Catalog contributed $47,879.10, Fall Merch Drop $36,698.96 and Dashboard Launch $16,559.37. Instagram accounted for 226,716 clicks and 911 posts. The reported 11 October peak was 49,462 clicks and $7,822.64 delivered sales. Social clicks use the post's publication date. Their actual click time and customer identities are unknown.

## Reconstruction

Run `node src/bi/generate.mjs` from the repository root. The model uses a 32-bit linear congruential generator with default seed 426. Re-running the same generator version and seed produces the same records. The 28 dates span the historical period. Orders receive an ID, date, status, campaign and channel before generating one or two lines. Each line receives one to three units and a discount drawn from 0%, 10% and 15%. The synthetic order shipping assumption is $4.99 per order with a balancing cent allocated on two-line orders. Tax allocation is zero. Delivered merchandise sales exclude shipping.

Posts receive generated reach, impressions and interactions. Within each campaign a cumulative rounded weighted allocation distributes the supplied clicks across the supplied number of posts. This calibration fixes the campaign click and post totals. Product mix, status, dates, engagement, platform breakdown, sales and customer journeys remain synthetic.

| Measure | Historical Synthetic Reference | Reconstruction, seed 426 |
| --- | ---: | ---: |
| Order lines | 2,881 | 2,881 |
| Distinct delivered orders | 1,726 | 1,352 |
| Delivered merchandise sales | $101,137.43 | $89,227.78 |
| Social posts | 2,880 | 2,880 |
| Link clicks | 720,443 | 720,443 |
| Instagram posts | 911 | 1,165 |

The reconstruction yields 1,925 distinct orders across all statuses. Historical per-order attribution, platform attribution, daily peaks and delivery outcomes cannot be recovered from the totals. Selecting a category changes the merchandise lines available for analysis. Distinct order counts across product groups can overlap. Campaign comparisons aggregate delivered sales by campaign and independently aggregate posts/clicks by campaign before matching those totals once per campaign.

## Measurement and inference

Genuine performance begins with consented website analytics or platform-reported post insights. Export aggregate rows from the owner's account, preserve the source file, record the reporting window, account time zone and any exclusions, and import them through Actual CIA 4 Performance. Store the source file separately so the dashboard can be restored in another browser. Exclude personal data. A local completion is evidence of a demonstration interaction only.

The funnel targets, gross margin assumptions and projected traffic are hypothetical. A change in audience mix, consent rate or attribution can change measured outcomes without a design effect. Report denominators, sample sizes and measurement coverage alongside every comparison.
