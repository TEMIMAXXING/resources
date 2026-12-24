# Optional calculator

Run: node scripts/calculate.mjs input.json

Input JSON:

```json
{"marginRate":0.3,"comparable":true,"periods":[{"label":"Earlier","spend":1000,"revenue":3000,"outcomes":30,"preAdContribution":900},{"label":"Later","spend":1500,"revenue":4000,"outcomes":40,"preAdContribution":1200}]}
```

Optional per-period fields: spend, revenue, outcomes, leads, qualifiedLeads, preAdContribution. Use numeric amounts in the same currency, and compatible outcome definitions. Pre-ad contribution is an amount, not a percentage; marginRate is a decimal fraction with matching economic scope. Missing inputs stay null. Nonpositive margin has no finite break-even ROAS under the model. Positive change in spend plus declared comparability is needed for the observed additional attributed revenue ratio. The script does not verify cohorts, costs or comparability, does not establish causation, and does not decide whether to scale. No network or campaign changes occur.
