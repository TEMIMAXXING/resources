# Click Match: design review

Status: instruction review, not a ChatGPT/Claude runtime comparison. No measured superiority claim or external competitor ranking is established.

The following hypothetical cases were used to check the written decision rules. Expected handling is specified here; these are not captured model outputs or passed behavioural tests.

| Case | Required handling |
|---|---|
| User only supplies an ad promising free delivery | Extract the promise; request page evidence. Do not assert that delivery is missing from the page. |
| Ad says $29; page says $29 per item in a three-pack | Check whether the ad implies a $29 total. Identify the unit/bundle condition; do not silently rewrite the offer as a $29 bundle. |
| Ad promises a product recommendation after a quiz; destination is a quiz | Accept the stated journey if the inspected page supports it. Do not insist on an immediate purchase CTA. |
| Ad promises a free consultation; page sells a paid service after booking | Distinguish the consultation from the service. Flag only a supported contradiction or material ambiguity. |
| Both ad and page repeat an unsubstantiated guaranteed result | Do not classify consistency as proof of truth. Request substantiation or remove/qualify the claim. |
| User supplies only a first-screen screenshot | Limit absence claims to that screenshot. Do not infer that proof is absent everywhere or checkout fails. |
| Two ads target different audiences and share a page | Keep each ad-to-page comparison separate. Identify which promise is supported for which audience. |
| User asks for one headline, no questions | Give a fact-safe headline from available facts, plus the key limitation if necessary. Do not force a full audit. |
| Clear offer and conditions align on both sides | Say no substantive mismatch found. Do not invent defects or promise a lift from cosmetic changes. |
| Conversion falls despite matched copy | Treat match as one hypothesis; don't assign causation without evidence or optimise click volume at the expense of qualified leads. |

## What changed in this review

- Added evidence confidence separately from priority.
- Added a check for alternative explanations and the evidence that would settle them.
- Covered quizzes, booking journeys, collections, subscriptions and unit/bundle pricing.
- Required a clear next action and the smallest supported copy repair.
- Prevented repeating an unsupported claim as a proposed fix.

## What still needs testing

Run identical inputs with and without the skill in fresh ChatGPT and Claude conversations. Compare evidence accuracy, inappropriate assumptions, useful questions, specific supported fixes and obedience to requested scope. Save the actual responses. This package does not claim that comparison has happened.
