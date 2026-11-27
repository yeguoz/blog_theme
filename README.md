# A Minimal Astro Blog Theme

[English](README.md) | [中文](README.zh-CN.md)

A calm, minimalist Astro 5 + Tailwind CSS v4 blog theme crafted for distraction-free technical writing. Includes harmonious light/dark palettes, 5-language UI i18n, full-text search, Mermaid v11 diagrams, KaTeX math, Markdown callouts, and MDX interactive islands (React / Vue / Svelte).

## Screenshots

| Homepage (Light) | Post & Sliding TOC |
| :---: | :---: |
| ![Homepage](docs/readme/index.png) | ![Post](docs/readme/post.png) |

| Dark Mode & Mermaid v11 | MDX Interactive Islands |
| :---: | :---: |
| ![Dark Mode](docs/readme/dark.png) | ![MDX Islands](docs/readme/mdx.png) |

## Features

- **5 Harmonious Dual-Mode Palettes** — `Classic Sand` (default), `Soft Clay`, `Soft Sage`, `Mist Slate`, and `Warm Ink`, each with a color-matched light & dark mode plus live font-size (`S`/`M`/`L`) and reading-width (`62ch`/`71ch`/`82ch`) controls.
- **5-Language UI i18n** — Built-in `English` (default), `简体中文`, `繁體中文`, `日本語`, and `한국어` UI mapping with instant switching and persistence.
- **Full-Text Search (`⌘K` / `/`)** — Static compile-time JSON search index across title, tags, category, description, and body with keyword highlighting and keyboard navigation.
- **Rich Technical Writing**
  - **MDX Islands**: Embed interactive **React**, **Vue**, and **Svelte** components directly in `.mdx` posts with `client:visible` partial hydration.
  - **Mermaid v11**: Lazy-loaded full syntax support (`flowchart`, `sequenceDiagram`, `xychart-beta`, `stateDiagram-v2`, `mindmap`, `kanban`, `sankey-beta`, `architecture-beta`, etc.) with dark-mode sync and top-right zoom lightbox.
  - **Callouts & KaTeX Math**: GitHub-style `> [!NOTE]` / `[!TIP]` / `[!IMPORTANT]` / `[!WARNING]` / `[!CAUTION]` callouts plus `$...$` / `$$...$$` lazy-loaded KaTeX rendering.
  - **Dual-Theme Code Blocks**: `vitesse-light` / `vitesse-dark` Shiki highlighting with a clean top-right language badge that copies on click.
- **Reading & Navigation Experience** — Smooth zero-reflow sliding desktop TOC, collapsible mobile TOC drawer, top reading progress bar, heading `#` anchor copy, image/diagram lightbox, related posts, Prev/Next navigation, responsive bottom-left floating controls, and mobile menu drawer.
- **Blog Essentials** — Draft filtering (`draft: true`), pinned posts (`pinned: true`), updated date (`updatedDate`), yearly `/archives` timeline, configurable numbered pagination or infinite scroll, `/categories`, `/tags`, optional `/about` & `/links`, `/rss.xml`, `/sitemap.xml`, OpenGraph/SEO meta, `/404`, and optional Giscus comments.

## Quick Start

```bash
pnpm install
pnpm dev
```

Open `http://localhost:4321`.

## Build & Preview

```bash
pnpm build
pnpm preview
```

## Configuration

All theme settings live in `src/site.config.ts`:

```ts
export const SITE = {
  title: "Your Blog",
  description: "...",
  author: "Yeguo",
  siteUrl: "https://example.com",
  sinceYear: 2023,
  github: "https://github.com/yeguoz/blog_theme",
  rss: true,
  pagination: {
    enabled: true, // false = infinite scroll on homepage
    pageSize: 5,
  },
  palette: {
    enabled: true,
    defaultPalette: "classic", // "classic" | "clay" | "sage" | "slate" | "ink"
    palettes: ["classic", "clay", "sage", "slate", "ink"],
  },
  i18n: {
    enabled: true,
    defaultLocale: "en", // "en" | "zh-CN" | "zh-TW" | "ja" | "ko"
    locales: ["en", "zh-CN", "zh-TW", "ja", "ko"],
  },
  giscus: { enabled: false, ... },
  about: { enabled: true, ... },
  links: { enabled: true, items: [...] },
};
```

## Writing Posts

Create `.md` or `.mdx` files in `src/content/blog/`. Files prefixed with `_` or marked `draft: true` are automatically excluded from lists, routes, tags, categories, search, RSS, and sitemap.

```md
---
title: "Post Title"
pubDate: 2025-06-01
updatedDate: 2025-06-18
description: "Short summary of the post."
author: "Your Name"
category: "Frontend"
tags: ["astro", "markdown"]
order: 1
pinned: false
draft: false
---
```

To embed interactive React / Vue / Svelte components in an `.mdx` post:

```mdx
import ReactReadingEstimator from "../../components/demos/ReactReadingEstimator.tsx";

<ReactReadingEstimator client:visible />
```

## Project Structure

```text
src/
  components/        # UI components & interactive demos/
  config/            # Palette definitions
  content/blog/      # Markdown (.md) & MDX (.mdx) posts
  i18n/              # 5-language translations & client runtime
  layouts/           # Base & post layouts
  pages/             # Routes (index, page, archives, categories, tags, rss, sitemap, 404)
  styles/            # Global CSS tokens, palettes, callouts & prose overrides
  utils/             # Published post filtering, sorting & related posts
  site.config.ts     # Centralized site configuration
```
