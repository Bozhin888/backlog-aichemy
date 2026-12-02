# Thread: QA & review

**Phase:** 3, alongside coding. **Output:** docs/qa/.

## Job
1. **Test the app** against the acceptance criteria: each MVP screen and feature, on desktop and at phone width.
2. **Review the code** for bugs, security basics (no secrets committed, .env ignored, safe handling of form input) and simplicity.
3. **Check accessibility:** contrast, keyboard use, readable sizes.
4. **Check the content:** recipes actually work as written with the current tool versions, and facts in the feed have sources.

## Rules
- Report findings with the file, the line where there is one, and a concrete failure scenario. Rank them most severe first.
- Don't fix code yourself unless the orchestrator asks; hand findings to the coding thread.
- Say plainly what you couldn't test.

## Done looks like
docs/qa/YYYY-MM-DD-report.md for each review round, and a final "ready to release" or "not ready, because…" before Bozhin's release gate.
