# Acceptance criteria

Owner: Product lead. Last updated 2026-11-23.
Status: **ready for design**, written against the approved screens (docs/product/scope.md). Criteria marked (inferred) are my proposals; the rest trace to a decision.

## All screens
- Brand shows as **Backlog AIchemy** with "AI" visibly different (colour or weight), so it can't be read as "Al" in any font. [Decided: name]
- Weekly issues are labelled "Loot Drop #N". [Decided]
- Phone width (360px) first; works on desktop.
- Text contrast meets WCAG AA; body text at least 16px. A pixel/blocky font only for headings and labels, never body text (inferred, recipes are long reads).
- Motion is smooth and respects reduced-motion settings (inferred).
- English UI.
- No paywall: everything free during the test. [Decided]
- Every read screen (Home, Loot Drop, Library, Recipe) works without an account (inferred). Sign-in is asked for only when saving.
- Copy uses "We", never "Bozhin reads...". [Decided]
- Vendor-neutral: when another tool is the better answer, say so and link out. [Decided]
- Only ChatGPT, Claude and Jira/Rovo appear as covered tools. [Decided]
- Subscribe block at the bottom of every screen. [Decided]
- No dead ends: every screen offers at least one recipe to open next. [Decided via first-visitor goal]
- Empty, loading and error states for every list and form.
- Original visual style: no Minecraft names, textures, fonts or characters (inferred, IP risk).

## 1. Home / Feed
- Lands visitors from LinkedIn. Above the fold on a phone: what this is, who it's for, and the "Start here" row of 3 recipes.
- Then the latest issue (title, date, issue number, one-line summary), then past issues newest first.
- Main action: open a recipe.
- Done when: a first-time visitor understands what it is in 5 seconds and can open a recipe in one tap.

## 2. Issue (Loot Drop)
- Unique, shareable URL (LinkedIn posts link here).
- 5–7 items. Each: headline, source link, tag (product / project / both), "what this changes for your job" in max 2 lines, and a link to the recipe it affects.
- "From the MK scene" block: local events plus one recipe from a local guest PM, credited by name, clearly marked. [Decided]
- Ends with a next-recipe card and the subscribe block.

## 3. Recipe Library
- 10 recipe cards at launch.
- Filters: role (product / project), task, tool. Filters can combine; an empty result says so and offers to clear filters.
- Each card: task, tool, rough time it takes, "last updated" date, "guest" tag when contributed by a local PM.
- Main action: open a recipe.

## 4. Recipe
- Shows inputs, the tool, numbered steps and the output.
- Prompt in a copy block; one tap copies; a visible "copied" state.
- After copying, the subscribe block is offered. [Decided]
- "Last updated because..." links to the issue that changed it, when there is one.
- Credits the local guest PM, when there is one.
- Ends with "next recipe" plus 2 related recipes.
- Names when another tool is the better choice (vendor-neutral).
- Doesn't run anything itself. [Decided: not a tool]

## 5. Make your own recipe [Decided]
- Fields match a recipe: title, task, role, inputs, tool (ChatGPT, Claude, Jira/Rovo or "other"), steps, output, prompt.
- Live preview shows how the recipe will look (Design's brick preview).
- Only title and at least one step are required (inferred).
- Signed out: can start writing; "Save" asks to sign up or sign in and keeps the draft through sign-up.
- Signed in: "Save" stores it to the account; visible saved state.
- Optional "Send to us": confirmation says "We read every one, and the best may appear in a Loot Drop."
- Fallback link "Tell us what's bugging you": short form (role, pain, tools, optional email), same "We read..." confirmation. No AI-generated answer.
- Error state when save or send fails; the text isn't lost.

## 5a. My recipes
- Lists the user's saved recipes, newest first, with title, task, tool and last edited date.
- Open, edit and delete each one; delete asks to confirm.
- Empty state invites them to make a first recipe and links to the Library.
- Private to the user; nobody else can see them.

## 6. Sign up / Sign in
- Sign up with email (and password or magic link; Coding proposes which). Clear consent line with a link to the privacy policy (GDPR).
- Sign in, sign out, and a way back in if they forget (reset or new link).
- Errors: wrong details, email already used, link expired, network failure.
- After sign-in, returns them to where they were (e.g. the recipe they were saving).
- Subscribing to Loot Drops stays a separate opt-in, not forced by sign-up (inferred, GDPR).

## 7. Account
- Shows the email and Loot Drop subscription status; can change it.
- Export my data (recipes + account info).
- Delete account: confirms, then deletes the account and all saved recipes.

## Subscribe block (all screens)
- Email field and one button.
- Says what you get and how often: weekly.
- States: success, invalid email, already subscribed, send failed.
- Consent line and privacy / unsubscribe link (inferred, GDPR).

## Measurement hooks (for Analytics and Coding)
- Counts visitors, returning visitors and subscribers per week. [Grill condition]
- Tells LinkedIn traffic apart (UTM or referrer).
- Tracks recipe opens, prompt copies and pages per visit (inferred, measures "open a recipe and stay").
- Tracks sign-ups and recipes saved per week, and where visitors drop off at the sign-up step (inferred).
