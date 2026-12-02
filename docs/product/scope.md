# MVP scope

Owner: Product lead. Last updated 2026-11-23.
Status: **Phase 1 gate closed.** Name, screens, scope and tools approved by Bozhin (see docs/decisions.md, 2026-11-22). Local layer and free vs paid decided too.

**Name [Decided]:** Backlog AIchemy ("AI" visible inside the word). Weekly issues: **Loot Drops**.

Legend: **[Decided]** = Bozhin decided. **(inferred)** = my reading, not Bozhin's choice.

## What the MVP is for
The 4-week test: 4 weekly LinkedIn issues linking to the site.
- **Pass:** 50+ visitors and 20+ subscribers within 4 weeks. **Fail:** under 50 visitors after 8 weeks.
- **First-visitor goal [Decided]:** open a recipe and stay as long as possible.
- Longer target [Decided]: 200 visitors from the Macedonian PM scene by March 2027; stop below 50.

## Fixed rules (every screen)
| Rule | Source |
|---|---|
| For product and project managers only; first audience the Macedonian PM scene | [Decided] |
| Vendor-neutral | [Decided] |
| Not a tool: the product doesn't execute the work, and no AI-generated personal playbook. Writing and saving your own recipe is a notebook, not execution (inferred) | [Decided] |
| Reading Loot Drops and recipes never needs an account; only saving does (inferred, protects the first-visitor goal) | (inferred) |
| Copy says "We read...", never "Bozhin reads..." | [Decided] |
| Weekly cadence, LinkedIn as the channel | [Decided] |
| 3 tools only: **ChatGPT, Claude, Jira/Rovo** | [Decided] |
| Local layer: "From the MK scene" block in every Loot Drop (local events + one guest-PM recipe); guest tag in the library | [Decided] |
| Measure returning readers and subscribers | Grill condition |
| Build in public | Grill condition |
| No dead ends: every screen leads to a next recipe | [Decided] via the first-visitor goal |

## In the MVP [Decided]
| # | Screen | Purpose | The one action |
|---|---|---|---|
| 1 | **Home / Feed** | Where LinkedIn links land. Leads with 3 "Start here" recipes, then the latest issue, then past issues | Open a recipe |
| 2 | **Issue (Loot Drop)** | One weekly issue: 5–7 AI changes, each linked to the recipe it affects, plus a "From the MK scene" block | Open the linked recipe |
| 3 | **Recipe Library** | 10 recipes, filter by role, task and tool; "guest" tag for local recipes | Open a recipe |
| 4 | **Recipe** | One tested workflow: inputs, tool, steps, output, prompt to copy, next and related recipes | Copy the prompt |
| 5 | **Make your own recipe** | Builder: users write a recipe (inputs, tool, steps, output, prompt) and save it to their account; optional "Send to us". Short "Tell us what's bugging you" form as a fallback | Save the recipe |
| 5a | **My recipes** | The user's saved recipes: list, view, edit, delete | Open / edit a recipe |
| 6 | **Sign up / Sign in** | Account creation and login, with consent | Create account |
| 7 | **Account** | Profile basics, email preferences, export data, delete account | Manage account |
| all | **Subscribe block** | On every screen, and after "copy prompt" | Subscribe |

**Content at launch:** 4 issues over the test, 10 recipes: PRD draft, stakeholder update, interview synthesis, prototype from PRD, risk register, weekly status report, sprint plan, competitive brief, feedback analysis, meeting notes to actions.

## Out of the MVP
| Item | Status |
|---|---|
| Team plan, workshops | [Decided] dropped |
| Separate subscribe page, separate local page | [Decided] folded into other screens |
| Skills pack, tool radar | [Decided] waits |
| Payments | [Decided] out; everything free during the test |
| Public sharing or browsing of other users' recipes | (inferred) out; needs moderation |
| AI-generated personal playbook | [Decided] waits (drifts into a tool) |
| Gemini or any 4th tool | [Decided] out |
| Regular Skopje meetup | Parked (docs/brainstorm/parked.md) |

## Knock-on work from accounts (for Coding and QA)
- Auth (sign-up, sign-in, sign-out, password reset or magic link) and a database for users and recipes.
- GDPR: consent at sign-up, privacy policy, data export, delete account (removes recipes too), cookie notice if needed (inferred).
- Secrets in a gitignored `.env` only (CLAUDE.md rule).
- Pick a hosted auth/database service: a new service, so Coding proposes it to Bozhin first (CLAUDE.md rule).

## Scope watch
- Accounts were the biggest scope add so far. The cost is build time before the mid-December POC demo and a sign-up wall that can cut first visits. Keep every read screen open without login.
- The "XP" touches in phase-1.md are still suggestions, not decided. Now that accounts exist, don't grow them into stored progress, levels or badges without Bozhin's OK.

## Still open
1. Name clearance: domains, trademarks, social handles, Macedonian reading (not checked)
