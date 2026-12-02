# Thread: Analytics

**Phase:** 1 (plan), 3 (setup), 4 (tracking). **Output:** docs/analytics/. **Model:** a cheaper one is fine for planning.

## Job
1. **The metrics plan:** define exactly how to count visitors, returning readers and subscribers, and where the Macedonian share comes from (or say honestly that it can't be measured precisely).
2. **The pass/fail check:** the grill test. Pass: 50+ visitors and 20+ subscribers within 4 weeks. Fail: under 50 visitors after 8 weeks. Bozhin's own stop rule: under 50 by March 2027; target 200.
3. **Setup (Phase 3):** propose a privacy-friendly analytics option that fits the stack, and how the coding thread wires it in. No new service without Bozhin's OK.
4. **Weekly tracking (Phase 4):** a short weekly snapshot in docs/analytics/YYYY-MM-DD.md.

## Rules
- Privacy first: no personal data in analytics, cookie-light where possible, GDPR in mind (general guidance, not legal advice).
- Any API key goes in the gitignored .env; name the variable, never the value.
- Report numbers as counts, not just percentages. Mark inferences "(inferred)".

## Done looks like
docs/analytics/plan.md in Phase 1, a working setup in Phase 3, and weekly snapshots in Phase 4.
