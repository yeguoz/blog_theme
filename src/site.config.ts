import type { PaletteId } from "./config/palettes";
import type { Locale } from "./i18n/translations";

export interface GiscusConfig {
  enabled: boolean;
  repo: `${string}/${string}` | "";
  repoId: string;
  category: string;
  categoryId: string;
  mapping: "pathname" | "url" | "title" | "og:title";
  reactionsEnabled: "0" | "1";
  emitMetadata: "0" | "1";
  inputPosition: "top" | "bottom";
}

export interface FriendLink {
  name: string;
  url: string;
  description: string;
  tag?: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export const SITE = {
  title: "Your Blog",
  description:
    "A minimal Astro blog theme with dual-mode palettes, Mermaid diagrams, search, and multi-language UI.",
  author: "your name",
  siteUrl: "https://example.com",
  sinceYear: 2023,
  github: "https://github.com/yeguoz/blog_theme",
  rss: true,
  pagination: {
    enabled: true,
    pageSize: 5,
  },
  // Available palettes:
  // "classic" (Classic Sand) | "clay" (Soft Clay) | "sage" (Soft Sage) | "slate" (Mist Slate) | "ink" (Warm Ink)
  palette: {
    enabled: true,
    defaultPalette: "classic" as PaletteId,
    palettes: ["classic", "clay", "sage", "slate", "ink"] as PaletteId[],
  },
  i18n: {
    enabled: true,
    defaultLocale: "en" as Locale,
    locales: ["en", "zh-CN", "zh-TW", "ja", "ko"] as Locale[],
  },
  giscus: {
    enabled: false,
    repo: "",
    repoId: "",
    category: "Announcements",
    categoryId: "",
    mapping: "pathname",
    reactionsEnabled: "1",
    emitMetadata: "0",
    inputPosition: "bottom",
  } satisfies GiscusConfig,
  about: {
    enabled: true,
    role: "Developer & Writer",
    bio: [
      "Welcome to my digital notebook. I write about web engineering, backend systems, databases, and thoughtful developer tools.",
      "This blog is built with Astro and Tailwind CSS, designed for calm, distraction-free reading in both daylight and nighttime palettes.",
    ],
    focus: [
      "Frontend architecture & design systems",
      "Backend APIs, performance & reliability",
      "Database indexing & query optimization",
      "Technical writing with diagrams & math",
    ],
    socials: [
      { label: "GitHub", url: "https://github.com/yeguoz/blog_theme" },
      { label: "RSS", url: "/rss.xml" },
    ] satisfies SocialLink[],
  },
  links: {
    enabled: true,
    items: [
      {
        name: "Astro",
        url: "https://astro.build",
        description: "The web framework for content-driven websites.",
        tag: "Framework",
      },
      {
        name: "Tailwind CSS",
        url: "https://tailwindcss.com",
        description: "Utility-first CSS framework for rapid UI design.",
        tag: "Styling",
      },
      {
        name: "Mermaid.js",
        url: "https://mermaid.js.org",
        description: "JavaScript-based diagramming and charting tool.",
        tag: "Diagrams",
      },
      {
        name: "KaTeX",
        url: "https://katex.org",
        description: "Fast math typesetting library for the web.",
        tag: "Math",
      },
    ] satisfies FriendLink[],
  },
} as const;
