---
title: "SQL Indexing 101: Make Queries Fast"
pubDate: 2025-04-18
description: "Understand indexes, composite keys, and when to avoid them."
author: "Yeguo"
category: "Database"
tags: ["sql", "index", "performance", "postgres"]
order: 3
draft: false
---

Indexes can turn a slow query into a fast one, but they also add write cost. Here is a practical guide to using them wisely.

## Start with the query pattern

If you filter by `status` and sort by `created_at`, index those columns together.

```sql
CREATE INDEX idx_orders_status_created_at
ON orders (status, created_at DESC);
```

## Verify with EXPLAIN

```sql
EXPLAIN ANALYZE
SELECT id, total
FROM orders
WHERE status = 'paid'
ORDER BY created_at DESC
LIMIT 20;
```

## Avoid indexing everything

- High-cardinality columns are better candidates.
- Writes get slower as you add more indexes.
- Too many indexes increase storage and maintenance costs.

## Quick checklist

1. Index the columns you filter and sort on most.
2. Prefer composite indexes when query patterns are stable.
3. Validate with real traffic using `EXPLAIN ANALYZE`.
