---
title: "PostgreSQL Transactions & Isolation Levels"
pubDate: 2025-01-29
description: "Understanding Read Committed, Repeatable Read, and Serializable anomalies in practice."
author: "Yeguo"
category: "Database"
tags: ["postgres", "sql", "transactions"]
order: 8
draft: false
---

Choosing the right isolation level balances data correctness against lock contention.

## Setting transaction isolation

```sql
BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ;
SELECT balance FROM accounts WHERE id = 42;
UPDATE accounts SET balance = balance - 100 WHERE id = 42;
COMMIT;
```

> [!WARNING]
> Always implement retry logic when using `REPEATABLE READ` or `SERIALIZABLE` to handle serialization failures (`40001`).
