# Scale Signal

A reusable marketing skill by **TEMIMAXXING**.

Assess a paid-media scaling decision using margin, qualified outcomes, delivery changes and comparable cohorts; recommend hold, limited test, investigate or reduce without universal budget rules.

## Use in ChatGPT or Claude
1. Open [SKILL.md](SKILL.md), download/attach it or paste the complete contents in a new conversation.
2. Say: **Use these Scale Signal instructions for my request.**
3. Supply what you have. Start with [a ready-made prompt](STARTER-PROMPT.md) or use the [optional brief](INPUT-TEMPLATE.md).

It accepts incomplete requests, asks focused questions when needed and follows requests for shorter outputs. No particular paid connector or native skill installation is needed for text-based use. Upload and browsing support vary by interface; pasting is the fallback. A GitHub URL is not proof the assistant has read the file.

For skill-capable agents, ask your agent to install this folder through its supported installation method and confirm where it installed it. Attaching instructions in a conversation is different from native installation.

## Review status
Instructions and package structure reviewed; fresh ChatGPT/Claude runtime comparisons have not been performed for this package. Better performance than an ordinary prompt has not been established. Review factual claims before publishing or acting on advice.

## Detailed help and examples

- [Diagnosis guide](DIAGNOSIS-GUIDE.md): targeted failure cases and repairs.
- [Worked examples](WORKED-EXAMPLES.md): original hypothetical examples, not claimed test outputs.

For deeper reviews, attach these alongside SKILL.md or paste their relevant sections. The core works without them.

## Optional arithmetic helper

If Node is available, run `node scripts/calculate.mjs input.json`. See [CALCULATOR.md](CALCULATOR.md) for the input schema. It performs arithmetic only, not campaign diagnosis. In ordinary ChatGPT or Claude chat, the formulas in SKILL.md remain available without running code.

The helper functions passed arithmetic edge-case checks. This does not establish model reasoning quality or campaign outcomes.

## Sources and input coverage

Read [Evidence foundations](EVIDENCE.md) for primary-source guidance, its scope, and the rules incorporated into the skill. [The input template](INPUT-TEMPLATE.md) now explains why each field matters and when to supply it. Start with the minimum; deeper fields are optional until the decision needs them.
