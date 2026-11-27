---
title: "Designing a REST API with Node.js"
pubDate: 2025-05-20
description: "A practical blueprint for routes, validation, and error handling."
author: "Yeguo"
category: "Backend"
tags: ["node", "api", "express", "validation"]
order: 2
draft: false
---

This post outlines a clean, production-friendly structure for a small REST API.

## Route design

Keep routes consistent and resource-oriented.

```ts
app.get("/api/articles", listArticles);
app.get("/api/articles/:id", getArticle);
app.post("/api/articles", createArticle);
app.patch("/api/articles/:id", updateArticle);
app.delete("/api/articles/:id", deleteArticle);
```

## Validation first

Validate input before it reaches your business logic.

```ts
const ArticleSchema = z.object({
  title: z.string().min(3),
  body: z.string().min(10),
  tags: z.array(z.string()).default([]),
});

function createArticle(req: Request, res: Response) {
  const data = ArticleSchema.parse(req.body);
  const article = service.create(data);
  return res.status(201).json(article);
}
```

## Centralized error handling

Use a single error handler to keep responses uniform.

```ts
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ message: "Unexpected server error" });
});
```

## Request pipeline

```mermaid
flowchart LR
  Client --> Router --> Validation --> Service --> Database --> Response
```
