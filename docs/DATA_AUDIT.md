# Audit of distributed data

Counts exclude CSV headers. Missing counts refer to blank cells. Duplicate counts compare entire rows. Data classifications and column meanings are detailed in DATA_DICTIONARY.md.

## public/data/historical-reference.json

Two nested supplied reference objects cover 24 September to 21 October 2026. They have different grains and cannot be counted as transaction rows.

**Historical GA4 Reference**

- period — 2 entries, ordered field values; unique entries
- sessions — number
- engaged — number
- engagement — number
- revenue — number
- keyRate — number
- keyEvents — number
- funnel — 5 entries, nested aggregate rows; unique entries
- devices — 3 entries, nested aggregate rows; unique entries
- channels — 4 entries, nested aggregate rows; unique entries
- items — 4 entries, ordered field values; unique entries
- examples — 2 entries, nested aggregate rows; unique entries
**Historical Synthetic Reference**

- lines — number
- posts — number
- clicks — number
- orders — number
- sales — number
- campaigns — 3 entries, nested aggregate rows; unique entries
- platforms — 3 entries, nested aggregate rows; unique entries
- categories — 3 entries, nested aggregate rows; unique entries
- peak — 3 entries, ordered field values; unique entries
- instagramPosts — number
- fallOrders — number

Null values preserve unavailable channel revenue or engagement. The reported device and overall starting populations differ by 250.

## public/data/instagram-aggregate.json

Actual Instagram aggregate reports. Rows **0**. Validated fields: type, from, to, records, reach, interactions. Duplicate type/date windows are rejected. An empty file indicates no approved publication.

## public/data/reconstructed-sales.csv

Rows **2881**. Blank cells **0**. Duplicate rows **0**.

classification (text), orderId (text), date (date), status (text), campaign (text), channel (text), lineId (text), product (text), category (text), quantity (number), price (number), discount (number), shipping (number), tax (number), net (number).

Reconstructed with seed 426. Dates 2026-09-24 through 2026-10-21. Unique lineId values verified. Every generated field matched the distributed CSV. Use for interactive breakdowns. Historical attribution is unavailable.

## public/data/reconstructed-social.csv

Rows **2880**. Blank cells **0**. Duplicate rows **0**.

classification (text), postId (text), date (date), campaign (text), platform (text), content (text), reach (number), impressions (number), likes (number), comments (number), shares (number), saves (number), engagement (number), clicks (number).

Reconstructed with seed 426. Dates 2026-09-24 through 2026-10-21. Unique postId values verified. Every generated field matched the distributed CSV. Use for interactive breakdowns. Historical attribution is unavailable.

## public/data/scenarios.csv

Rows **36**. Blank cells **0**. Duplicate rows **0**.

classification (text), scenario (text), sessions (number), growth (number), discovery (number), cart (number), checkout (number), finish (number), aov (number), margin (number), marketing (number), fixed (number), month (number), orders (number), revenue (number), gross (number), result (number), cumulative (number).

Projected data. Three hypothetical scenarios each cover month 1 through 12. Sessions denote each month’s traffic. See FORECAST_METHODOLOGY.md for starting assumptions.

## public/templates/account.csv

Rows **0**. Blank cells **0**. Duplicate rows **0**.

period (text), reach (number), engagement (number).

Header-only input schema. The reporting period, measured values and uniqueness of imported dimension keys depend on the owner’s export. The market template accepts external research. Other templates accept actual aggregate reports.

## public/templates/campaign.csv

Rows **0**. Blank cells **0**. Duplicate rows **0**.

campaign (text), sessions (number), link_clicks (number).

Header-only input schema. The reporting period, measured values and uniqueness of imported dimension keys depend on the owner’s export. The market template accepts external research. Other templates accept actual aggregate reports.

## public/templates/device.csv

Rows **0**. Blank cells **0**. Duplicate rows **0**.

device (text), initial_users (number), completions (number).

Header-only input schema. The reporting period, measured values and uniqueness of imported dimension keys depend on the owner’s export. The market template accepts external research. Other templates accept actual aggregate reports.

## public/templates/events.csv

Rows **0**. Blank cells **0**. Duplicate rows **0**.

event_name (text), event_count (number).

Header-only input schema. The reporting period, measured values and uniqueness of imported dimension keys depend on the owner’s export. The market template accepts external research. Other templates accept actual aggregate reports.

## public/templates/funnel.csv

Rows **0**. Blank cells **0**. Duplicate rows **0**.

stage (text), users (number).

Header-only input schema. The reporting period, measured values and uniqueness of imported dimension keys depend on the owner’s export. The market template accepts external research. Other templates accept actual aggregate reports.

## public/templates/market.csv

Rows **0**. Blank cells **0**. Duplicate rows **0**.

Topic (text), Value (text), Unit (text), Geography (text), Source (text), Published (date), Collected (date), URL (text).

Header-only input schema. The reporting period, measured values and uniqueness of imported dimension keys depend on the owner’s export. The market template accepts external research. Other templates accept actual aggregate reports.

## public/templates/post.csv

Rows **0**. Blank cells **0**. Duplicate rows **0**.

post_id (text), reach (number), engagement (number).

Header-only input schema. The reporting period, measured values and uniqueness of imported dimension keys depend on the owner’s export. The market template accepts external research. Other templates accept actual aggregate reports.

## public/templates/reel.csv

Rows **0**. Blank cells **0**. Duplicate rows **0**.

reel_id (text), reach (number), engagement (number).

Header-only input schema. The reporting period, measured values and uniqueness of imported dimension keys depend on the owner’s export. The market template accepts external research. Other templates accept actual aggregate reports.

## public/templates/traffic.csv

Rows **0**. Blank cells **0**. Duplicate rows **0**.

channel (text), sessions (number), engaged_sessions (number).

Header-only input schema. The reporting period, measured values and uniqueness of imported dimension keys depend on the owner’s export. The market template accepts external research. Other templates accept actual aggregate reports.

## Reconciliation

Delivered orders 1352, delivered merchandise sales $89227.78, average delivered order value $66.00. Source aggregates and reconstructed output remain separate.

| Scenario | Month 1 revenue | First 3 months | First 12 months | Year operating result |
|---|---:|---:|---:|---:|
| Pessimistic | $703.13 | $2151.84 | $9430.38 | $-427.85 |
| Base case | $7663.91 | $24160.46 | $121987.37 | $56793.68 |
| Optimistic | $35100.00 | $113948.64 | $666097.14 | $362153.43 |
