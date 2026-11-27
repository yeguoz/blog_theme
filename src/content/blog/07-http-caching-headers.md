---
title: "HTTP Caching Headers Demystified"
pubDate: 2025-02-22
description: "How Cache-Control, ETag, and stale-while-revalidate speed up static and dynamic sites."
author: "Yeguo"
category: "Backend"
tags: ["http", "performance", "api"]
order: 7
draft: false
---

Good caching turns repeat visits into near-instant loads while cutting origin bandwidth dramatically.

## Immutable hashed assets

```http
Cache-Control: public, max-age=31536000, immutable
```

## Conditional requests with `ETag`

```http
ETag: "v2-9a7f31"
Cache-Control: public, max-age=60, stale-while-revalidate=300
```

> [!IMPORTANT]
> Never mark unhashed HTML entrypoints as `immutable`, or visitors will stay stuck on outdated bundles.
