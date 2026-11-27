# 极简 Astro 博客主题

[English](README.md) | [中文](README.zh-CN.md)

一个基于 Astro 5 + Tailwind CSS v4 构建的极简技术博客主题，主打柔和舒适的阅读体验。内置多套浅/暗和谐调色板、五语界面国际化、站内全文搜索、Mermaid v11 全语法图表、KaTeX 数学公式、Markdown 提示框以及支持 React / Vue / Svelte 的 MDX 交互岛屿。

## 页面截图

| 首页（浅色默认） | 文章页与滑动目录 |
| :---: | :---: |
| ![首页](docs/readme/index.png) | ![文章页](docs/readme/post.png) |

| 暗色模式与 Mermaid v11 | MDX 多框架交互组件 |
| :---: | :---: |
| ![暗色模式](docs/readme/dark.png) | ![MDX 交互组件](docs/readme/mdx.png) |

## 功能特性

- **5 套浅/暗和谐调色板**：内置 `Classic Sand`（默认）、`Soft Clay`、`Soft Sage`、`Mist Slate`、`Warm Ink` 五套同色温浅/暗配色，并支持实时调节正文字号（`S`/`M`/`L`）与阅读行宽（`62ch`/`71ch`/`82ch`）。
- **5 语界面国际化**：内置英文（默认）、简体中文、繁體中文、日本語、한국어，支持左下角与移动端菜单一键切换并持久化。
- **站内全文搜索（`⌘K` / `/`）**：构建期生成轻量静态索引，支持标题、分类、标签、简介与正文加权检索、关键词高亮和键盘导航。
- **丰富的技术写作能力**
  - **MDX 交互岛屿**：支持在 `.mdx` 文章中直接引入 **React**、**Vue**、**Svelte** 交互组件，并按 `client:visible` 按需水合。
  - **Mermaid v11 全语法**：按需动态加载，支持 `flowchart`、`sequenceDiagram`、`xychart-beta`、`stateDiagram-v2`、`mindmap`、`kanban`、`sankey-beta`、`architecture-beta` 等图表，自动同步暗色与调色板，支持右上角按钮灯箱放大。
  - **Callouts 提示框 & KaTeX 公式**：支持 GitHub 风格 `> [!NOTE]` / `[!TIP]` / `[!IMPORTANT]` / `[!WARNING]` / `[!CAUTION]` 与 `$...$` / `$$...$$` 按需数学公式渲染。
  - **双主题代码块**：`vitesse-light` / `vitesse-dark` Shiki 亮暗双主题自动切换，右上角语言标识点击即可一键复制代码。
- **阅读与导航体验**：零抖动滑动指示条 PC 目录、移动端折叠目录、顶部阅读进度细条、标题 `#` 锚点一键复制、图片/图表灯箱缩放、相关文章推荐、上一篇/下一篇导航、多端响应式左下角悬浮条与移动端折叠菜单。
- **完整博客基础设施**：`draft: true` 草稿自动全站过滤、`pinned: true` 置顶、`updatedDate` 更新日期、按年分组 `/archives` 归档页、数字分页或无限滚动切换、分类/标签页、可开关的 `/about` 与 `/links` 页、`/rss.xml`、`/sitemap.xml`、OpenGraph/SEO Meta、`/404` 页面以及可选 Giscus 评论。

## 快速开始

```bash
pnpm install
pnpm dev
```

访问 `http://localhost:4321`。

## 构建与预览

```bash
pnpm build
pnpm preview
```

## 站点配置

所有站点与功能开关均集中在 `src/site.config.ts`：

```ts
export const SITE = {
  title: "Your Blog",
  description: "...",
  author: "Yeguo",
  siteUrl: "https://example.com",
  sinceYear: 2023,
  github: "https://github.com/yeguoz/blog_theme",
  rss: true,
  pagination: {
    enabled: true, // 设为 false 时首页自动切换为无限滚动
    pageSize: 5,
  },
  palette: {
    enabled: true,
    defaultPalette: "classic", // "classic" | "clay" | "sage" | "slate" | "ink"
    palettes: ["classic", "clay", "sage", "slate", "ink"],
  },
  i18n: {
    enabled: true,
    defaultLocale: "en", // "en" | "zh-CN" | "zh-TW" | "ja" | "ko"
    locales: ["en", "zh-CN", "zh-TW", "ja", "ko"],
  },
  giscus: { enabled: false, ... },
  about: { enabled: true, ... },
  links: { enabled: true, items: [...] },
};
```

## 新增文章

在 `src/content/blog/` 中创建 `.md` 或 `.mdx` 文件。以下划线 `_` 开头或设置 `draft: true` 的文章会被列表、路由、分类、标签、搜索索引、RSS 与 Sitemap 自动排除。

```md
---
title: "文章标题"
pubDate: 2025-06-01
updatedDate: 2025-06-18
description: "文章简述"
author: "作者"
category: "Frontend"
tags: ["astro", "markdown"]
order: 1
pinned: false
draft: false
---
```

在 `.mdx` 中引入交互组件示例：

```mdx
import ReactReadingEstimator from "../../components/demos/ReactReadingEstimator.tsx";

<ReactReadingEstimator client:visible />
```

## 目录结构

```text
src/
  components/        # UI 组件与 demos/ 交互组件示例
  config/            # 调色板统一配置
  content/blog/      # Markdown (.md) 与 MDX (.mdx) 文章
  i18n/              # 五语词典与客户端运行时
  layouts/           # 基础布局与文章布局
  pages/             # 页面路由（首页、分页、归档、分类、标签、RSS、Sitemap、404）
  styles/            # 全局 CSS 变量、调色板与 Callout 样式
  utils/             # 已发布文章过滤、排序与相关文章匹配
  site.config.ts     # 站点集中配置
```
