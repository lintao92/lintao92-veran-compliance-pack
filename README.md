# VERAN Compliance Checklist Pack (Community Contribution)

Open-source, deterministic guardrails for insurance/wealth advisor agents on the agentic web.
Educational demo — not financial advice, not a substitute for a licensed advisor or legal review.

## Contents
- `claims-lexicon.json` — guaranteed-return / absolute-claim patterns (zh/en) with rewrite suggestions
- `suitability-schema.json` — JSON Schema for profile inputs + deterministic ratio rules
- `scan.mjs` — reference implementation (zero dependencies, Node 18+ / browser)
- `checklist.md` — human review checklist before approving advisor output
- `tests/scan.test.mjs` — run: `node tests/scan.test.mjs`

## Design principles
1. Deterministic gate first: a wordlist scan the model cannot talk its way around.
2. Semantic review second: pressure tactics and missing risk disclosure need judgment.
3. Whitelist, never blacklist, for any data leaving the page (sly_data default-deny).
4. Write actions require confirmation; irreversible actions (orders, lead capture) do not exist.

License: MIT.
