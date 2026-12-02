import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const tool = z.enum(["chatgpt", "claude", "rovo"]);
const source = z.object({ name: z.string().default(""), url: z.string().default("") }).default({ name: "", url: "" });

// One Markdown file per recipe: content/recipes/<slug>.md
// Front matter = the recipe. Body = the "First, what is it?" explainer.
const recipes = defineCollection({
  loader: glob({ pattern: "*.md", base: "./content/recipes" }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(999),
    task: z.string(),
    role: z.enum(["product", "project", "both"]),
    tools: z.array(tool).min(1),
    minutes: z.number(),
    inputs: z.array(z.string()).min(1),
    output: z.string(),
    status: z.enum(["placeholder", "draft", "tested"]).default("placeholder"),
    guest: z.boolean().default(false),
    guestName: z.string().optional(),
    new: z.boolean().default(false),
    updated: z.coerce.date(),
    drop: z.number().default(1),
    steps: z.array(z.string()).min(1),
    better: z.string().optional(),
    prompts: z.partialRecord(tool, z.string()).optional(),
  }),
});

// One JSON file per Loot Drop issue: content/drops/<nnn>.json
const drops = defineCollection({
  loader: glob({ pattern: "*.json", base: "./content/drops" }),
  schema: z.object({
    number: z.number(),
    date: z.coerce.date(),
    title: z.string(),
    summary: z.string().default(""),
    sample: z.boolean().default(false),
  }),
});

// One JSON file per news item (section 1 of a Loot Drop): content/news/<date>-<region>-<slug>.json
const news = defineCollection({
  loader: glob({ pattern: "*.json", base: "./content/news" }),
  schema: z.object({
    region: z.enum(["global", "mk"]),
    headline: z.string(),
    whyItMatters: z.string(),
    drop: z.number(),
    source,
    sample: z.boolean().default(false),
    type: z.enum(["Meetup", "Conference", "Workshop", "Guest recipe"]).optional(),
    place: z.string().optional(),
    eventDate: z.string().optional(),
    recipe: z.string().optional(),
    publishedAt: z.string().optional(),
  }),
});

// One JSON file per tool change (section 2 of a Loot Drop): content/functionalities/<date>-<slug>.json
const functionalities = defineCollection({
  loader: glob({ pattern: "*.json", base: "./content/functionalities" }),
  schema: z.object({
    headline: z.string(),
    category: z.enum(["features", "updates", "pricing", "tips"]),
    role: z.enum(["product", "project", "both"]),
    forYourJob: z.string(),
    recipe: z.string(),
    drop: z.number(),
    source,
    sample: z.boolean().default(false),
    publishedAt: z.string().optional(),
  }),
});

export const collections = { recipes, drops, news, functionalities };
