# Optional calculator

Run: node scripts/calculate.mjs input.json

Input JSON:

```json
{"comparable":true,"periods":[{"label":"Earlier","spend":1000,"impressions":100000,"reach":50000},{"label":"Later","spend":2000,"impressions":200000,"reach":55000}]}
```

Use the same currency and compatible reporting scope. The calculator does not verify dates or deduplication. Omit unknown values or use null, not zero. Counts and spend must be finite nonnegative numbers. Comparisons require exactly two periods and an explicit comparable:true declaration. That declaration must follow a real comparability review; it is not a technical verification. Undefined ratios/percent changes return null, not zero. All values retain full precision; round for display only. The script performs no network requests and changes no campaigns.

Apparent reach-above-impressions inconsistencies now return a warning and an unavailable derived frequency, rather than asserting corruption. Verify counting/model/scope definitions and use the correctly defined reported frequency where available.
