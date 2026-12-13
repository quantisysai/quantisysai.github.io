// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://quantisysai.com",
  output: "static",
  trailingSlash: "ignore",
  build: { format: "directory" },
  redirects: {
    // Legacy URL from the first version of the site. GitHub Pages has no server-side
    // redirects, so Astro emits a page that forwards instantly and sets the canonical URL.
    "/solutions": "/consulting",
    "/enterprise": "/labs",
  },
  integrations: [sitemap({ filter: (page) => !page.includes("/solutions") && !page.includes("/enterprise") })],
  vite: { plugins: [tailwindcss()] },
});
