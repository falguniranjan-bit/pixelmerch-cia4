# Revised dataset register

Archived register for the 6 December iteration. The current GA4 and Instagram snapshot paths and publication steps are in [the actual analytics guide](ACTUAL_ANALYTICS_SUBMISSION.md).

| Artifact | Evidence class | Grain and coverage | Validation and release |
|---|---|---|---|
| public/data/historical-reference.json → Historical GA4 Reference | Historical actual, as supplied | Original CIA 1 summary, stage, device, channel and product values for 24 Sep–21 Oct 2026 | Cross-checked supplied reference and known values. Independent raw export unavailable. |
| Same JSON → Historical Synthetic Reference | Historical synthetic | CIA 2 supplied sales, campaign and social aggregates for the same reporting period | Preserved. Original transaction and post extracts unavailable. |
| public/data/reconstructed-sales.csv and reconstructed-social.csv | Reconstructed synthetic | 2,881 lines and 2,880 posts | Seed 426 and distinct file labels. Details in DATA_AUDIT.md. |
| src/bi/impact.js and comparison CSV | Synthetic projected | Three alternative 28-day scenarios and editable assumptions | Deterministic arithmetic tested. Generated table exports include original units and delta columns. |
| public/data/scenarios.csv | Synthetic projected | Existing 36 rows for three longer-term scenarios | Independent from main 28-day comparison. |
| public/data/instagram-aggregate.json | Actual Instagram aggregate | One row per content type and window after approval | Zero published rows. The strict schema rejects extra fields; a download strips source identifiers. |
| Browser local report imports | Optional actual PixelMerch or Instagram evidence | Owner-selected reporting periods | Private to browser. Import files and test fixtures are excluded from publication. |

See DATA_DICTIONARY.md for column definitions and DATA_AUDIT.md for shipped file profiles. Preserve unavailable values and report CIA 1 device-count discrepancy of 250.

## Evidence still needed

- **CIA 1 original GA4 exports** for 24 September–21 October 2026. Request the configured funnel exploration and its device breakdown, acquisition by channel with sessions and engagement, revenue reports at their original scopes, and product/item exports. Include filters, time zone, audience and funnel definitions. These would allow independent reproduction of the reported results and investigation of the device discrepancy.
- **CIA 2 original synthetic inputs.** Request the sales/order-line CSV and social or campaign/post CSV used for the assignment, plus the data dictionary and aggregation rules. These would allow independent reconciliation of the supplied totals without substituting the newer seed-426 reconstruction.
- **Optional CIA 4 observations.** Once available, request genuine GA4 exports for the PixelMerch property and authorized Instagram account, post or reel insights with reporting dates. These are separate from historical validation and the scenario comparison. Publish only owner-approved sanitized Instagram aggregates.
