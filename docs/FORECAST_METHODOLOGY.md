# Projection methodology

The projection model describes what would happen if the chosen traffic, behaviour and margin assumptions held for 3, 6 or 12 months. All outputs carry the **Projected Data** classification. Three editable scenarios allow an analyst to explore a range of business conditions.

| Monthly assumption | Pessimistic | Base case | Optimistic |
| --- | ---: | ---: | ---: |
| Starting sessions | 2,000 | 5,000 | 10,000 |
| Traffic growth | 2% | 5% | 8% |
| Product discovery | 25% | 35% | 40% |
| Product → cart | 25% | 35% | 40% |
| Cart → checkout | 45% | 55% | 65% |
| Checkout → completion | 50% | 65% | 75% |
| Average order value | $25 | $35 | $45 |
| Gross margin | 40% | 50% | 55% |
| Marketing and fixed expenses | $200 + $150 | $200 + $150 | $200 + $150 |

Marketing and fixed expense defaults are explicit implementation assumptions. Enter applicable monthly amounts when using the model.

For month number **m**, sessions equal starting sessions × (1 + traffic growth)^(m − 1). Expected orders equal sessions multiplied by the four sequential progression probabilities. Revenue equals expected orders × average order value. Gross profit equals revenue × gross margin. Estimated monthly operating result equals gross profit less monthly marketing and fixed expenses. Cumulative revenue sums all modelled months to date.

Monthly break-even orders equal the ceiling of monthly expenses divided by gross profit per order, where that gross profit is positive. The scenario comparison identifies the first month with a nonnegative monthly operating result. Recovering previous months' losses would require a separate cumulative operating-result calculation.

The default base-case first month yields 218.96875 expected orders, $7,663.91 projected revenue, $3,831.95 gross profit and $3,481.95 operating result. Fractional expected orders retain information in arithmetic. Round presentation values after computing the output.

Funnel stages here are conditional scenario probabilities applied to sessions. The historical configured funnel used users. Traffic growth compounds at a constant monthly rate, with no seasonality, refund shocks, capacity constraints, organic spillovers or estimated price elasticity. No prediction intervals or fitted time-series parameters are available. Export assumptions alongside results and identify the scenario and horizon in the assignment.
