# 个人技术博客设计文档

## 概述

搭建一个科技暗黑风格的个人技术博客，使用 Next.js 14 App Router + Velite + Tailwind CSS，部署到 Vercel 免费套餐。支持 Markdown/MDX 文章、代码高亮、标签分类、暗色模式、客户端全文搜索。

## 技术栈

| 层 | 选型 | 说明 |
|---|---|---|
| 框架 | Next.js 14 App Router | SSG 静态生成，SEO 友好 |
| 内容层 | Velite | Zod schema 验证，类型安全的 Markdown 处理 |
| 样式 | Tailwind CSS | 原子化 CSS，配合设计系统配置 |
| 部署 | Vercel | 免费套餐，Git push 自动部署 |
| Markdown | remark + rehype 插件链 | GFM、代码高亮、目录生成、图片优化 |

## 项目结构

```
blog-project/
├── content/                  # Markdown 文章
│   └── posts/                # 博客文章 .md 文件
├── src/
│   ├── app/                  # Next.js App Router
│   │   ├── page.tsx          # 首页（卡片网格文章列表）
│   │   ├── posts/
│   │   │   └── [slug]/page.tsx  # 文章详情
│   │   ├── tags/
│   │   │   ├── page.tsx      # 标签总览
│   │   │   └── [tag]/page.tsx   # 标签筛选
│   │   ├── search/page.tsx   # 搜索页
│   │   ├── about/page.tsx    # 关于页
│   │   ├── layout.tsx        # 全局布局
│   │   └── globals.css       # Tailwind + 全局样式
│   ├── components/           # UI 组件
│   │   ├── navbar.tsx        # 导航栏（毛玻璃效果）
│   │   ├── article-card.tsx  # 文章卡片
│   │   ├── table-of-contents.tsx  # 目录导航
│   │   ├── code-block.tsx    # 代码块（语法高亮 + 复制）
│   │   ├── tag-badge.tsx     # 标签徽章
│   │   ├── search-input.tsx  # 搜索输入框
│   │   └── footer.tsx        # 页脚
│   ├── lib/                  # 工具函数
│   │   ├── search.ts         # 客户端搜索逻辑
│   │   └── utils.ts          # 通用工具
│   └── styles/
│       └── prose.css         # Markdown 内容样式
├── public/                   # 静态资源
├── velite.config.ts          # Velite 配置
├── next.config.mjs
├── tailwind.config.ts
└── package.json
```

## 内容模型

每篇文章的 Markdown frontmatter：

```yaml
---
title: "文章标题"          # 必填，字符串
date: "2026-05-26"          # 必填，日期，用于排序
summary: "一句话摘要"       # 必填，列表页和 meta description
tags: ["nextjs", "react"]   # 必填，字符串数组
cover: "/images/cover.jpg"  # 可选，封面图路径
draft: false                # 可选，草稿标记（构建时过滤）
---
```

正文支持标准 Markdown + MDX（可嵌入 React 组件）。

Velite schema 定义在 `velite.config.ts`，构建时自动将 `content/posts/*.md` 编译为类型安全的 JSON。

## 页面设计

### 路由

| 路由 | 页面 | 说明 |
|------|------|------|
| `/` | 首页 | 两列卡片网格，按日期倒序，封面图 + 标题 + 摘要 + 标签 |
| `/posts/[slug]` | 文章详情 | 左侧固定目录 + 右侧正文，代码高亮，阅读时间 |
| `/tags` | 标签总览 | 所有标签及文章数量 |
| `/tags/[tag]` | 标签筛选 | 某标签下的文章列表 |
| `/search` | 搜索 | 客户端全文搜索 |
| `/about` | 关于 | 个人介绍（静态 MDX） |

### 首页布局

两列卡片网格（移动端单列）。每张卡片包含：
- 封面图（可选，无封面时显示渐变占位）
- 日期
- 标题
- 摘要（两行截断）
- 标签徽章

卡片 hover 效果：上浮 2px + 边框变亮 + 微妙 glow。

### 文章详情页布局

- 左侧：固定目录导航（sticky），滚动时高亮当前章节，左侧紫色竖线指示
- 右侧：正文区域（max-w-3xl），阅读时间估算，标签展示
- 代码块：语法高亮（VS Code Dark+ 配色），右上角复制按钮，文件名标签
- 支持 MDX 自定义组件（Callout、代码演示框等）

### 导航栏

- 固定顶部，毛玻璃效果（backdrop-blur）
- Logo + 首页 / 标签 / 搜索 / 关于
- 右侧 GitHub 链接图标
- 移动端汉堡菜单

## 功能规格

### 代码高亮

- 使用 rehype-pretty-code（基于 shiki）
- 配色：VS Code Dark+ 主题
- 支持行号、行高亮、文件名标签
- 右上角复制按钮

### 标签系统

- 文章 frontmatter 中的 tags 数组
- `/tags` 页面展示所有标签及文章数量
- `/tags/[tag]` 筛选特定标签的文章
- 标签徽章：pill 形状，accent 色调

### 搜索功能

- 客户端实现，无需后端
- 构建时生成搜索索引（标题 + 摘要 + 标签）
- 使用 Fuse.js 进行模糊搜索
- 搜索结果实时过滤展示

### 暗色模式

- 仅暗色模式（科技暗黑风格），不提供亮色切换
- 直接使用暗色配色值，无需 darkMode 切换机制

## 视觉设计系统

详见 `docs/design-system-specification.md`，核心参数：

### 配色

```
背景：#0a0a0a
卡片/表面：#111111
提升层：#1a1a1a
边框：#222222（默认）/ #333333（强调）
主文字：#e5e5e5
副文字：#888888
强调色：#7c7cff
```

### 字体

```
标题/正文：Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
代码：JetBrains Mono, 'Fira Code', 'SF Mono', Consolas, monospace
```

### 间距

4px 基准网格。卡片间距 gap-6（24px），段落间距 mb-6（24px），区块间距 py-12~16（48~64px）。

### 圆角

```
按钮/输入框：8px
卡片：12px
标签：pill（9999px）
代码块：12px
```

### 动效

```
hover 过渡：150ms ease
卡片 hover：translateY(-2px) + 边框 #333 + shadow-lg
按钮 active：scale(0.98)
导航栏：backdrop-blur(12px)
```

### 响应式

```
移动端（<640px）：单列，汉堡菜单，简化布局
平板（640-1023px）：两列卡片
桌面（1024px+）：完整导航，目录侧边栏
```

## SEO

- 所有页面静态生成（SSG）
- 每篇文章自动生成 meta title、description（使用 summary）
- Open Graph 标签
- sitemap.xml 自动生成
- robots.txt

## 性能

- 静态导出（output: 'export'），纯 HTML/CSS/JS
- 图片使用 next/image（静态导出时 unoptimized）
- 代码分割，按需加载
- 客户端搜索索引构建时生成，运行时零网络请求

## 实施顺序

1. 项目初始化（Next.js + Velite + Tailwind）
2. Velite 配置 + 示例文章
3. 全局布局（导航栏 + 页脚）
4. 首页（文章列表卡片）
5. 文章详情页（目录 + 正文 + 代码高亮）
6. 标签系统
7. 搜索功能
8. 关于页
9. SEO 优化
10. Vercel 部署
