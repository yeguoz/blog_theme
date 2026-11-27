---
title: "Structured Logging & Observability Basics"
pubDate: 2024-07-24
description: "Why JSON logs, correlation IDs, and clear error boundaries save hours during incident response."
author: "Yeguo"
category: "Backend"
tags: ["logging", "node", "observability"]
order: 12
draft: false
---

Plain `console.log` lines are hard to query under load. Structured JSON logs make filtering and alerting straightforward.

## Adding a request ID

```ts
export function logRequest(reqId: string, method: string, path: string, ms: number) {
  console.log(
    JSON.stringify({
      level: "info",
      reqId,
      method,
      path,
      durationMs: ms,
      ts: new Date().toISOString(),
    }),
  );
}
```
