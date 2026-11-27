---
title: "CSS Grid & Flexbox Layout Recipes"
pubDate: 2025-03-14
description: "Modern responsive layout techniques with zero media-query clutter."
author: "Yeguo"
category: "Frontend"
tags: ["css", "layout", "frontend"]
order: 6
draft: false
---

Combining CSS Grid for page structure and Flexbox for component alignment covers almost every responsive interface.

## Auto-fit card grids

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: 1rem;
}
```

## Sticky footer with `min-height: 100vh`

```css
.page-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.page-shell main {
  flex: 1;
}
```

> [!NOTE]
> Use `minmax(0, 1fr)` when grid children contain long code blocks or overflowing tables.
