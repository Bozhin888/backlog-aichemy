# Backlog AIchemy

AI recipes for product and project managers, plus a weekly **Loot Drop** of AI news.
Prototype stage: the look is final-ish, the content is placeholder (`[Sample]`, `[placeholder]`), and sign-in is mocked in the browser.

## How the site is built
- [Astro](https://astro.build) static site, deployed on Vercel. Every push to `main` redeploys.
- All content lives in `content/`, **one file per item**. Add a file, push, and it's live.
- The page layout and behaviour are in `public/app.js` and `src/styles/site.css` (ported from `docs/design/mockup.html` v15).

| Folder | One file per | Format |
|---|---|---|
| `content/recipes/` | recipe | Markdown. Front matter = the recipe, body = "First, what is it?" |
| `content/drops/` | Loot Drop issue | JSON (`number`, `date`, `title`, `summary`) |
| `content/news/` | news item (Global or North Macedonia) | JSON |
| `content/functionalities/` | tool change (ChatGPT, Claude, Jira/Rovo) | JSON |

The schemas are in `src/content.config.ts`. The build fails if a file is missing a field or links to a recipe that doesn't exist, so a typo never reaches the live site.

### Add a recipe
Copy `content/recipes/raci-matrix.md`, rename it to the URL slug you want (`/recipes/<slug>`), and edit it.
- `status`: `placeholder`, `draft` or `tested`.
- `prompts` (optional): a prompt per tool, e.g.
  ```yaml
  prompts:
    claude: |
      You are helping me...
    chatgpt: |
      ...
  ```
  Without it, the standard template prompt is used.

### Add news
New file in `content/news/` named `<date>-<region>-<slug>.json`, with `drop` set to the Loot Drop number it belongs to. Items in the newest drop get the "New this week" tag automatically. Later, a scheduled job can write these files to make the news live.

## Run it locally
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```
Add `?mock` to the URL to show the mockup's state and sign-in controls.

## Docs
Project brief, decisions, research and design history are in `docs/`.
