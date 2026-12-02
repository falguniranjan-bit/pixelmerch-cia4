# GA4 setup and measurement

## Connect the owner's web stream

1. Sign in to Google Analytics using the account that will own the student project. In **Admin → Create → Property**, create a PixelMerch property. Record its reporting time zone and select USD for the catalogue currency. Create an Analytics account first if needed. [Google setup guide](https://support.google.com/analytics/answer/9304153)
2. In **Admin → Data streams**, choose **Web**, enter the actual public website URL, give the stream a recognizable name and create it. Open its details and copy the real measurement ID starting with `G-`. [Google setup guide](https://support.google.com/analytics/answer/9304153)
3. For local testing, copy `.env.example` to `.env.local`, set `VITE_GA4_MEASUREMENT_ID` to that ID and restart Vite. For Pages, create an Actions repository variable of the same name before building. The measurement ID is public configuration. Keep account passwords and API credentials out of Vite variables.
4. The site emits explicit SPA page views. In the web stream's enhanced measurement settings, inspect the advanced page-view settings and turn off automatic page-change detection based on browser history when validating this manual implementation. Count one page view per actual navigation. [Google SPA measurement guide](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications)
5. On the store, select **Allow** for analytics. Use the privacy page to change the choice later. Declining analytics still permits normal shopping. Google can generate automatic events such as session_start after consent.

## Events to verify

| Event | Interaction and parameters to inspect |
| --- | --- |
| page_view | Navigation, page location and title |
| view_item_list / select_item / view_item | List exposure, product selection and product detail page, with item identity |
| search | Submitted product search |
| add_to_wishlist | Product saved to wishlist |
| add_to_cart / remove_from_cart | Product or kit added or removed, variant, unit price and quantity |
| view_cart / begin_checkout | Basket review or checkout, currency, merchandise value, items and coupon |
| view_promotion / select_promotion | Bundle exposure and selection, promotion ID and name |
| demo_order_complete | Local demonstration completion, order ID and simulated basket parameters |

Store monetary event values use USD units. The app sends a custom completion event. A standard purchase event would misclassify the demonstration as commercial revenue. Capture the campaign-tagged landing URL and keep account identifiers and personal details out of campaign labels.

## Verify collection

1. Use a test property or clearly identify the QA time window. Enable `VITE_GA4_DEBUG=true` in the local environment and restart the development server. Open a private window. Before granting consent, use the Network panel to check for analytics requests, then grant consent and repeat the shopping journey.
2. In Google Analytics open **Reports → Realtime**. Check that the test browser produces activity. For event-by-event inspection open **Admin → Data display → DebugView** and select the test device. Inspect item identifiers, quantity, currency and one completion for a single order. Repeat navigation and refresh the confirmation to check for duplicates. [Realtime](https://support.google.com/analytics/answer/9271392) · [DebugView](https://support.google.com/analytics/answer/7201382)
3. If the device is missing, confirm the consent choice, stream ID, inspected property, fresh build and browser tracking settings. Set debug mode back to false for normal collection. Record the validation date, device and outcome.
4. After the first event arrives, open **Admin → Data display → Events**, locate `demo_order_complete` under recent events and select its star to mark it as a key event. [Google key-event guide](https://support.google.com/analytics/answer/13128484)

## Export and import measured results

1. Select the reporting dates. In traffic acquisition, include channel, sessions and engaged sessions. In Events, include event name and event count. In an Exploration, configure ordered funnel user counts and a device breakdown over the same window. Save the step definitions, dates and identity settings for your report.
2. For a standard report choose **Share this report → Download File → Download CSV**. Use the export control in Explore for exploration tables. Remove summary rows when importing breakdowns. Use one deduplicated total row when reporting total users. [Google export instructions](https://support.google.com/analytics/answer/9317657)
3. Open **Actual CIA 4 performance**, choose the report type and download its CSV template. Select the genuine report, map columns, review validation and commit. Imports replace the selected type in that browser. Keep an independent copy of each original aggregate report.
4. For Instagram, use genuine post, reel or account insights from the owner. Enter aggregate reach and interactions at the same grain as the selected template. Keep dates, source permalinks and definitions with the source export. Compare like periods and distinguish account reach from summed post reach.

Local tests can verify payload structure and consent gating. Live GA4 receipt requires the owner's stream and an approved test visit.
