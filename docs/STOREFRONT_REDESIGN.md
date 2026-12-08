# PixelMerch storefront redesign

## Evidence and interpretation

CIA 1 reports 90,809 configured funnel starters, 21,670 product viewers, 6,704 cart-stage users, 3,625 checkout starters and 1,902 final-stage users for 24 September–21 October 2026. Stage progression was 23.86%, 30.94%, 54.06% and 52.47% respectively. Overall completion was 2.09%. Reported engagement was 43.77%. Mobile completion was 142 / 56,419, approximately 0.25%. Desktop completion was 1,756 / 33,994, approximately 5.17%. Device starts and the overall funnel total have different supplied counts. CIA 2 synthetic sales and social references retain their original classification.

The reference review observed the Google Merch Shop homepage, catalogue and product page. The homepage already provides search, a seasonal feature and collection navigation. The tumbler page shows price, product detail, quantity and an add-to-cart action. Screens document the pages inspected during redesign. Historical performance does not establish what caused drop-off, and the interface captures do not measure KPI change.

| Design decision | KPI | Proposed target |
|---|---|---|
| Editorial shopping CTA and Campus, Work and Everyday entry points | Ordered product viewers / funnel starters | 40% |
| Benefits, variants, visible price, related kit and mobile sticky add-to-cart | Ordered cart users / product viewers | 40% |
| Quantity controls, coupon, shipping and savings beside checkout | Ordered checkout starters / cart users | 65% |
| Guest demo checkout with progress, delivery profile and order review | Ordered demo completions / checkout starters | 75% |
| Entire configured journey | Final-stage users / initial users | 7.8% implied by the four progression targets |
| Mobile navigation and actions | Final-stage users / initial users by device | Narrower gap, with no numeric target in the original strategy |

See the [KPI Design Rationale](https://falguniranjan-bit.github.io/pixelmerch-cia4/#/analytics/design-rationale), [CIA 1 methodology](DATA_METHODOLOGY.md), [original KPI targets](FEATURE_KPI_MAPPING.md) and [Google Merch Shop](https://shop.merch.google/).

## GA4 continuity

The storefront keeps G-1L9MGXRX2H, property 326562638 and stream 16490289573. Existing consent, session attribution, route sanitization, manual page views, ecommerce event contracts and the demo completion event remain in place. The redesign adds the reserved `redesign_qa` campaign label. Filter it out of campaign performance interpretation. A controlled session can verify collection without treating the QA journey as ordinary visitor or purchase activity. Automated browser regressions block analytics delivery. No GA4 configuration, historical data, published datasets or browser-local CSV imports were changed. Deployment uses the existing project path and hash routes.

Deployment date is the GitHub Pages deployment completion date linked to the release commit. Use that timestamp and the property's reporting time zone when defining pre- and post-redesign windows.

## Release verification

GitHub Pages deployed commit `81a6df105f21aedb8e0f7c6400a391dd8d1758ed` on 8 December 2026 at **17:29:31 IST** (11:59:31 UTC). [Deployment run](https://github.com/falguniranjan-bit/pixelmerch-cia4/actions/runs/48054988163)

The production store and analytics routes were verified at 390 and 1440 pixels. The production build, TypeScript check, 25 unit tests and 14 targeted browser tests passed. In the captured consented session tagged `redesign_qa`, the application queued five unique page views and one each of product view, add-to-cart, checkout initiation and demo completion. Google's collection endpoint accepted all four commerce events exactly once for `G-1L9MGXRX2H`. It accepted six page views, including one extra landing hit emitted by the Google tag. An intercepted retest reproduced that difference with no extra data sent. In the existing PixelMerch Storefront stream, inspect Enhanced Measurement → Page views and disable automatic browser-history measurement. If a landing hit remains, check for a connected tag or automatic page-view rule in the Google tag settings. Retest before interpreting unique route counts as actual collected page views. The first QA attempt was retried to capture telemetry. No `purchase` event was emitted in the verified retry. Realtime confirmation and automated report publication require authorized account access.
