# Design hand-off for Coding (v3 draft, waits on Bozhin's mockup approval)

Mockup: https://claude.ai/artifact/RcM4hm2EYtwRktpBQkxsed · source `docs/design/mockup.html` (plain HTML/CSS/JS, tokens in `:root`). Direction: `docs/design/direction.md`.

## Screens and routes (as mocked)
| Screen | Mockup route | Main action |
|---|---|---|
| Home / Feed | `#feed` | Open a recipe ("Start here" row of 3) |
| Loot Drop (issue) | `#drop-1` | Open the linked recipe |
| Recipe Library | `#recipes` | Filter, open a recipe |
| Recipe | `#recipe-<slug>` | Copy the prompt |
| Make your own recipe | `#make`, `#make-<id>` (edit) | Save recipe (needs account) |
| My recipes | `#mine` | Open, edit, delete own recipes |
| Own recipe | `#mine-<id>` | Copy prompt, Send to us |
| Sent | `#sent` | Confirmation after Send to us |
| Sign in / Create account | `#signin`, `#reset` | Create account (email+password or Google) |
| Account | `#account` | Edit profile, newsletter toggle, request data, delete account, sign out |

Real app should use clean paths (`/`, `/drops/1`, `/recipes`, `/recipes/<slug>`, `/bugging`) so LinkedIn links are shareable.

## Components
- **Header (sticky):** logo (two bricks + wordmark, "AI" on a yellow tile), links Recipes / Loot Drops / What's bugging you? (hidden under 820px), yellow **Menu** brick button.
- **Menu (full screen dialog):** 5 brick links (Home, Recipes, Loot Drops, What's bugging you?, Subscribe) fall and stack Tetris style; Close button, Esc closes, focus moves to Close; "You've tried N of 10 recipes" line.
- **Hero scene:** input bricks drop on a baseplate, "+ AI" brick snaps on, PRD card pops out; 7s loop; has a text alternative.
- **How it works:** 3 cards Gather / Snap / Ship.
- **Brick:** the base element (colour = role: blue/green/orange inputs, red tool, yellow output).
- **Recipe card:** mini brick equation (2 inputs + = output), title, chips (tools, minutes, "Guest · MK").
- **Drop card / past drop row.**
- **News page:** header "AI news for PMs" + Loot Drop #N, date, headline. Section 1 **News** with a Global / North Macedonia segmented switch (counts). Global item: headline, "Why it matters", source. MK item: type brick (Meetup, Conference, Workshop, Guest recipe), place · date, one line, sign-up or guest-recipe link. Section 2 **Functionalities** with category chips (All, New features, Tool updates, Pricing & plans, Tips & tricks), single-select, empty state "Nothing in this category this week".
- **Drop item:** category brick, role tag, headline, "For your job" line (max 2 lines), recipe link, source link.
- **Build strip:** input bricks + tool brick = output brick; drops in once, "Build it again" replays.
- **Tool tabs:** only tools the recipe supports; prompt text changes per tool.
- **"Better tool" note:** vendor-neutral hint where another tool does part of the job better.
- **Steps:** numbered list (order matters).
- **Prompt box:** mono text, Copy button, copy toast; clipboard fallback selects the text.
- **"Last updated ... because of Loot Drop #N" line.**
- **Next recipe card** ("Level up") + 2 related cards.
- **Filter chips:** role, task, tool; combinable; toggle off by tapping again.
- **Subscribe block:** email + button, consent line, privacy link. Second, highlighted copy after "Copy prompt".
- **Pain form:** role (radio), pain (required textarea), tools (checkboxes), optional email + "not added to the newsletter" hint.
- **Buttons:** primary gold block, ghost block. All touch targets 44px+.

## States (all visible via the mockup's State menu)
| Where | Loading | Empty | Error |
|---|---|---|---|
| Feed drops | 2 skeleton blocks | "First Loot Drop lands Monday" | "Couldn't load the Loot Drops" + Try again |
| Loot Drop | skeletons | n/a | error + Try again + next recipe |
| Library | 3 skeletons | "No recipe matches these filters" + Clear filters / Ask for a recipe (also on a real empty filter result) | error + Try again |
| Recipe | n/a | unknown slug: "This recipe moved" + Browse all | n/a |
| Subscribe | n/a | n/a | invalid email, already subscribed, send failed (email kept); success |
| Pain form | n/a | pain missing message | bad email; send failed, text kept; success |

## Measurement hooks (from acceptance criteria)
Recipe opens, prompt copies (with tool), subscribe submits/results, pain submits, pages per visit, LinkedIn referrer/UTM.

## Not decided / placeholders
- All drop items are marked **[Sample]**; MK events and guest PM are **[placeholders]**.
- Recipe steps and prompts are draft text except the PRD recipe; Research/Content own the real ones.
- "Tried" count stored in localStorage only (no login).
- Layout: website first, 1120px container; recipe page has steps left, sticky prompt right; stacks to one column on phones.

## v3: accounts and own recipes
- **Auth:** email + password (8+ chars) and "Continue with Google". States: bad email, short password, email already registered (link to sign in), wrong password, server error, password reset sent.
- **Save while signed out:** the builder button reads "Sign in to save"; the draft is kept, and after sign-in/sign-up it saves automatically and opens the recipe.
- **Own recipe data:** id, name, pieces (max 4), tool (chatgpt/claude/rovo/other), finished work, steps[], prompt, sent (bool), credit name, email, updated.
- **Builder validation:** name, at least 1 piece, tool and finished work are required.
- **Send to us:** optional at save or later from the recipe; optional credit name and email. Error keeps the recipe saved.
- **Delete:** two-tap inline confirm for recipes and the account (no browser dialogs).
- **GDPR (inferred):** request my data, delete account and recipes, consent line on sign-up, newsletter opt-in unticked by default.
- **Header:** "Sign in" link when signed out, avatar initial linking to Account when signed in.

## v9: theme
- **Theme toggle:** 44px sun/moon button in the header (in the menu under 430px). Sets `data-theme` on `<html>`, remembered per browser; default follows the device setting.
- **Section bands:** one token `--band` on alternating homepage sections (no pattern), plus `--sb-bg`/`--sb-fg` for the subscribe band; defined for light and dark.

## v14: search
- **Home search card** under the hero: search input (54px, icon, Search button) + popular chips.
- **Search results** route `#search-<slug>` (real app: `/search?q=`). Header band with the query and the search box again; "N results"; jump chips Recipes / News / Functionalities / Your recipes with counts.
- Sections: Recipes grid (empty: "No tested recipe for “q” yet" + Browse all); News | Functionalities columns (empty per column: "No news about “q” yet" + See all news); Your recipes (signed in with matches: own recipe cards; no match: make-offer card; signed out: sign-in prompt + make offer).
- **Make offer** prefills the builder's name and finished work with the query.
- States: loading (3 skeletons), error ("Search isn't working right now" + Try again). Empty query shows popular chips.
- Measurement (inferred): search submits, query text, results count, zero-result queries (these feed new recipe ideas), make-offer clicks.
