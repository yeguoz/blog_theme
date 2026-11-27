import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import vue from "@astrojs/vue";
import svelte from "@astrojs/svelte";
import { remarkReadingTime } from "./remark-reading-time.mjs";
import { remarkCallouts } from "./remark-callouts.mjs";
import { remarkMathPreserve } from "./remark-math-preserve.mjs";
import tailwindcss from "@tailwindcss/vite";
import { SITE } from "./src/site.config";

export default defineConfig({
  site: SITE.siteUrl,
  integrations: [mdx(), react(), vue(), svelte()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    remarkPlugins: [remarkReadingTime, remarkCallouts, remarkMathPreserve],
    shikiConfig: {
      themes: {
        light: "vitesse-light",
        dark: "vitesse-dark",
      },
      wrap: true,
    },
  },
});
