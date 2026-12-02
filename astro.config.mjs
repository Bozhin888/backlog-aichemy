import { defineConfig } from "astro/config";

// Static site. Every page is pre-built at deploy time from the files in content/.
export default defineConfig({
  site: process.env.SITE_URL || "https://backlog-aichemy.vercel.app",
  output: "static",
  trailingSlash: "ignore",
});
