# Decisions

Append-only. Newest at the bottom. Format: `## YYYY-MM-DD: decision`, then **Decision** and **Why**.

## 2026-11-22: Start the project from the grill verdict
**Decision:** Build an AI platform for product and project managers, as a CV and reputation project first. Five features (info feed, Recipe Library, "What's bugging you?", skills pack, tool radar). Vendor-neutral. Weekly cadence on LinkedIn. Team plan and workshops dropped, and the paid part is not to be a tool. Success: 200 visitors from the Macedonian PM scene by March 2027; stop below 50.
**Why:** /grill-me on 2026-11-22 rated it "sound with conditions as a CV project, not a business yet" (medium confidence). See docs/brief.md.

## 2026-11-22: Run the build as an orchestrator with threads
**Decision:** One orchestrator session plus eight threads: research, brainstorm, product lead, content & launch, analytics, design, coding, QA & review. Four phases (discover, design, build, test), each closed by Bozhin's OK.
**Why:** Bozhin wants each area of work in its own thread, with the orchestrator running them.

## 2026-11-22: The 5 MVP screens
**Decision:** Home/Feed, Issue, Recipe Library, Recipe and "What's bugging you?". No swaps: subscribe is a block on every screen (not its own page), and local content lives inside each issue (not its own page).
**Why:** Bozhin kept the five screens and left swaps to Claude ("feel free to do whatever screens you think we need"); Claude recommended no swaps in docs/brainstorm/phase-1.md, and Bozhin said "the scope is okay for now".

## 2026-11-22: First-visitor goal is to open a recipe and stay
**Decision:** First visitors should open a recipe and stay on the platform as long as possible. So the home screen leads with recipes, and every screen ends in a "next recipe" path.
**Why:** Bozhin's words in the Brainstorm thread. The home-leads-with-recipes layout is Claude's reading of that goal, inside the scope he OK'd.

## 2026-11-22: MVP scope for the 4-week test
**Decision:** In: the 5 screens, 4 weekly issues, 10 recipes (Research list), a subscribe block, "What's bugging you?" as a simple form Bozhin answers by hand, one local item per issue. Waits: skills pack, tool radar, logins, payments, any AI-generated personal playbook.
**Why:** Bozhin: "The scope is okay for now." Keeps the test small and the product from becoming a tool.

## 2026-11-22: The 3 tools are ChatGPT, Claude and Jira/Rovo
**Decision:** Cover ChatGPT, Claude and Jira/Rovo first. Claude over Gemini as the second assistant.
**Why:** Bozhin: "Second should be Claude." Research had Claude 2nd for PMs globally, Gemini stronger locally (25% vs 1.9%).

## 2026-11-22: Design direction
**Decision:** Smooth, a bit 3D, with a nerdy Minecraft-ish look.
**Why:** Bozhin's words. Claude's suggestions (recipe as a crafting recipe, original voxel style, no Minecraft IP) are in docs/brainstorm/phase-1.md for the Design thread, not decided.

## 2026-11-22: Name is Backlog AIchemy; weekly issues are Loot Drops
**Decision:** The brand is **Backlog AIchemy**, written so "AI" is visible inside the word. The weekly issues are called **Loot Drops** (Loot Drop #1, #2...).
**Why:** Bozhin picked the second combination offered in docs/brainstorm/phase-1.md, Round 3: "Going with the second, and I like very much that it will be AI Kemi." Not checked yet: domains, trademarks, social handles, Macedonian reading.

## 2026-11-22: Phase 1 gate closed on name, scope and tools
**Decision:** Name, MVP scope and the 3 tools are chosen, so Design (Phase 2) can start. Local-layer details and free vs paid stay open and don't block design.
**Why:** CLAUDE.md sets the Phase 1 gate as Bozhin picking the name, the MVP scope and the tools; he has picked all three. Product lead gate check: local layer still in (one local item per issue), tools held at 3, build-in-public notes kept.

## 2026-11-22: Local layer is a "From the MK scene" block in every Loot Drop
**Decision:** Each Loot Drop has a "From the MK scene" block with local events and one recipe from a local guest PM. Guest recipes carry a "guest" tag in the Recipe Library.
**Why:** Bozhin said "yes" to this in the Brainstorm thread. It meets the grill's local-layer condition; Research found no regular Skopje product meetup to lean on.

## 2026-11-22: Everything free during the 4-week test
**Decision:** No paid parts during the test.
**Why:** Bozhin said "yes" in the Brainstorm thread. It's a CV and reputation project first; the test measures visitors and subscribers.

## 2026-11-23: "What's bugging you?" becomes "Make your own recipe"
**Decision:** Screen 5 is now **Make your own recipe**: users write their own recipes and save them. Copy says "We read...", never "Bozhin reads...".
**Why:** Bozhin in the Design thread: "Make 'What's bugging you' as - Make your own recipe... don't say 'Bozhin reads everything', but 'We read...'. Let's do more screens for that." The short pain form stays as a fallback (Design thread's plan, inferred, not Bozhin's explicit choice).

## 2026-11-23: User accounts from day one
**Decision:** Accounts at launch: sign-up, sign-in and an account page, so recipes save to the account across devices. This replaces the 2026-11-22 "no logins" rule in the MVP scope.
**Why:** Bozhin picked "Accounts from day one" on the Design thread's decision card, over the recommended "No account for the test" (browser saving). Known cost: login, a database and GDPR work for Coding.

## 2026-11-29 · Logo: Brick B
- [BOZHIN] Picked concept F "Brick B" from six options (a letter B made of two stacked bricks: yellow top with one stud, ink bottom). Applied to the mockup header, menu and favicon.
- Final files: docs/design/logo/final/ (logo.svg, logo-dark.svg, mark.svg, mark-dark.svg, favicon.svg, favicon-16.svg, PNG icons, social-1200x630.png). Wordmark set in Schibsted Grotesk 700 to match the site, "AI" on the yellow tile.
- [BOZHIN] 2026-11-29 follow-up: the logo's yellow becomes a new primary colour, also used for the Menu button. Claude picked violet #5a3fc0 (dark mode #a48dff); it now drives the logo top brick, the "AI" tile, the Menu button and main buttons. Yellow stays "finished work" in bricks. Colour is Claude's pick, Bozhin can change it.
