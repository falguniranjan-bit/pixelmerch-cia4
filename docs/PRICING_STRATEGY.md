# Pricing strategy

PixelMerch uses an entry-price notebook, mid-price everyday items and a higher-priced hoodie and backpack for its academic catalogue. Prices and cost assumptions below are in USD. Listed gross profit excludes shipping, payment fees, marketing and overhead.

| Proposed product | Price | Assumed unit cost | Gross profit per unit |
| --- | ---: | ---: | ---: |
| Pixel Essential Tee | 19.99 | 8.00 | 11.99 |
| Pixel Comfort Hoodie | 49.99 | 25.00 | 24.99 |
| Pixel Hydro Bottle | 16.99 | 7.00 | 9.99 |
| Pixel Daily Mug | 12.99 | 5.00 | 7.99 |
| Pixel Street Cap | 14.99 | 6.00 | 8.99 |
| Pixel Urban Backpack | 39.99 | 20.00 | 19.99 |
| Pixel Everyday Tote | 9.99 | 4.00 | 5.99 |
| Pixel Focus Notebook | 8.99 | 3.50 | 5.49 |

| Kit and contents | Separate items | Kit price | Savings | Kit cost | Gross profit |
| --- | ---: | ---: | ---: | ---: | ---: |
| Campus Kit — tee, bottle, notebook | 45.97 | 36.99 | 8.98 (19.53%) | 18.50 | 18.49 |
| Work Essentials — backpack, mug, notebook | 61.97 | 49.99 | 11.98 (19.33%) | 28.50 | 21.49 |
| Weekend Kit — hoodie, cap | 64.98 | 54.99 | 9.99 (15.37%) | 31.00 | 23.99 |

The Work Essentials kit is one cent below the free-shipping threshold. Showing the $4.99 shipping amount before checkout lets customers evaluate the $54.98 delivered total.

## Basket rules

`PIXEL10` and `WORK10` discount eligible individual merchandise by 10%. `CAMPUS15` discounts eligible individual merchandise by 15%. One code applies per cart. Kits already include their savings. Compute the discount on the eligible subtotal, round once to integer cents, then determine shipping on all merchandise after discount. A merchandise total of at least $50 qualifies for free simulated shipping. The charge on a non-empty cart below $50 is $4.99. Taxes collected are zero.

A Campus Kit and mug total $49.98. PIXEL10 reduces the mug's price by $1.30. Net merchandise is $48.68, simulated shipping is $4.99 and the demo order totals $53.67.

## Simulator

Effective price equals selling price × (1 − discount rate), rounded to cents. Revenue equals effective price × expected units. Deduct cost of goods sold to obtain gross profit. Deduct shipping subsidy per unit, percentage payment fee on the effective price and other variable costs per unit to obtain unit contribution. Contribution profit equals rounded unit contribution × units. Deduct marketing and fixed costs to estimate the operating result.

Gross margin divides gross profit by revenue. Contribution margin divides contribution profit by revenue. With positive unit contribution, break-even units equal the ceiling of (fixed costs + marketing spend) / unit contribution. A nonpositive contribution has no finite break-even under positive expenses. Change one input at a time to understand sensitivity, then save combinations for comparison. Unit volume is an independent assumption.
