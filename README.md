# Gulf Gratuity Calculator

Free, private calculator for **end-of-service gratuity** in the **UAE** and **Oman**, in English and Arabic.

**Live demo:** https://itsmefaijas.github.io/gulf-gratuity-calculator/

- Shows each part of the calculation and the law it comes from
- UAE: Federal Decree-Law No. 33 of 2021, Article 51
- Oman (non-Omani employees): Royal Decree 53/2023, with service before 31 July 2023 under the old law (Royal Decree 35/2003)
- Handles unpaid absence, part years, the UAE two-year cap, and the Oman old/new law split
- Runs fully in the browser. Nothing is sent to a server
- **Final settlement estimate**: add unused leave, notice pay, pending salary and deductions to see the full amount for your last day
- **Length of service** in years, months and days
- **If you stay longer**: the gratuity for leaving 1, 2 or 3 years later
- **Share link**: copy a link that opens with the same numbers filled in
- **CSV download** of the breakdown, plus print and copy summary
- Remembers your last inputs on this device, dark mode, mobile friendly

## The rules

| | UAE | Oman (non-Omani) |
|---|---|---|
| Minimum service | 1 year | None under the new law; 1 year for the old-law part |
| Rate | 21 days per year for the first 5 years, 30 days after | 1 month per year (from 31 Jul 2023); before that 15 days for the first 3 years, 1 month after |
| Wage | Last basic wage | Last basic wage |
| Cap | 2 years of wage | None |

Daily wage is basic ÷ 30 by default. For the UAE you can switch to basic × 12 ÷ 365.

This is an estimate, not legal advice.

## Run locally

Open `index.html` in a browser. No build step.

## Tests

```bash
node --test
```

The calculation logic (`calculate`, `settlement`, `tenure`, `projection`) lives in `gratuity.js` and has no DOM code, so it can be reused in other projects.

## License

MIT © Faijas · AutoTechServe
