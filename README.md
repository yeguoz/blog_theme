## A Blog Theme (Astro)

[English](README.md) | [中文](README.zh-CN.md)

A minimalist Astro blog theme with categories, tags, reading time, code copy, and Mermaid diagrams. Sample posts are included in `src/blog` for screenshots.

### Quick Start

```bash
pnpm install
pnpm dev
```

Open `http://localhost:4321`.

### Build & Preview

```bash
pnpm build
pnpm preview
```

### Add a Post

Create a Markdown file in `src/blog`. Files prefixed with `_` are ignored.

```md
---
title: "Post Title"
pubDate: 2025-06-01
description: "Short summary of the post."
author: "Your Name"
category: "Frontend"
tags: ["astro", "markdown"]
order: 1
draft: false
---
```

### Project Structure

```
src/
  blog/            # Markdown posts
  components/      # UI components
  layouts/         # Layouts
  pages/           # Routes
```

### Features

1. Categories and tags pages
2. Table of contents for headings
3. Reading time via remark plugin
4. Code block copy button
5. Mermaid diagram support
