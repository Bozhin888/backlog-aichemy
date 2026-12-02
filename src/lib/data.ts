import { getCollection } from "astro:content";

const fmtDrop = (d: Date) =>
  d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).replace(",", "");
const iso = (d: Date) => d.toISOString().slice(0, 10);

// Loads every content file and reshapes it for the browser app (public/app.js).
// Fails the build if a news item or tool change points at a recipe that doesn't exist.
export async function loadSiteData() {
  const recipes = (await getCollection("recipes"))
    .sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title))
    .map(({ id, data, body }) => ({
      id,
      name: data.title,
      task: data.task,
      role: data.role,
      tools: data.tools,
      min: data.minutes,
      inputs: data.inputs,
      out: data.output,
      status: data.status,
      guest: data.guest,
      guestName: data.guestName,
      fresh: data.new,
      updated: iso(data.updated),
      drop: data.drop,
      steps: data.steps,
      better: data.better,
      prompts: data.prompts,
      what: (body || "").trim(),
    }));
  const ids = new Set(recipes.map((r) => r.id));
  const check = (rec: string | undefined, where: string) => {
    if (rec && !ids.has(rec)) throw new Error(`${where} points at recipe "${rec}", which has no file in content/recipes/`);
  };

  const drops = (await getCollection("drops")).map(({ data }) => ({
    n: data.number,
    date: fmtDrop(data.date),
    iso: iso(data.date),
    title: data.title,
    summary: data.summary,
  }));

  const news = (await getCollection("news"))
    .sort((a, b) => b.data.drop - a.data.drop || a.id.localeCompare(b.id))
    .map(({ id, data }) => {
      check(data.recipe, `content/news/${id}.json`);
      return {
        id,
        region: data.region,
        h: data.headline,
        why: data.whyItMatters,
        src: data.source.name,
        url: data.source.url,
        drop: data.drop,
        type: data.type,
        where: data.place || "",
        date: data.eventDate || "",
        rec: data.recipe,
      };
    });

  const functionalities = (await getCollection("functionalities"))
    .sort((a, b) => b.data.drop - a.data.drop || a.id.localeCompare(b.id))
    .map(({ id, data }) => {
      check(data.recipe, `content/functionalities/${id}.json`);
      return {
        id,
        h: data.headline,
        cat: data.category,
        tag: data.role,
        why: data.forYourJob,
        rec: data.recipe,
        drop: data.drop,
        src: data.source.name,
        url: data.source.url,
      };
    });

  return { recipes, drops, news, functionalities };
}

export type SiteData = Awaited<ReturnType<typeof loadSiteData>>;
