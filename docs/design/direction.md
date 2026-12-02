# Design direction: Backlog AIchemy (v2, 2026-11-23)

Status: **draft for Bozhin's review.** v1 (dark pixel "night lab") is in `archive/`.

Mockup: https://claude.ai/artifact/RcM4hm2EYtwRktpBQkxsed (private) · source `docs/design/mockup.html`

## Bozhin's feedback on v1 (2026-11-23)
- [BOZHIN] Pixel font is hard to read. Much less nerdy, more like toy bricks (Lego-like).
- [BOZHIN] Light theme first, website first.
- [BOZHIN] Homepage: less text, more story, so a visitor understands at once what is what.
- [BOZHIN] Menu opens with a brick/Tetris animation. Story: a PM gathers each piece of the puzzle to create work.

## The idea in one line
A PM gathers pieces (notes, tickets, calls), AI snaps them together, finished work comes out.

## Colour (light first, dark follows the device setting)
| Token | Light | Meaning |
|---|---|---|
| bg / surface | #f5f6fa / #ffffff | clean desk |
| ink / muted | #171a2b / #555b74 | text (AA) |
| blue, green, orange | #2f6feb, #22a565, #f08a24 | **your pieces** (inputs) |
| red | #e2483d | **the AI tool** |
| yellow | #f6c12e | **finished work** |
| primary (violet) | #5a3fc0 (dark mode #a48dff) | **brand**: logo top brick, "AI" tile, Menu button, main buttons (2026-11-29) |

## Type (readable, no pixel font)
- Headings: **Bricolage Grotesque** 800 (chunky, friendly).
- Body: **Figtree** 17px. Prompts: **JetBrains Mono**.

## Logo
**Brick B** (2026-11-29): a letter B made of two stacked bricks, violet top with one stud, ink bottom (light in dark mode), + "Backlog **AI**chemy" with "AI" on a violet tile so it never reads "Al". Files in `logo/final/`; concepts in `logo/logo-concepts.html`.

## Bricks
Rounded blocks with studs on top and a darker bottom edge. Used for inputs, tools, outputs, the Menu button and menu items. Generic toy-brick look only: no LEGO name, logo, minifigures or exact brick shapes (IP).

## Motion
- Homepage hero: three input bricks drop and stack, the red "+ AI" brick snaps on, the PRD card pops out. Loops every 7s.
- Menu: each link is a brick that falls from the top and stacks, bottom first, Tetris style.
- Recipe page: inputs + tool = output bricks drop in, "Build it again" replays.
- Everything is still with the reduced-motion setting.

## Homepage story (top to bottom)
1. Hero: "Gather the pieces. AI snaps them into finished work." + animation + 2 buttons.
2. How it works: Gather, Snap, Ship (3 cards, mostly pictures).
3. Start here: 3 recipes, each card shows its bricks (inputs + = output).
4. The Loot Drop: one sentence + latest issue preview.
5. Subscribe band.

## Changes from v1
Bottom tab bar removed (website nav + Menu). XP counter removed from header; a quiet "You've tried N of 10" line sits in the menu.

## Open questions for Bozhin
1. Keep the dark version for people whose device is in dark mode, or light only?
2. Is the hero animation clear enough without reading?

## v3 additions (2026-11-23)
- [BOZHIN] "What's bugging you?" becomes **Make your own recipe**. The pain form stays as a fallback ("Can't build it? Tell us what's bugging you").
- [BOZHIN] Copy says "We read...", never a person's name.
- [BOZHIN] **Accounts from day one** (chosen over Claude's no-account recommendation). Recipes save to the account.
- Builder: 6 steps (name, pieces, tool, finished work, steps, prompt) with a live brick preview. Unpicked pieces are grey bricks, picked ones take colour.

## v4 copy changes (2026-11-23)
- [BOZHIN] Loot Drops are explained as **news** right away ("Weekly AI news", "Loot Drops are the news"), with the line **"Learn from the loot others dropped along the way."** on the home page, the drop page and the subscribe band.
- [BOZHIN] Hero nods to the sitcom moment where someone is asked for a "rundown" and doesn't know what it is. Our own words only, no show or character names: H1 "Asked for a "rundown" and not sure what that is?", a chat bubble from "Your manager, 4:12 PM", and the bricks build a "Project rundown".
- Helper idea: every recipe now opens with **"First, what is it?"**, a one-line explanation of the document before the AI steps.
- The status report recipe is renamed "Project rundown (weekly status report)" so the hero button lands on it.

## v5 hero (2026-11-23)
- [BOZHIN] Don't use "rundown"; use something complex from the PM world. Name the show: "Remember when Jim was asked to prepare...?"
- Hero H1: "Remember when Jim was asked to prepare something he'd never heard of?" Sub: "Your boss wants a RACI matrix by 5. We explain what it is, then show you how to build it with AI, step by step." Bubble, bricks (meeting notes, team list, project plan) and output now say RACI matrix.
- New recipe **RACI matrix in 15 minutes** (Claude, ChatGPT; Rovo hint) is the hero's target and first in "Start here". That makes 11 recipes; the status report recipe keeps its original name. (Inferred: Product lead may swap it for one of the 10 instead.)
- One-line nod to the show only; no quotes, images or show branding (inferred, IP).

## v6 news page (2026-11-23)
- [BOZHIN] Loot Drop page title now simply says it's the news: "AI news for PMs" (eyebrow "Loot Drops"); the issue number, date and headline sit below.
- [BOZHIN] Categories: All, New features, Tool updates, Pricing & plans, Tips & tricks, MK scene, with counts. Each item shows its category as a small brick. Chips filter the list (scroll sideways on phones); an empty category offers "Show all news". Category names are Claude's pick (inferred).

## v7 news page (2026-11-23)
- [BOZHIN] The separate "From the MK scene" block was confusing, so it's gone. The Loot Drop page now has two sections:
  1. **News** with a Global / North Macedonia switch. Global = what happened in AI and product. North Macedonia = meetups, conferences, workshops (type brick, place, date, sign-up link) and local guest recipes.
  2. **Functionalities**: what changed inside ChatGPT, Claude and Jira/Rovo, no global/local split, filtered by New features, Tool updates, Pricing & plans, Tips & tricks.
- [BOZHIN] v8: News and Functionalities sit side by side as two columns (stack on phones). The recipe sidebar is gone. "Past Loot Drops" (newest first) sits below both columns.
- [BOZHIN] v9: soft section backgrounds in both themes (warm hero, blue "How it works", warm "Start here", green Loot Drop teaser, dark subscribe band), each with a faint stud-dot pattern; News/Functionalities columns get blue/warm top tints. Tokens: --band-blue, --band-warm, --band-green, --pat, --sb-bg, --sb-fg.
- [BOZHIN] Light/dark toggle (sun/moon) in the header; inside the menu on phones. Default follows the device; the choice is remembered.
- [BOZHIN] v10: v9 bands were too much ("spots everywhere"). Dot pattern removed everywhere. Now one subtle band colour (`--band`: light #eceff6, dark #181b2a) on alternating homepage sections; the rest stays the page ground.
- [BOZHIN] v11: subtle dots back, only on the band sections: one colour (`--dot`, light rgba(23,26,43,.09), dark rgba(255,255,255,.07)), 1.2px dots on a 28px grid.
- [BOZHIN] v12: every inner page (library, recipe, news, make, my recipes, account, sign-in, sent) gets the same dotted band, full width, behind its page header only. Content below stays on the plain ground.

## v13: more grown-up (2026-11-29)
- [BOZHIN] More serious, less childish, keep the brick look.
- Headings: **Schibsted Grotesk** 700 (replaces Bricolage Grotesque 800). Body stays Figtree.
- Muted brick colours: blue #2d5bd0, red #c8443a, yellow #e8b73a, green #2a8a5e, orange #d27a2c (dark: #6d93ee, #e06a60, #e8b73a, #4fb386, #e5995a).
- Flatter bricks: 4px corners, thinner bottom edge, small 4px studs.
- Calmer motion: no tilting or bouncing; bricks slide in and settle. The menu still stacks Tetris style, without the wobble.
- [BOZHIN] +21 recipes (32 total), each with a "First, what is it?" line. New tasks: Strategy, Delivery. New ones carry a "New" chip in the library.
- [BOZHIN] News refreshed: Loot Drop #2 (30 Nov). New items on top with a "New this week" chip in Global (+3), North Macedonia (+3) and Functionalities (+5); last week's items stay below. Past Loot Drops lists #2 and #1. All items are [Sample]/placeholders.
- Logo: unchanged here; logo ideas are handled separately.

## v14: search (2026-11-29)
- [BOZHIN] Search box right under the hero ("Search what you need") with popular chips (RACI matrix, status report, retro, OKR, release notes, risk register).
- [BOZHIN] New **Search results** page (`#search-<query>`), with jump chips and counts, in three sections:
  1. **Recipes** that match (tested library).
  2. **News and functionalities** as two columns, like the Loot Drop page (Global + North Macedonia news | tool changes). Items also show when they link to a matching recipe.
  3. **Your recipes**: matching saved recipes when signed in. With no match, a "Make a recipe for “query”" card opens the builder with the name and finished work filled in. Signed out: a sign-in prompt plus the same make offer.
- Matching is simple in the mockup (every word must appear); real search ranking is for Coding (inferred).
- Loading and error states via the mockup's State menu.
