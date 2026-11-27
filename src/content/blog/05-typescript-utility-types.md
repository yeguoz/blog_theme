---
title: "TypeScript Utility Types You Actually Need"
pubDate: 2025-04-02
description: "Practical patterns with Pick, Omit, Record, and discriminated unions in everyday codebases."
author: "Yeguo"
category: "Frontend"
tags: ["typescript", "patterns", "frontend"]
order: 5
draft: false
---

Built-in utility types eliminate repetitive interfaces while keeping refactors safe.

## Narrowing with `Pick` and `Omit`

```ts
interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
}

type PublicUser = Omit<User, "passwordHash">;
type UserPreview = Pick<User, "id" | "name">;
```

## Exhaustive discriminated unions

```ts
type AsyncState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };
```

> [!TIP]
> Add a `never` check in your `default` branch so TypeScript flags unhandled union variants at compile time.
