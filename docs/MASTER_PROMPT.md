# BUILD A COMPLETE ECOMMERCE AND BUSINESS INTELLIGENCE PLATFORM — PIXELMERCH

## 1. Role and objective

Act as an expert full-stack developer, senior UI/UX designer, ecommerce product manager, business intelligence analyst, data scientist and digital marketing specialist.

Build a complete, visually impressive, functional, responsive and deployment-ready ecommerce website with an integrated business intelligence platform.

The website must look like a professionally developed commercial ecommerce platform, not a generic student project or an unfinished AI-generated template.

The project must be developed from scratch.

You do not need any previous files, documents, datasets, websites or attachments from me. All necessary historical reference figures, business requirements and project specifications are provided in this prompt.

Where detailed historical records are unavailable, use reproducible synthetic data with clear labelling. Do not pretend that reconstructed data is original historical data.

Actually build the website in the workspace. Do not merely provide instructions, sample code or an implementation plan.

## 2. Academic and business context

This project is for an MBA Business Analytics student at Christ University.

It is a CIA 4 assignment continuing two previous assignments conducted on Google Merchandise Store.

CIA 1 focused on:

- Ecommerce KPI analysis.
- Customer funnel analysis.
- Mobile and desktop performance.
- Product performance.
- Customer acquisition.
- Business risk indicators.
- Identification of commercial problems.

CIA 2 focused on:

- Sales analytics.
- Social media analytics.
- Campaign performance.
- Integration of sales and social media datasets.
- Relationship between digital engagement and commercial performance.

CIA 4 requires implementing improvements identified in the previous assignments and demonstrating their potential business impact through a functional website, marketing campaigns, pricing strategy, GA4 integration and an interactive analytics dashboard.

The assignment requires:

- A pseudo brand with an original logo.
- A functional and publicly hosted website.
- An educational disclaimer.
- Implementation of previous recommendations.
- Google Analytics 4 integration.
- Social media marketing integration.
- Pricing strategy.
- Current market trends.
- Interactive business intelligence dashboard.
- Future business projections.
- Actual website analytics collection.
- Synthetic data where real data is unavailable.
- Clear documentation of AI usage and implementation decisions.

Submission deadline: 8 December 2026.

## 3. Brand identity

Brand name: PixelMerch

Analytics platform name: Merch Intelligence 2.0

Tagline: Everyday Essentials. Digitally Inspired.

Industry: Lifestyle, apparel and technology-inspired merchandise.

Business model: Direct-to-consumer ecommerce.

Primary target audience:

- College students.
- Young professionals.
- Technology enthusiasts.

Brand positioning:

Affordable premium lifestyle merchandise designed for modern digital lifestyles.

Brand personality:

- Modern.
- Minimal.
- Youthful.
- Premium.
- Functional.
- Innovative.
- Trustworthy.

Brand colour palette:

- Midnight Navy: #111827
- Indigo: #6366F1
- Teal: #14B8A6
- Cloud White: #F8FAFC
- Pure White: #FFFFFF

Create an original, professionally designed SVG logo using a stylised pixel-based letter P.

Create:

- Primary horizontal logo.
- Icon-only logo.
- Light-background logo.
- Dark-background logo.
- Website favicon.
- Square social media profile logo.

Do not use Google's logo, trademarks or official branding.

## 4. Design direction

The website should have the visual quality of a premium Shopify storefront, combined with the simplicity and usability of modern technology brands.

Take general design inspiration from premium ecommerce websites, without copying their layouts, branding or copyrighted assets.

Use:

- Excellent typography.
- Generous whitespace.
- High-quality product visuals.
- Clean product cards.
- Strong visual hierarchy.
- Editorial-style hero sections.
- Modern navigation.
- Consistent spacing.
- Subtle hover effects.
- Smooth but restrained transitions.
- Responsive layouts.
- Professional icons.
- Attractive promotional banners.
- Clear calls to action.

Avoid:

- Generic AI-generated website aesthetics.
- Excessive gradients.
- Excessive rounded cards.
- Unnecessary glassmorphism.
- Excessive animations.
- Random decorative shapes.
- Large empty sections.
- Emojis as primary interface icons.
- Fake reviews.
- Fake customer counts.
- Placeholder text.
- Broken images.
- Buttons that do nothing.
- Inconsistent design across pages.

The storefront should feel like a real brand that customers would be comfortable browsing.

The analytics dashboard should feel like a professional business intelligence application.

## 5. Technical requirements

Use a modern, lightweight and maintainable frontend architecture.

Preferred stack:

- React.
- TypeScript.
- Vite.
- Tailwind CSS.
- React Router.
- Recharts or Plotly.js.
- Lucide icons.
- Papa Parse for CSV handling.
- LocalStorage or IndexedDB.
- Vitest.
- Playwright.
- Google Analytics 4.

The application must support free static hosting through GitHub Pages.

Use hash-based routing or another approach that works reliably on GitHub Pages.

Do not require:

- Paid APIs.
- Paid databases.
- Paid authentication.
- Paid hosting.
- A dedicated backend server.
- Payment gateways.

Use reusable components, modular architecture, TypeScript interfaces and clearly separated business logic.

Optimise performance by lazy-loading dashboard pages and chart libraries.

The storefront must not load unnecessary analytics dashboard resources.

## 6. Overall application architecture

Build two connected interfaces.

### Interface A: PixelMerch Store

A complete customer-facing ecommerce website.

### Interface B: Merch Intelligence 2.0

An interactive business intelligence and management analytics dashboard.

The customer-facing website should be the default landing page.

Provide a discreet footer link to the academic analytics dashboard.

Do not place large academic charts or assignment-related content on the storefront homepage.

The customer-facing interface must remain focused on the shopping experience.

## 7. Customer-facing website pages

Create all of the following pages.

### 7.1 Homepage

Build a premium homepage with:

- Promotional announcement bar.
- Brand logo.
- Responsive navigation.
- Product search.
- Wishlist icon.
- Shopping cart icon with item count.
- Full-width hero section.
- Strong headline and supporting description.
- Shop Now button.
- Explore Collections button.
- Featured products.
- Shop by category.
- Promotional bundles.
- New arrivals.
- Student essentials.
- Work essentials.
- Product benefits.
- Brand story section.
- Newsletter interface for demonstration only, without collecting real email addresses.
- Social media links.
- Professional footer.
- Educational disclaimer.

Use strong visual composition rather than filling the page with repetitive cards.

### 7.2 Shop page

Create a fully functional product catalogue.

Include:

- Search bar.
- Category filters.
- Price range filters.
- Product sorting.
- Product count.
- Product cards.
- Product images.
- Product prices.
- Promotional prices where applicable.
- Wishlist buttons.
- Quick add-to-cart.
- Responsive product grid.
- Clear filters.
- Empty search states.

Sorting options:

- Featured.
- Price: Low to High.
- Price: High to Low.
- Product name.
- New arrivals.

### 7.3 Product detail pages

Each product must have its own functional detail page.

Include:

- Main product image.
- Additional product views where available.
- Product name.
- Product description.
- Price.
- Available colours.
- Available sizes for apparel.
- Quantity selector.
- Add-to-cart button.
- Wishlist button.
- Product specifications.
- Material information, clearly presented as proposed product specifications.
- Simulated delivery information.
- Related products.
- Bundle recommendations.

Prevent users from adding apparel products without selecting required variants.

Do not fabricate genuine customer reviews or product certifications.

### 7.4 Collections page

Create collections for:

- Apparel.
- Drinkware.
- Accessories.
- Bags.
- Stationery.
- Campus essentials.
- Work essentials.

Every collection should have its own visual identity and filtered product view.

### 7.5 Bundles page

Create an attractive bundle shopping experience.

Display:

- Products included.
- Individual product total.
- Bundle price.
- Amount saved.
- Percentage saved.
- Bundle description.
- Add bundle to cart.
- Required apparel variant selection.

### 7.6 Wishlist page

Implement:

- Add to wishlist.
- Remove from wishlist.
- Move items to cart.
- Persistent wishlist.
- Empty wishlist state.

### 7.7 Shopping cart

Implement a cart drawer and a dedicated cart page.

Features:

- Product images.
- Selected variants.
- Quantity updates.
- Remove items.
- Subtotal.
- Bundle savings.
- Promotional code input.
- Discount calculation.
- Simulated shipping.
- Final total.
- Free shipping progress indicator.
- Recommended add-on products.
- Continue shopping.
- Proceed to checkout.

Persist the cart using LocalStorage.

### 7.8 Simulated checkout

Create a simple and professional demonstration checkout.

Do not collect actual names, addresses, phone numbers, payment information or banking credentials.

Use a clearly labelled demonstration delivery profile.

Allow the user to:

- Review cart items.
- Review promotional discounts.
- Review simulated shipping.
- Review the final order total.
- Complete a demonstration order.

Use a button labelled "Complete Demo Order".

On successful completion:

- Generate a unique demonstration order ID.
- Store the demonstration order locally.
- Display the order summary.
- Display the simulated transaction value.
- Trigger a GA4 demo_order_complete event if analytics is configured and consented.
- Prevent accidental duplicate order completion.
- Clear the cart.
- Allow the user to continue shopping.

Do not process real payments.

### 7.9 About page

Explain:

- PixelMerch brand concept.
- Brand mission.
- Target audience.
- Product philosophy.
- Educational purpose.
- Relationship to the Google Merchandise Store academic case study.

### 7.10 Privacy and educational information

Create a privacy information page explaining:

- Analytics usage.
- Local browser storage.
- Demonstration transactions.
- Analytics consent.
- No real payment processing.
- No collection of sensitive personal information.

## 8. Product catalogue

Create the following eight core products.

### Product 1

Name: Pixel Essential Tee

SKU: PM-TEE-001

Category: Apparel

Price: $19.99

Assumed product cost: $8.00

Colours: Black, White, Indigo

Sizes: S, M, L, XL

Description: A minimalist everyday T-shirt designed for comfortable campus and casual wear.

### Product 2

Name: Pixel Comfort Hoodie

SKU: PM-HOOD-002

Category: Apparel

Price: $49.99

Assumed product cost: $25.00

Colours: Charcoal, Black, Indigo

Sizes: S, M, L, XL

Description: A comfortable premium-style hoodie designed for everyday use.

### Product 3

Name: Pixel Hydro Bottle

SKU: PM-BOTTLE-003

Category: Drinkware

Price: $16.99

Assumed product cost: $7.00

Colours: Black, White, Teal

Proposed capacity: 750 ml

Description: A reusable bottle designed for campus, office and everyday activities.

### Product 4

Name: Pixel Daily Mug

SKU: PM-MUG-004

Category: Drinkware

Price: $12.99

Assumed product cost: $5.00

Colours: White, Black

Proposed capacity: 350 ml

Description: A minimalist ceramic-style mug for everyday coffee and tea.

### Product 5

Name: Pixel Street Cap

SKU: PM-CAP-005

Category: Accessories

Price: $14.99

Assumed product cost: $6.00

Colours: Black, Beige, Indigo

Description: An adjustable everyday cap with minimalist styling.

### Product 6

Name: Pixel Urban Backpack

SKU: PM-BAG-006

Category: Bags

Price: $39.99

Assumed product cost: $20.00

Colours: Black, Grey

Proposed laptop compatibility: Up to 15.6 inches

Description: A functional backpack designed for students and young professionals.

### Product 7

Name: Pixel Everyday Tote

SKU: PM-TOTE-007

Category: Bags

Price: $9.99

Assumed product cost: $4.00

Colours: Natural, Black

Description: A reusable everyday tote designed for light daily carrying.

### Product 8

Name: Pixel Focus Notebook

SKU: PM-NOTE-008

Category: Stationery

Price: $8.99

Assumed product cost: $3.50

Colours: Black, Indigo, White

Proposed specification: A5 notebook

Description: A minimalist notebook for planning, studying and everyday productivity.

All products are fictional academic merchandise concepts.

All product costs are synthetic business assumptions.

Create a central product data file so products, costs, prices, descriptions and variants can be easily modified.

## 9. Product imagery

Product imagery is extremely important.

Do not use random unrelated stock images.

Create a consistent product visual system with:

- Neutral backgrounds.
- Consistent lighting.
- Consistent image proportions.
- Premium presentation.
- Product-specific imagery.
- Original PixelMerch branding where appropriate.

If appropriately licensed product images can be obtained, store them locally and document their source and licence.

If suitable images are unavailable, create detailed original SVG product illustrations or polished product mockups.

Do not depend on unreliable external image URLs.

Ensure all product images load correctly in the deployed website.

Create additional hero and collection graphics using the same visual identity.

## 10. Pricing and promotional strategy

Implement the following bundles.

### Campus Kit

Includes:

- Pixel Essential Tee.
- Pixel Hydro Bottle.
- Pixel Focus Notebook.

Individual total: $45.97

Bundle price: $36.99

### Work Essentials

Includes:

- Pixel Urban Backpack.
- Pixel Daily Mug.
- Pixel Focus Notebook.

Individual total: $61.97

Bundle price: $49.99

### Weekend Kit

Includes:

- Pixel Comfort Hoodie.
- Pixel Street Cap.

Individual total: $64.98

Bundle price: $54.99

Calculate all savings dynamically.

Implement promotional codes:

PIXEL10:
- 10% discount on eligible individual products.

CAMPUS15:
- 15% discount on eligible individual products.

WORK10:
- 10% discount on eligible individual products.

Rules:

- Promotional codes cannot stack.
- Promotional codes do not apply to already discounted bundles.
- Invalid promotional codes show a clear error.
- Discounts must calculate correctly.
- Standard simulated shipping charge: $4.99.
- Free simulated shipping on merchandise totals of $50 or more after eligible discounts.
- No real tax collection or payment processing.

Use integer cents for monetary calculations.

Display transparent pricing at every stage.

## 11. Historical CIA 1 data

Create a historical reference dataset using the following supplied figures.

Original company: Google Merchandise Store.

Source type: Historical GA4 demo-account observations reported in CIA 1.

Analysis period: 24 September 2026 to 21 October 2026.

These are supplied historical reference figures, not independently retrieved raw GA4 records.

### Customer funnel

| Stage | Users |
|---|---:|
| Session start | 90,809 |
| View product | 21,670 |
| Add to cart | 6,704 |
| Begin checkout | 3,625 |
| Purchase | 1,902 |

Calculate all stage progression rates and drop-off rates dynamically.

Reported overall configured funnel completion: approximately 2.09%.

Important: This is configured funnel completion, not necessarily session purchase conversion.

### Device performance

| Device | Initial funnel users | Purchases |
|---|---:|---:|
| Mobile | 56,419 | 142 |
| Desktop | 33,994 | 1,756 |
| Tablet | 646 | 4 |

Calculate device completion rates dynamically.

Historical approximate rates:

- Mobile: 0.25%.
- Desktop: 5.17%.
- Tablet: 0.62%.

The device-level initial user totals differ from the overall funnel total. Display this as a data reconciliation limitation rather than silently changing figures.

### Acquisition metrics

- Total sessions: 131,106.
- Engaged sessions: 57,382.
- Engagement rate: 43.77%.
- Total revenue: $364,401.86.
- Session key event rate: 24.88%.
- Key events: 165,411.

### Channel performance

| Channel | Sessions | Revenue |
|---|---:|---:|
| Direct | 82,432 | $200,147.51 |
| Organic Search | 33,386 | $112,615.40 |
| Organic Social | 724 | $10,807.62 |
| Unassigned | 7,064 | Not supplied |

Organic Social engagement rate: 76.52%.

Unassigned engagement rate: 11.66%.

Calculate revenue per session only where both required values are available.

Do not invent historical figures for missing channels.

### Ecommerce product metrics

- Items viewed: 136,225.
- Items added to cart: 71,827.
- Items purchased: 24,463.
- Item revenue: $335,592.57.

Product examples:

| Product | Items viewed | Items purchased |
|---|---:|---:|
| Eco Tee Black | 1,861 | 488 |
| Recycled Black Hoodie | 2,566 | 12 |

Calculate purchase-to-view ratios.

Do not describe item purchase-to-view ratios as unique customer conversion rates.

### Key historical findings

- Approximately 76.14% drop-off before product viewing.
- Approximately 69.06% product-to-cart drop-off.
- Approximately 47.53% checkout abandonment.
- Desktop funnel completion substantially exceeds mobile.
- Organic Search generates higher revenue per session than Direct.
- Product performance varies significantly.
- Attribution and retention measurement require improvement.

## 12. Historical CIA 2 data

Create a separate historical aggregate reference dataset using the following supplied figures.

Data classification: Previously reported synthetic sales and social media analysis.

Analysis period: 24 September 2026 to 21 October 2026.

Summary:

- Sales order lines: 2,881.
- Social media posts: 2,880.
- Social link clicks: 720,443.
- Distinct delivered orders: 1,726.
- Delivered sales: $101,137.43.

### Campaign performance

| Campaign | Link clicks | Delivered sales | Posts |
|---|---:|---:|---:|
| Merch Catalog | 355,621 | $47,879.10 | 1,408 |
| Fall Merch Drop | 257,211 | $36,698.96 | 1,042 |
| Dashboard Launch | 107,611 | $16,559.37 | 430 |

Fall Merch Drop reported delivered orders: 621.

### Social platform performance

| Platform | Link clicks |
|---|---:|
| Instagram | 226,716 |
| Facebook | 151,043 |
| X | 147,153 |

Instagram posts: 911.

Other platform details are not supplied.

### Product category performance

| Category | Delivered sales |
|---|---:|
| Drinkware | $24,506.63 |
| Headwear | $23,901.33 |
| T-shirts | $23,250.38 |

Other category details are not supplied.

### Daily performance reference

On 11 October 2026:

- Reported social link clicks: 49,462.
- Reported delivered sales: $7,822.64.

This was the reported peak date for both measures.

Social clicks were grouped by post date, not necessarily by the actual time of each click.

### Interpretation

- Merch Catalog generated the highest reported campaign sales.
- Instagram generated the highest reported clicks among the supplied platforms.
- Drinkware, headwear and T-shirts were leading categories.
- Campaign-level associations do not establish causation.
- Social clicks are not linked to individual purchases.
- Delivered sales and social engagement are separate aggregate measures.

Do not claim that the historical synthetic data represents actual commercial results.

## 13. Synthetic dataset generation

No original transaction-level or social media CSV files are available.

Generate new reproducible synthetic datasets to support interactive analytics.

Use a deterministic seeded random generator.

Create:

1. Historical synthetic sales records.
2. Historical synthetic social media records.
3. Synthetic future scenario datasets.
4. Product cost assumptions.
5. Campaign assumptions.

Generate a reasonable number of records, preferably approximately:

- 2,881 sales order lines.
- 2,880 social media post records.
- A 28-day historical period.

Sales fields should include:

- Order ID.
- Order line ID.
- Order date.
- Product.
- Category.
- Quantity.
- Unit price.
- Discount.
- Shipping allocation.
- Tax allocation.
- Net sales.
- Order status.
- Campaign.
- Channel.

Social media fields should include:

- Post ID.
- Post date.
- Platform.
- Campaign.
- Content type.
- Reach.
- Impressions.
- Likes.
- Comments.
- Shares.
- Saves.
- Link clicks.

Generate internally consistent values.

Where feasible, calibrate the generated datasets to the supplied historical aggregate figures.

However:

- Do not fabricate missing historical records and label them as original.
- Do not overwrite the supplied historical aggregate reference figures.
- Document any differences between reconstructed datasets and historical reference totals.
- Clearly label reconstructed datasets as "Reconstructed Synthetic Data".
- Keep the original supplied historical reference aggregates separate from reconstructed records.
- Do not invent historical order-level attribution.

Create downloadable CSV versions of the generated datasets.

Include a reproducible generation script.

## 14. Business problems and implemented solutions

Create a clear relationship between historical business problems and website improvements.

| Historical problem | Implemented solution |
|---|---|
| High early-funnel drop-off | Featured products, categories and recommendations |
| Weak mobile completion | Mobile-first design and simplified navigation |
| Product-to-cart drop-off | Detailed product pages and quick add |
| Checkout abandonment | Simplified demonstration checkout |
| Weak hoodie performance | Hoodie promotion and Weekend Kit |
| Low product discovery | Search and collection pages |
| Missing retention measurement | Wishlist and returning visitor analytics |
| Attribution problems | UTM campaign tracking |
| Missing profitability measurement | Pricing and profitability simulator |
| Strong synthetic Instagram engagement | Instagram-led marketing campaigns |

Include this mapping in the business intelligence dashboard and project documentation.

## 15. Google Analytics 4 integration

Implement a genuine GA4 integration.

Use a configurable Measurement ID:

VITE_GA4_MEASUREMENT_ID=G-XXXXXXXXXX

Create an .env.example file.

The website must work normally without a configured Measurement ID.

Do not invent a Measurement ID.

Support analytics consent before sending analytics data.

Implement:

- page_view.
- view_item_list.
- select_item.
- view_item.
- search.
- add_to_wishlist.
- add_to_cart.
- remove_from_cart.
- view_cart.
- begin_checkout.
- view_promotion.
- select_promotion.
- demo_order_complete.

Allow GA4 to handle automatic events such as session_start where appropriate.

Include relevant ecommerce parameters:

- item_id.
- item_name.
- item_category.
- item_variant.
- price.
- quantity.
- currency.
- value.
- coupon.
- promotion_id.
- promotion_name.

Use a custom demo_order_complete event for simulated transactions.

Do not send the standard purchase event for demonstration orders.

Do not record simulated revenue as actual commercial revenue.

Prevent duplicate events during navigation, React re-rendering or repeated checkout clicks.

Implement SPA page tracking correctly.

Provide an analytics debug mode.

Create a setup guide explaining:

1. How to create a GA4 property.
2. How to create a web data stream.
3. How to obtain the Measurement ID.
4. How to configure it.
5. How to test Realtime reports.
6. How to test DebugView.
7. How to mark demo_order_complete as a key event.
8. How to export actual analytics.
9. How to import analytics into the dashboard.

## 16. Social media marketing integration

The planned Instagram brand is PixelMerch.

Make the Instagram profile URL configurable.

Do not invent an active Instagram account.

Prepare the following campaigns.

### Pixel Launch

Objective: Brand awareness.

Promo code: PIXEL10.

UTM campaign: pixel_launch.

### Campus Essentials

Objective: Student acquisition.

Promo code: CAMPUS15.

UTM campaign: campus_essentials.

### Bundle and Save

Objective: Increase basket value.

Promotion: Bundle pricing.

UTM campaign: bundle_save.

### Work Smarter

Objective: Young professional acquisition.

Promo code: WORK10.

UTM campaign: work_smarter.

### Website Launch

Objective: Website traffic.

UTM campaign: website_launch.

Implement UTM tracking for:

- utm_source.
- utm_medium.
- utm_campaign.
- utm_content.

Create a campaign link generator supporting:

- Instagram.
- WhatsApp.
- Direct sharing.
- Facebook.
- Other referral channels.

Allow users to copy generated tracking URLs.

Ensure campaign parameters are captured correctly even when using hash-based routing.

Create a marketing asset page or documentation section containing campaign names, descriptions, offers and suggested calls to action.

Do not generate fake website traffic or social media engagement.

## 17. Merch Intelligence 2.0 dashboard

Build a separate, premium business intelligence interface.

Use a professional sidebar, header, filter controls, KPI cards, interactive charts and data tables.

Create the following dashboard pages.

### Dashboard 1: Executive overview

Include:

- Historical GA4 sessions.
- Historical engagement rate.
- Historical funnel completion.
- Historical revenue.
- Historical synthetic delivered sales.
- Historical synthetic delivered orders.
- Historical synthetic social clicks.
- Actual CIA 4 website visitors when available.
- Actual demo order completions when available.
- Key business findings.
- Data source status.
- Project implementation progress.

Do not combine incompatible metrics into one misleading total.

### Dashboard 2: Customer funnel

Include:

- Historical CIA 1 funnel.
- Stage progression rates.
- Drop-off rates.
- Funnel visualisation.
- Device performance comparison.
- Mobile versus desktop completion gap.
- Target funnel.
- Actual demonstration funnel when imported.
- Contextual recommendations.

Proposed target progression rates:

- Initial users to product view: 40%.
- Product view to cart: 40%.
- Cart to checkout: 65%.
- Checkout to demo completion: 75%.

Calculate the implied overall target completion rate dynamically.

These are aspirational targets, not verified performance.

### Dashboard 3: Sales analytics

Use reconstructed synthetic data for detailed analysis.

Include:

- Delivered sales.
- Distinct delivered orders.
- Average delivered order value.
- Daily sales trend.
- Category performance.
- Product performance.
- Campaign performance.
- Order status distribution.
- Discount analysis.
- Sales distribution.
- Date filters.
- Category filters.
- Campaign filters.

Show the supplied historical aggregate reference figures separately.

### Dashboard 4: Social media analytics

Include:

- Posts.
- Reach.
- Impressions.
- Likes.
- Comments.
- Shares.
- Saves.
- Link clicks.
- Engagement rate.
- Platform performance.
- Content type performance.
- Campaign performance.
- Daily engagement trends.
- Clicks per post.

Use reconstructed synthetic records where detailed historical data is unavailable.

Clearly define the engagement rate denominator.

### Dashboard 5: Campaign intelligence

Include:

- Campaign sales.
- Campaign link clicks.
- Campaign sales share.
- Campaign click share.
- Clicks per post.
- Campaign comparison.
- Campaign performance scatter plot.
- Date filters.
- UTM link generator.
- Actual campaign data import.

Aggregate sales and social data independently before joining.

Avoid many-to-many joins.

Do not present clicks-to-orders ratios as verified conversion rates.

Do not claim correlation proves causation.

### Dashboard 6: Product intelligence

Include:

- Historical product performance.
- Historical category performance.
- PixelMerch product catalogue.
- Product pricing.
- Product cost assumptions.
- Gross margin.
- Bundle savings.
- Bundle profitability.
- Product comparison.
- Product recommendations.

Show the historical Eco Tee and Recycled Hoodie performance as examples of the business problems addressed.

### Dashboard 7: Pricing intelligence

Create a genuinely interactive pricing simulator.

Allow users to change:

- Product.
- Selling price.
- Product cost.
- Discount percentage.
- Expected units sold.
- Shipping subsidy.
- Payment fee assumption.
- Other variable costs.
- Marketing expenditure.
- Fixed operating costs.

Calculate:

- Effective selling price.
- Expected revenue.
- Cost of goods sold.
- Gross profit.
- Gross margin.
- Contribution per unit.
- Contribution profit.
- Contribution margin.
- Estimated operating result.
- Break-even units where applicable.

Create:

- Price sensitivity chart.
- Discount sensitivity chart.
- Profitability comparison.
- Bundle profitability chart.
- Scenario comparison.
- Export results button.

Do not claim to estimate actual demand elasticity from hypothetical assumptions.

### Dashboard 8: Market intelligence

Create a professional market research section.

Cover:

- Ecommerce industry growth.
- Mobile commerce.
- Social commerce.
- Merchandise retail.
- Sustainable products.
- Student purchasing opportunities.
- Competitor pricing.
- Opportunities and threats.

Where internet access is available, obtain current and credible information from:

- US Census Bureau.
- Official government statistical agencies.
- Official Google merchandise websites.
- Official Microsoft merchandise websites.
- Credible ecommerce research publications.

Every factual market statistic must include:

- Source name.
- Publication date.
- Geographic coverage.
- Measurement unit.
- Reference URL.
- Collection date.

Do not invent market statistics or citations.

If verified information cannot be retrieved, display "Verified market data pending" and provide an import option.

Create a competitor comparison table containing:

- Competitor.
- Product category.
- Reference product.
- Reference price.
- Currency.
- Source URL.
- Collection date.
- PixelMerch proposed price.

Do not directly compare different currencies without a documented conversion method.

### Dashboard 9: Future projections

Create an advanced interactive scenario simulator.

Inputs:

- Starting monthly website sessions.
- Monthly traffic growth.
- Product discovery rate.
- Product-to-cart progression.
- Cart-to-checkout progression.
- Checkout completion.
- Average order value.
- Gross margin.
- Marketing expenditure.
- Fixed operating expenses.

Use the following formulas:

Expected orders = Sessions × Product discovery rate × Product-to-cart progression × Cart-to-checkout progression × Checkout completion.

Expected revenue = Expected orders × Average order value.

Gross profit = Expected revenue × Gross margin.

Estimated operating result = Gross profit minus applicable operating expenses.

Create three editable scenarios.

Pessimistic:

- Initial monthly sessions: 2,000.
- Monthly traffic growth: 2%.
- Product discovery: 25%.
- Product-to-cart progression: 25%.
- Cart-to-checkout progression: 45%.
- Checkout completion: 50%.
- Average order value: $25.
- Gross margin: 40%.

Base case:

- Initial monthly sessions: 5,000.
- Monthly traffic growth: 5%.
- Product discovery: 35%.
- Product-to-cart progression: 35%.
- Cart-to-checkout progression: 55%.
- Checkout completion: 65%.
- Average order value: $35.
- Gross margin: 50%.

Optimistic:

- Initial monthly sessions: 10,000.
- Monthly traffic growth: 8%.
- Product discovery: 40%.
- Product-to-cart progression: 40%.
- Cart-to-checkout progression: 65%.
- Checkout completion: 75%.
- Average order value: $45.
- Gross margin: 55%.

All these values are hypothetical scenario assumptions.

Allow every assumption to be edited.

Support:

- 3-month projections.
- 6-month projections.
- 12-month projections.
- Monthly traffic.
- Expected orders.
- Projected revenue.
- Gross profit.
- Operating result.
- Cumulative revenue.
- Scenario comparison.
- Break-even analysis.
- CSV export.

Clearly label the outputs as scenario projections, not statistically validated forecasts.

Do not apply complex time-series models merely to make the dashboard appear sophisticated.

### Dashboard 10: KPI and KRI monitoring

KPIs:

- Product discovery rate.
- Add-to-cart progression.
- Checkout initiation.
- Checkout completion.
- Overall funnel completion.
- Engagement rate.
- Average order value.
- Social referral sessions.
- Returning visitor rate.
- Revenue per session where applicable.
- Gross margin.
- Contribution margin.

KRIs:

- High mobile performance gap.
- High checkout abandonment.
- High unassigned traffic.
- Low product engagement.
- Excessive discounting.
- Low contribution margin.
- Missing data.
- Tracking failures.
- Low retention.

Display:

- Metric name.
- Definition.
- Historical value.
- Target.
- Actual value where available.
- Status.
- Interpretation.
- Recommended action.

Use configurable thresholds.

Do not treat unavailable actual data as zero.

### Dashboard 11: Business recommendations

Generate rule-based recommendations based on dashboard metrics.

Examples:

- Low product discovery → Improve homepage navigation.
- High mobile completion gap → Conduct mobile usability testing.
- Low product-to-cart progression → Review product descriptions and pricing.
- High checkout abandonment → Simplify checkout.
- Low contribution margin → Review discounting and costs.
- High unassigned traffic → Improve UTM tagging.
- Low social engagement → Review content format and campaign targeting.

Explain the metric and threshold behind each recommendation.

Do not present simple rule-based recommendations as advanced AI predictions.

### Dashboard 12: Actual CIA 4 performance

Create a dedicated section for genuine website and social media performance.

Initially display a professional empty state:

"Actual analytics will appear after GA4 and social media data are collected and imported."

Support importing:

- GA4 traffic acquisition CSV.
- GA4 events CSV.
- GA4 device performance CSV.
- GA4 funnel data.
- Instagram post insights.
- Instagram reel insights.
- Instagram account insights.

Provide downloadable CSV templates.

Support column mapping where practical.

Display:

- Actual sessions.
- Actual users.
- Actual engagement.
- Product views.
- Add-to-cart events.
- Checkout events.
- Demo order completions.
- Social referral traffic.
- Campaign performance.
- Instagram reach.
- Instagram engagement.

Do not invent actual data.

Provide import validation and clear error messages.

Store imported data locally in the browser.

Explain that locally imported data is not automatically shared across browsers or devices.

### Dashboard 13: Data methodology

Explain:

- CIA 1 historical reference data.
- CIA 2 historical synthetic reference data.
- Reconstructed synthetic datasets.
- Actual CIA 4 implementation data.
- Future scenario projections.
- Data generation methodology.
- Metric definitions.
- Data limitations.
- Historical discrepancies.
- Aggregation methodology.
- Data privacy.
- Analytics consent.
- Ethical limitations.

## 18. Dashboard interactivity

All dashboard pages must be functional.

Implement:

- Date range selection.
- Campaign selection.
- Product selection.
- Category selection.
- Platform selection.
- Device selection where relevant.
- Interactive tooltips.
- Dynamic KPI cards.
- Chart updates.
- Sortable data tables.
- Reset filters.
- CSV export.
- Responsive chart sizing.
- Clear empty states.
- Data source badges.
- Metric definitions.
- Contextual explanations.

Filters must only affect charts and metrics for which the relevant data exists.

Avoid meaningless decorative charts.

Choose appropriate visualisations:

- Line charts for time trends.
- Bar charts for comparisons.
- Funnel charts for customer progression.
- Scatter plots for relationships.
- Stacked bars for composition.
- Donut charts only when appropriate.
- Tables for detailed business comparisons.

## 19. Mandatory data integrity rules

Maintain five distinct data classifications.

1. Historical GA4 Reference: Supplied CIA 1 observations.
2. Historical Synthetic Reference: Supplied CIA 2 aggregate results.
3. Reconstructed Synthetic Data: Newly generated detailed records.
4. Actual CIA 4 Data: Genuine analytics imported after deployment.
5. Projected Data: Future scenario assumptions.

Every chart, KPI and dataset must clearly identify its classification.

Never:

- Present synthetic data as actual business performance.
- Present reconstructed records as original records.
- Invent genuine analytics.
- Invent market statistics.
- Combine incompatible revenue totals.
- Claim the academic website represents actual Google Merchandise Store operations.
- Claim that the prototype proves causal improvements.
- Present simulated transactions as actual commercial sales.

Use a data source legend throughout the analytics platform.

## 20. Educational disclaimer

Include this disclaimer in the footer, About page and checkout:

"PixelMerch is an independent academic prototype developed for educational purposes as part of an MBA Business Analytics assignment. It is not affiliated with, endorsed by, or operated by Google or Google Merchandise Store. Products, promotional offers and checkout transactions are for demonstration purposes only. No real payments are accepted."

The disclaimer should be visible but should not unnecessarily disrupt the professional storefront design.

## 21. Responsive design and accessibility

The entire website must work properly on:

- Mobile phones.
- Tablets.
- Laptops.
- Desktop monitors.

Test representative widths:

- 360px.
- 390px.
- 768px.
- 1024px.
- 1440px.
- 1920px.

Ensure:

- No horizontal overflow.
- No overlapping elements.
- No clipped buttons.
- Readable typography.
- Accessible colour contrast.
- Keyboard navigation.
- Visible focus indicators.
- Descriptive alternative text.
- Accessible form labels.
- Touch-friendly controls.
- Responsive charts.
- Responsive navigation.

Mobile usability is especially important because weak mobile funnel completion was a major historical finding.

## 22. Testing requirements

Implement automated tests for:

- Currency calculations.
- Product filtering.
- Product search.
- Cart operations.
- Wishlist operations.
- Promotional codes.
- Bundle savings.
- Shipping calculations.
- Demo checkout.
- Duplicate order prevention.
- Historical KPI calculations.
- Synthetic data consistency.
- Campaign aggregation.
- CSV import validation.
- Pricing simulator.
- Break-even calculations.
- Future projections.
- UTM generation.
- GA4 event payloads.

Use Playwright to test the complete customer journey.

Homepage → Shop → Product Details → Add to Cart → Checkout → Demo Order Confirmation.

Also test:

- Mobile navigation.
- Dashboard navigation.
- Dashboard filters.
- Product variants.
- Cart persistence.
- Wishlist persistence.
- Invalid promotional codes.
- Empty states.
- Broken links.
- Missing images.
- Browser console errors.
- Production build.

Inspect actual browser screenshots and improve the visual design before completion.

Do not claim tests passed unless they were actually executed.

## 23. Deployment

Prepare the website for free GitHub Pages hosting.

Create:

- Production build configuration.
- GitHub Actions deployment workflow.
- Correct base-path handling.
- Static-hosting-compatible routing.
- .gitignore.
- .env.example.
- README.md.
- Deployment guide.

Ensure all local assets load correctly after deployment.

Do not require a backend server.

Do not publish the website or modify external accounts without my approval.

Provide exact instructions for:

1. Running the website locally.
2. Creating a GitHub repository.
3. Uploading the project.
4. Enabling GitHub Pages.
5. Configuring the GA4 Measurement ID.
6. Deploying the website.
7. Obtaining the public website URL.
8. Testing the public website.
9. Updating the website.
10. Adding the website URL to Instagram.

## 24. Documentation

Create the following files.

README.md:
- Project overview.
- Installation.
- Development commands.
- Production build.
- Technology stack.

docs/ACADEMIC_CONTEXT.md:
- CIA 1, CIA 2 and CIA 4 continuity.
- Business objectives.
- Academic requirements.

docs/DATA_DICTIONARY.md:
- Dataset descriptions.
- Column definitions.
- Metric formulas.
- Data classifications.

docs/DATA_METHODOLOGY.md:
- Supplied historical reference figures.
- Synthetic data generation.
- Assumptions.
- Limitations.
- Reconciliation issues.

docs/FEATURE_KPI_MAPPING.md:
- Historical problems.
- Implemented solutions.
- Measurement objectives.

docs/PRICING_STRATEGY.md:
- Product prices.
- Bundle prices.
- Promotional codes.
- Assumed costs.
- Profitability calculations.

docs/MARKETING_STRATEGY.md:
- Target audience.
- Campaigns.
- Promotional strategy.
- UTM tracking.

docs/GA4_SETUP.md:
- Measurement ID configuration.
- Event definitions.
- Testing.
- Data export.

docs/FORECAST_METHODOLOGY.md:
- Scenario assumptions.
- Formulas.
- Limitations.

docs/DEPLOYMENT_GUIDE.md:
- GitHub Pages deployment.

docs/QA_REPORT.md:
- Executed tests.
- Results.
- Known issues.

docs/PROMPT_LOG.md:
- Original master prompt.
- Subsequent instructions.
- AI-generated decisions.
- Human verification requirements.

docs/PROJECT_STATUS.md:
- Completed tasks.
- Pending tasks.
- Blockers.
- Required user actions.

## 25. Suggested project structure

pixelmerch/
  public/
    branding/
    images/
    data/
    templates/
  src/
    components/
    layouts/
    pages/
      store/
      analytics/
    data/
    hooks/
    context/
    services/
    utils/
    types/
    styles/
  scripts/
  tests/
  docs/
  .github/
    workflows/
  .env.example
  .gitignore
  README.md
  package.json
  vite.config.ts

Adapt this structure if a better architecture is justified.

## 26. Development priorities

Work through the following milestones.

### Milestone 1: Foundation

- Initialise the project.
- Create the design system.
- Create branding.
- Create product data.
- Create routing.
- Create reusable components.

### Milestone 2: Complete storefront

- Homepage.
- Product catalogue.
- Product details.
- Collections.
- Bundles.
- Cart.
- Wishlist.
- Promotional codes.
- Demo checkout.

### Milestone 3: Analytics and hosting readiness

- GA4 integration.
- Consent controls.
- UTM tracking.
- Production build.
- GitHub Pages configuration.
- Storefront testing.

Prioritise these first three milestones so the website can be hosted and actual traffic collection can begin immediately.

### Milestone 4: Historical analytics

- Historical reference datasets.
- Reconstructed synthetic datasets.
- Executive dashboard.
- Funnel analytics.
- Sales analytics.
- Social media analytics.
- Campaign intelligence.

### Milestone 5: Advanced analytics

- Product intelligence.
- Pricing simulator.
- Market intelligence.
- Future projections.
- KPI and KRI monitoring.
- Recommendations.
- Actual data import.

### Milestone 6: Quality assurance

- Visual design review.
- Browser testing.
- Mobile testing.
- Data validation.
- Production build.
- Documentation.
- Deployment readiness.

## 27. Final quality requirements

The website must:

- Look professional.
- Have a consistent brand identity.
- Have working navigation.
- Have working product search and filters.
- Have functional cart and wishlist.
- Have functional promotional codes.
- Have working demonstration checkout.
- Have meaningful interactive dashboards.
- Have correct mathematical calculations.
- Clearly distinguish real, historical, synthetic and projected data.
- Support GA4.
- Support social campaign tracking.
- Support actual data imports.
- Support GitHub Pages.
- Work on mobile and desktop.
- Have no critical console errors.
- Have no broken images.
- Have no non-functional placeholder buttons.
- Have complete documentation.

## 28. Execution instructions

Do not ask me to provide previous CIA files.

Do not ask me for original datasets.

Do not stop because historical transaction-level data is unavailable.

All necessary historical reference figures have been provided in this prompt.

Generate clearly labelled synthetic records where necessary.

Make reasonable implementation decisions independently.

Document all assumptions and limitations.

Ask me only when a genuinely essential credential, external account permission or deployment decision is required.

Actually create the application files, install dependencies, run the development server, inspect the website, execute tests and fix errors.

Do not stop after creating the homepage.

Do not merely return code snippets.

Continue through the development milestones as far as the environment allows.

Keep PROJECT_STATUS.md updated.

At the end, provide:

1. What has been implemented.
2. What remains incomplete.
3. How to run the website.
4. How to preview the website.
5. Actual test results.
6. Known issues.
7. GitHub Pages deployment instructions.
8. GA4 configuration instructions.
9. Required user actions.
10. Recommended next steps.

Begin development now.