---
title: "Web Performance Metrics: LCP, INP, and CLS"
pubDate: 2024-09-18
description: "How Core Web Vitals measure real user experience and practical ways to keep every metric green."
author: "Yeguo"
category: "Frontend"
tags: ["performance", "web", "frontend"]
order: 11
draft: false
---

Core Web Vitals turn perceived speed into concrete numbers you can measure and guard in CI.

## Core targets

- **LCP** $\le 2.5\text{s}$ — Largest Contentful Paint
- **INP** $\le 200\text{ms}$ — Interaction to Next Paint
- **CLS** $\le 0.1$ — Cumulative Layout Shift

## Quick wins

1. Reserve explicit `width` and `height` on images and media containers.
2. Lazy-load heavy client scripts (such as Mermaid or KaTeX) only when needed.
3. Prefer GPU-composited `transform` and `opacity` animations.
