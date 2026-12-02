# Design direction: Backlog AIchemy (draft v1, 2026-11-23)

Status: **draft for Bozhin's review.** Bozhin said "go" without giving his own ideas, so everything below is Claude's starting direction (inferred) built on his brief: smooth, 3D-ish, nerdy Minecraft-ish.

Mockup: https://claude.ai/artifact/RcM4hm2EYtwRktpBQkxsed (private) · source: `docs/design/mockup.html`

## The idea in one line
A night-time alchemy lab made of blocks: messy inputs go in, a tool brews them, a gold document comes out.

## Colour (one dark look, on purpose)
| Token | Hex | Used for |
|---|---|---|
| night | #121228 | page ground, with a faint 24px pixel grid |
| panel / panel-2 | #1d1c3e / #272651 | blocks, fields |
| edge | #0b0a1c | the solid "block bottom" shadow that makes cards feel 3D |
| ink / muted | #efedff / #b2afd8 | text (both pass WCAG AA on panels) |
| **gold** | #f6c24c | "AI" in the logo, outputs, main buttons |
| mint | #62e0b6 | inputs, local "MK scene" content |
| violet | #a597ff | tools (ChatGPT, Claude, Jira/Rovo) |
| coral | #ff9a87 | errors |

Colour carries meaning: **mint = what you bring, violet = the tool, gold = what you get.**

## Type
- Headings and labels: **Pixelify Sans** (Google Fonts, open licence). Never for body text.
- Body: **Figtree**, 16px minimum.
- Prompts: **JetBrains Mono**.

## Logo
- Pixel potion flask (original drawing) + "Backlog **AI**chemy".
- "AI" is gold with a soft glow, the rest is white, so it can't read as "Al".

## The 3D-ish feel
- Cards are chunky blocks with a solid bottom edge. They lift on hover and press down on tap.
- Task icons are isometric voxel cubes, one colour per recipe.
- The recipe's "crafting" strip animates once on open (inputs nudge in, the tool wobbles, the output pops), with a "Craft again" replay.
- All motion switches off with the reduced-motion setting.

## "Stay longer" touches
- XP counter in the header: recipes you copied a prompt from (on this device only, no login).
- Every screen ends in a "Level up: next recipe" card. No dead ends.
- After "Copy prompt", a highlighted subscribe block appears.

## Originality (IP)
No Minecraft names, textures, fonts, characters or block types. The pixel font, flask, cubes and icons are generic or drawn here. No tool brand logos, only their names as text.

## Open questions for Bozhin
1. Dark "night lab" only, or also a light version?
2. Is the crafting strip the right picture for a recipe?
3. More game feel (XP, levels) or less?
