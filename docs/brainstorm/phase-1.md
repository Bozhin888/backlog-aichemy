# Brainstorm, Phase 1

Status: **done**. All Phase 1 brainstorm items chosen by Bozhin (2026-11-22). Ready for the Product lead to log and for Design.

## Summary of Bozhin's choices
- **Name [BOZHIN]: Backlog AIchemy** (the "AI" inside "AIchemy" is the point). Weekly issues are called **Loot Drops** (#1, #2...).
- **Screens [BOZHIN]:** Home/Feed, Issue (Loot Drop), Recipe Library, Recipe, "What's bugging you?" + subscribe block everywhere.
- **First-visit goal [BOZHIN]:** open a recipe, stay as long as possible.
- **Scope [BOZHIN]:** OK "for now" (section 2).
- **Tools [BOZHIN]:** ChatGPT, Claude, Jira/Rovo.
- **Look [BOZHIN]:** smooth, 3D-ish, nerdy Minecraft-ish (original voxel style, see section 3).
- **Local layer [BOZHIN] yes:** a "From the MK scene" block in each Loot Drop (local events + one guest recipe from a local PM); guest tag in the library.
- **Free vs paid [BOZHIN] yes:** everything free during the 4-week test.
Bozhin's choices are marked **[BOZHIN]**, Claude's suggestions **[CLAUDE]**, inferences "(inferred)".

## Inputs
- Product lead draft: docs/product/scope.md (Feed, Issue, Library, Recipe, Subscribe)
- Research: docs/research/q2-top-pm-tasks.md (10 recipes), q3-tools.md (tools), Q1/Q4/Q5 (local layer)

## Bozhin's answers (2026-11-22)
- **[BOZHIN]** Keep the five screens: the feed, one issue, the Recipe Library, one recipe, "What's bugging you?". Open to swaps if Claude thinks they're needed.
- **[BOZHIN]** First visitors should **open a recipe** and **stay on the platform as long as possible**.
- **[BOZHIN]** Design: smooth, a bit 3D, with a nerdy Minecraft-ish look.

## 1. The 5 core screens
**[CLAUDE] No swaps.** A separate subscribe page and a separate local page would both be thin. Subscribe works better as a block on every screen, and the local content lives inside each issue (an empty "local" page in week 1 would hurt more than help). Bozhin's goal (open a recipe, stay long) changes two things: the home screen leads with recipes, and every screen ends in a "next recipe" path so there's no dead end.

| # | Screen | Purpose | Main content | The one action |
|---|---|---|---|---|
| 1 | **Home / Feed** | Where LinkedIn links land | Hero row "Start here": 3 recipes; then the latest issue; then past issues | Open a recipe |
| 2 | **Issue** | One weekly issue | 5–7 AI changes, each "what this changes for your job" in 2 lines and linked to the recipe it affects; "From the MK scene" block (local events + guest recipe) | Open the linked recipe |
| 3 | **Recipe Library** | Find a workflow for your task | 10 recipe cards, filter by role (product / project), task, and tool; "guest" tag for local recipes | Open a recipe |
| 4 | **Recipe** | One tested workflow (the heart) | Inputs → tool → steps → output; prompt to copy; "last updated because..." link to the issue; "next recipe" and 2 related recipes | Copy the prompt |
| 5 | **What's bugging you?** | Collect real pains | Short form: role, pain, tools you use, email (optional). Answered by hand in a later issue | Send the pain |
| all | **Subscribe block** | Pass/fail metric | Email field at the bottom of every screen, and after "copy prompt" on a recipe | Subscribe |

## 2. MVP scope (4-week test)
**[BOZHIN] OK "for now" (2026-11-22)** on the scope below:
- **In:** the 5 screens; 4 weekly issues; 10 recipes (Research list: PRD draft, stakeholder update, interview synthesis, prototype from PRD, risk register, weekly status report, sprint plan, competitive brief, feedback analysis, meeting notes to actions); 3 tools (ChatGPT, Claude or Gemini, Jira/Rovo); subscribe block; "What's bugging you?" as a simple form answered by hand; one local item per issue.
- **Waits:** skills pack, tool radar, accounts/logins, payments, any AI-generated personal playbook (that drifts into "a tool").
- **[BOZHIN] Tools: ChatGPT, Claude, Jira/Rovo.** Claude chosen over Gemini (Research: Claude is 2nd for PMs globally; Gemini has 25% local share vs Claude 1.9%, so Claude is a bet on being the local guide for it).

## 3. Design direction (for the Design thread)
**[BOZHIN]** smooth, 3D-ish, nerdy Minecraft-ish. **[CLAUDE]** suggestions:
- **The recipe as a crafting recipe.** Each recipe shows its inputs (notes, Jira ticket, transcript) as blocks going into a tool, producing an output (PRD, status report). It fits the "recipe" idea and is the most memorable bit.
- Voxel / isometric block icons for each task and tool, soft shadows and smooth motion so it reads as modern rather than retro.
- Pixel font only for headings and labels; a clean readable font for body text (recipes are long reads).
- Small "XP" touches that serve the "stay long" goal: recipes tried, a "level up your workflow" next-recipe card (inferred, keep light).
- Make it an original voxel style: no Minecraft names, textures, fonts or characters (Mojang/Microsoft IP).

## 4. Local layer
**[CLAUDE]** From Research (Q1, Q4, Q5): a weekly local events section plus one recipe per issue from a local guest PM. No regular Skopje product meetup exists. About 1,000 tech PMs in North Macedonia is an inferred estimate. On screen: the "From the MK scene" block in each issue and a "guest" tag in the library. **[BOZHIN] yes (11:48 PM).**

## 5. Name
**[BOZHIN] brief:** crafty, trendy, out of the box, easy to remember; not dry or too professional.

**[CLAUDE] options** (clash check = one web search each, 2026-11-22; domains NOT checked, DNS lookups are blocked from here):
| # | Name | Why | Clash found |
|---|---|---|---|
| 1 | **Sprintcraft** | Sprint (PM work) + craft (recipes, voxel look) | None for a product; only Minecraft "sprint" mods |
| 2 | **Patch Notes** (for PMs) | Gamer word for "what changed"; the weekly issue *is* patch notes for your job | Generic term, no PM newsletter found; hard to own in search |
| 3 | **PM Loot** | Weekly "loot drop" of recipes; nerdy, short | None found |
| 4 | Craftlog | Craft + backlog | "Craftlog Maker" iOS app (crafting hobby, other field) |
| 5 | Sprintsmith | A smith forges tools for your sprint | None found |
| 6 | Backlog Alchemy | Turns messy inputs into gold outputs | None found; long |
| 7 | Promptsmith | Crafted prompts | Not searched; likely used by prompt tools (inferred) |
| 8 | Recipe Block | Recipes as blocks | Not searched |
| 9 | CraftedPM | Plain, clear | Not searched; a bit dry |
| 10 | Prompt & Pickaxe | Mining for workflows | Pickaxe (pickaxe.co) is an AI builder: clash |
| 11 | Shipcraft | Ship = PM slang | Taken in shipping/maritime; weak search |
| 12 | Level Up PM | Gaming + career | Not searched; generic |
| 13 | The Crafting Table | Exactly the recipe metaphor | Too close to Minecraft's own term (IP risk) |

**[CLAUDE] shortlist:** 1. **Sprintcraft** (recommended: ownable, covers both product and project managers, fits the look). 2. **PM Loot** (most fun, weekly "drop" works on LinkedIn). 3. **Patch Notes** (best story, weakest to own; could be the name of the weekly issue inside Sprintcraft).

Couldn't check: domain availability, trademarks, social handles, Macedonian meaning or pronunciation.

## 6. Free vs paid at launch
**[BOZHIN] yes (11:48 PM):** everything free during the test.

### Round 2 (2026-11-22, 11:38 PM)
**[BOZHIN]** Likes **PM Loot** a lot, but wants **AI in the name**.

**[CLAUDE] variants** (clash check: one web search each; "PM Loot" only hits gaming loot addons; several AI products are already called plain "Loot" on Product Hunt, so "AI Loot" alone is weak):
| Name | How it reads | Note |
|---|---|---|
| **PM Loot AI** (recommended) | Brand "PM Loot", AI as the suffix; domain idea pmloot.ai | Keeps the name he likes; AI is clear but not clunky |
| AI Loot for PMs | Leads with AI | "Loot" alone is taken by AI tools; harder to own |
| PM AI Loot | All three words | Clunky to say |
| Loot Drop AI | Weekly "drop" | Loses "PM", so less clear who it's for |
| PMLoot.ai (domain as name) | AI via the .ai ending | Only works if the domain is free |

Suggested tagline (inferred): "Weekly AI loot for product and project managers." Weekly issues as "Loot Drop #1, #2..." (or "Patch Notes").

### Round 3 (2026-11-22, 11:39 PM)
**[BOZHIN]** Also likes **Backlog Alchemy**: "very interesting".

**[CLAUDE] view:**
- Exact name: no product found (one search). "Alchemy" alone is crowded (Alchemy the web3 company, several AI tools and "AI Alchemy" projects).
- AI in the name: write it **Backlog AIchemy**. The AI sits inside the word. Risk: in some fonts "AI" and "Al" look the same, so the design must make the "AI" visible (colour or weight).
- For: memorable, tells the recipe story (messy inputs in, gold outputs out), fits a potion/crafting visual.
- Against: "backlog" speaks to product and agile people more than to project managers; longer; the brand is "magic" rather than "loot/gaming".
- Option: one as the brand, the other inside it. E.g. **PM Loot AI** as the brand with the Recipe Library called "Backlog Alchemy", or **Backlog AIchemy** as the brand with weekly issues called "Loot Drops".

**[BOZHIN] Decision (2026-11-22, 11:40 PM): Backlog AIchemy** as the brand, weekly issues called **Loot Drops**. Design must make the "AI" in "AIchemy" visible (colour or weight). Domain and trademark still unchecked.

### Round 4: one word? (2026-11-22, 11:44 PM)
**[BOZHIN]** Asked whether a one-word name would be better, and which.
**[CLAUDE]** (one web search each):
| One-word option | Clash found |
|---|---|
| AIchemy | Taken: AIchemy, a UK research hub (aichemy.ac.uk); plus many "Alchemy AI" products |
| AIchemist | Crowded: theaialchemist (G2, Substack), AIchemist on CB Insights, Alchemist AI crypto token |
| PMchemy | No clash; but loses the AI, and it's hard to say |
| BacklogAIchemy (written as one word) | Same as Backlog AIchemy: no clash |
Recommendation: keep **Backlog AIchemy**. "Backlog" is what makes it ownable. Write it as one word (BacklogAIchemy) in the logo, domain and handles if a one-word feel is wanted.
**[BOZHIN] Decision (11:46 PM): keep two words, "Backlog AIchemy".**
