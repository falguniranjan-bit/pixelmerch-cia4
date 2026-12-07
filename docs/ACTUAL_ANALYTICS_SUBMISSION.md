# PixelMerch actual analytics and submission

Updated 7 December 2026. Merch Intelligence presents PixelMerch GA4, PixelMerch Instagram Insights and synthetic educational sales independently. Historical CIA 1 and CIA 2 remain academic background. Future projections remain a standalone planning exercise.

## Export genuine GA4 data

Use the PixelMerch Storefront stream (G-1L9MGXRX2H). In the Google Analytics stream settings, turn off automatic page changes based on browser history because the app sends its own page views. For the strictest storefront-only scope, disable Enhanced Measurement and use the instrumented manual commerce events. In Realtime and DebugView, verify a real consented visit and check session_start, page_view, view_item, add_to_cart, begin_checkout and demo_order_complete as available. Use an identified QA window and exclude it from academic reporting where practical. The demo completion event does not send standard purchase revenue.

1. Export **Audience or Reports → Engagement/User overview** for the exact period. Include total users, active users, new users, sessions, engaged sessions, views and average engagement time in seconds. Use one aggregate row. Leave metrics unavailable if the report does not include them.
2. Export **Traffic acquisition** by session channel and, where available, source, medium and campaign, with sessions and engaged sessions. Use one grain and omit total rows. This shows Direct, Google, Instagram, WhatsApp and other channels when reported.
3. Export **Tech details** by device category with sessions and engaged sessions.
4. Export **Events** by event name and event count. Include view_item, add_to_cart, begin_checkout and demo_order_complete. Counts represent events and can include repeats.
5. Export **Explore → Funnel exploration** as a closed, ordered user-level funnel. Include session_start, view_item, add_to_cart, begin_checkout and demo_order_complete with users at each stage. A zero denominator leaves the rate unavailable. Use ordered users for conversion rather than dividing raw event counts.
6. Export a **Free form exploration** by date with users, sessions, engaged sessions and event count. Export product/item views by item ID when available. Record the property time zone and filters.

## Instagram screenshots or exports

Provide the public profile URL plus captures of: Insights overview with reporting dates; total followers and growth; accounts reached and engaged; content views and interactions; profile activity with external link taps; each published post's Insights with date, title/format, thumbnail, reach/views and likes, comments, shares and saves; each reel's Insights with date, title, reach/views, total and average watch time and interaction breakdown. A field missing from a screenshot stays blank. Use public captions and approved artwork for any shared thumbnail. Account reach and reach across content posts and reels can overlap. Content interaction rate uses interactions divided by reach only when both are reported.

## Import and publish

Open Actual Web Analytics or Actual Instagram Insights, choose the report type, enter the dates and download that report's CSV template. Paste only aggregate rows from the export. Native headers with known aliases are accepted. Where the GA4 export has multiple title/summary rows, copy just its header and data to the template. Instagram also supports one manual row at a time. Browser-local previews remain private to that browser. Use Download reviewed snapshot after verifying the date range and removing any identifiers, private captions, URLs or private dimensions. Authorized maintainers commit the reviewed JSON as public/data/ga4-aggregate.json or public/data/instagram-insights.json and dispatch Pages. Refresh the public dashboard in a clean browser to verify the released snapshot. Both snapshots ship empty until genuine results are supplied. A privacy-preserving server-side Data API integration would require owner-authorized credentials and infrastructure. CSV snapshots meet the immediate need without browser-exposed secrets.

[GA4 export guide](https://support.google.com/analytics/answer/9317657) · [GA4 SPA measurement](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications) · [GA4 DebugView](https://support.google.com/analytics/answer/7201382)
