// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// A project site on GitHub Pages lives under /<repository>/. With a custom domain, set
// SITE_URL=https://example.com and BASE_PATH=/ (the Pages workflow passes both).
const site = process.env.SITE_URL ?? "https://muktiarafi.github.io";
const base = process.env.BASE_PATH ?? "/turu-website/";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  i18n: { locales: ["en", "id"], defaultLocale: "en" },
  integrations: [mdx(), sitemap({ i18n: { defaultLocale: "en", locales: { en: "en", id: "id" } } })],
  markdown: { shikiConfig: { theme: "css-variables" } },
});
