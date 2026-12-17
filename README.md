# AI Usage Budget Planner

A local, editable AI token-cost forecast and scenario comparison. No API keys or paid models are required. The initial price values are fictional.

## Quick start
Open `index.html`. Enter whole request/token counts, days (1–31), cached-input share and USD budget. Enter current input, cached-input and output price per million tokens for each scenario. Compare monthly totals, budget headroom and estimated request capacity. Export assumptions and calculations to JSON.

The estimate assumes a stable workload mix and linear token prices. It does not include other billing features such as cache writes, tools, context tiers, subscriptions, storage, taxes or discounts. Verify prices and invoices independently.

## Version 0.2.0

Added estimated token cost per 1,000 requests to the scenario comparison and JSON export. It uses the same assumed token mix and rates, including when planned requests are zero. This is a modeled unit cost, not a provider quote.


## Tests
Run `node test.js` using Node.js 18 or newer. This checks the underlying logic, not the complete browser interface.

Browser and device-specific checks remain manual.

## Contributing
Open an issue with an expected result and a synthetic reproducible example. Contributions should include regression tests; never include private data or credentials.

## License
MIT — see LICENSE.
