## A Blog Theme (Astro)

[English](README.md) | [中文](README.zh-CN.md)

一个简洁的 Astro 博客主题，支持分类、标签、阅读时长、代码复制和 Mermaid 图表。示例文章已放在 `src/content/blog`，可直接用于截图展示。

### 截图

README 图片建议放在 `docs/readme/`，并用相对路径引用。

![首页](docs/readme/index.png)
![文章](docs/readme/post.png)

### 功能特性

1. 分类与标签页面
2. 目录（Heading TOC）
3. 阅读时长统计
4. 代码块复制按钮
5. Mermaid 图表支持

### 快速开始

```bash
pnpm install
pnpm dev
```

访问 `http://localhost:4321`。

### 构建与预览

```bash
pnpm build
pnpm preview
```

### 新增文章

在 `src/content/blog` 中创建 Markdown 文件，以下划线 `_` 开头的文件会被忽略。

```md
---
title: "文章标题"
pubDate: 2025-06-01
description: "文章简述"
author: "作者"
category: "Frontend"
tags: ["astro", "markdown"]
order: 1
draft: false
---
```

### 目录结构

```
src/
  content/blog/    # Markdown 文章
  components/      # 组件
  layouts/         # 布局
  pages/           # 路由
```
