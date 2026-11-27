---
title: "Writing Clean Git Commit History"
pubDate: 2024-12-12
description: "Atomic commits, conventional prefixes, and rebasing workflows that make code reviews effortless."
author: "Yeguo"
category: "Tooling"
tags: ["git", "workflow", "engineering"]
order: 9
draft: false
---

A clean Git log acts as living documentation long after pull request discussions fade.

## Conventional commit prefixes

- `feat:` introduces a user-facing capability
- `fix:` resolves a concrete defect
- `refactor:` restructures code without changing behavior
- `docs:` updates documentation or examples

## Interactive rebase before merge

```bash
git rebase -i origin/main
```

> [!CAUTION]
> Avoid force-pushing rewritten history onto shared branches like `main`.
