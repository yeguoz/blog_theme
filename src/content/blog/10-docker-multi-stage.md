---
title: "Docker Multi-Stage Builds for Node & Astro"
pubDate: 2024-11-05
description: "Shrink production container images by separating build dependencies from runtime artifacts."
author: "Yeguo"
category: "Tooling"
tags: ["docker", "devops", "node"]
order: 10
draft: false
---

Multi-stage Dockerfiles keep CI builds reproducible while shipping tiny runtime images.

## Minimal static Astro Dockerfile

```dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
```
