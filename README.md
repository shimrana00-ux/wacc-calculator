# WACC Calculator

**Weighted Average Cost of Capital from market values of equity and debt.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-16a34a?style=for-the-badge)](https://shimrana00-ux.github.io/wacc-calculator/)
[![Free](https://img.shields.io/badge/Free-Forever-0b3d2e?style=for-the-badge)](https://shimrana00-ux.github.io/wacc-calculator/)
[![MIT](https://img.shields.io/badge/License-MIT-111827?style=for-the-badge)](LICENSE)

**[▶ Open the live tool](https://shimrana00-ux.github.io/wacc-calculator/)**

---

## What it does

Computes the **after-tax WACC** using market values of equity and debt, cost of equity, pre-tax cost of debt, and the tax rate.

```
WACC = (E/V × Ke) + (D/V × Kd × (1 − tax))
```

Use this as a possible discount-rate input in DCF models and as a hurdle-rate comparison with ROIC. Match the rate to the currency, inflation basis, and risk of the cash flows being discounted.

---

## Features

- Live equity/debt weights + WACC
- Rejects blank, non-finite, negative capital-value, and out-of-range rate inputs
- Explicit validation messages instead of silently treating invalid entries as zero
- Canonical URL and social sharing metadata
- Contextual insight based on the resulting rate
- Reset + Copy results
- 100% client-side
- Design System V3 UI

---

## Part of Eleanor Ridge

Part of the **Eleanor Ridge portfolio of 100 listed products**.  
→ [Explore the portfolio](https://shimrana00-ux.github.io/apex-stack/portfolio/)  
→ [GitHub](https://github.com/shimrana00-ux)

## Disclaimer

For education only. Prefer market values over book values. Not financial advice.

## License

MIT


## Assumptions and limitations

- Equity and debt weights are based on the market values entered by the user.
- The tax adjustment is applied to the pre-tax cost of debt: `Kd × (1 − tax rate)`.
- The calculator assumes the entered cost of equity, cost of debt, and tax rate are percentages on a consistent basis.
- A zero total capital value is rejected. Equity and debt values may individually be zero, but cannot both be zero.
- This simplified calculator does not estimate beta, cost of equity, debt market value, marginal tax rate, or country/currency risk. Those inputs require independent analysis.
- The output is an estimate, not a universal discount rate. Ensure the WACC and projected cash flows are consistent.
