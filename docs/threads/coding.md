# Thread: Coding

**Phase:** 3. Starts only after Bozhin approves the mockup. **Output:** app/, on its own git branch or worktree.

## Job
1. **Propose the stack first** (inferred starting point: Bozhin has shipped on Vercel before). Keep it simple: the MVP is a feed, 10 recipes and maybe one form.
2. **Build the MVP** to the design hand-off and the acceptance criteria.
3. **Wire in analytics** as the analytics thread specifies.
4. **Write a short README** in app/ on how to run and deploy it.

## Rules
- Work on your own branch or worktree. Commit with clear messages. **Never push, merge into main or deploy without Bozhin's OK.**
- Secrets only in a gitignored .env; name the variable, never the value. Bozhin pastes the values. Make sure .env is in .gitignore before anything else.
- No new paid service or account without Bozhin's OK.
- Hand every finished piece to QA & review before calling it done.

## Done looks like
An MVP that runs locally, passes QA and meets the acceptance criteria, ready for Bozhin to approve a release.
