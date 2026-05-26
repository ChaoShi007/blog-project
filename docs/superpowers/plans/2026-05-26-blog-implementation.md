# 个人技术博客实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 搭建一个科技暗黑风格的个人技术博客，支持 Markdown 文章、代码高亮、标签分类、搜索功能，部署到 Vercel。

**Architecture:** Next.js 14 App Router 静态生成 + Velite 内容层处理 Markdown → 类型安全 JSON + Tailwind CSS 样式系统。所有页面 SSG，客户端 Fuse.js 搜索。

**Tech Stack:** Next.js 14, React 18, Velite, Tailwind CSS 3, rehype-pretty-code, shiki, Fuse.js, Lucide React

---

## 文件结构总览

```
blog-project/
├── content/posts/                    # Markdown 文章
│   ├── hello-world.md
│   └── getting-started-with-nextjs.md
├── src/
│   ├── app/
│   │   ├── layout.tsx                # 根布局（字体、导航栏、页脚）
│   │   ├── page.tsx                  # 首页（文章卡片网格）
│   │   ├── globals.css               # Tailwind 指令 + 全局样式
│   │   ├── posts/[slug]/page.tsx     # 文章详情页
│   │   ├── tags/page.tsx             # 标签总览页
│   │   ├── tags/[tag]/page.tsx       # 标签筛选页
│   │   ├── search/page.tsx           # 搜索页
│   │   ├── about/page.tsx            # 关于页
│   │   ├── not-found.tsx             # 404 页面
│   │   └── sitemap.ts                # sitemap 生成
│   ├── components/
│   │   ├── navbar.tsx                # 导航栏
│   │   ├── footer.tsx                # 页脚
│   │   ├── article-card.tsx          # 文章卡片
│   │   ├── tag-badge.tsx             # 标签徽章
│   │   ├── table-of-contents.tsx     # 目录导航
│   │   ├── code-block.tsx            # 代码块（复制按钮）
│   │   ├── search-input.tsx          # 搜索输入框
│   │   └── mdx-components.tsx        # MDX 自定义组件
│   ├── lib/
│   │   ├── utils.ts                  # 工具函数（日期格式化、阅读时间）
│   │   └── search.ts                 # Fuse.js 搜索逻辑
│   └── styles/
│       └── prose.css                 # Markdown 内容样式
├── public/
│   └── images/                       # 静态图片
├── velite.config.ts                  # Velite 配置
├── next.config.mjs                   # Next.js 配置
├── tailwind.config.ts                # Tailwind 配置
├── postcss.config.mjs                # PostCSS 配置
├── tsconfig.json                     # TypeScript 配置
├── package.json
└── .gitignore
```

---

## Task 1: 项目初始化

**目标:** 创建 Next.js 项目，安装所有依赖，配置 Tailwind CSS

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.mjs`
- Create: `tailwind.config.ts`
- Create: `postcss.config.mjs`
- Create: `.gitignore`
- Create: `src/app/globals.css`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`

- [ ] **Step 1: 初始化 Next.js 项目**

```bash
cd D:\blog-project
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```

如果目录非空，先清理再运行，或手动创建以下文件。

- [ ] **Step 2: 安装核心依赖**

```bash
npm install velite rehype-pretty-code shiki fuse.js lucide-react
npm install -D @tailwindcss/typography
```

- [ ] **Step 3: 配置 tailwind.config.ts**

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        surface: "#111111",
        "surface-elevated": "#1a1a1a",
        border: {
          DEFAULT: "#222222",
          emphasis: "#333333",
        },
        text: {
          primary: "#e5e5e5",
          secondary: "#888888",
          tertiary: "#666666",
        },
        accent: {
          DEFAULT: "#7c7cff",
          hover: "#8a8aff",
          active: "#6e6eee",
        },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "SF Mono", "Consolas", "monospace"],
      },
      borderRadius: {
        card: "12px",
        button: "8px",
        tag: "9999px",
        code: "12px",
      },
      boxShadow: {
        glow: "0 0 20px rgba(124, 124, 255, 0.15)",
        "glow-sm": "0 0 10px rgba(124, 124, 255, 0.1)",
      },
      animation: {
        "skeleton-pulse": "skeleton-pulse 1.5s ease-in-out infinite",
      },
      keyframes: {
        "skeleton-pulse": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
```

- [ ] **Step 4: 配置 globals.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-background text-text-primary;
  }

  ::selection {
    @apply bg-accent/30 text-white;
  }

  /* 自定义滚动条 */
  ::-webkit-scrollbar {
    @apply w-2;
  }
  ::-webkit-scrollbar-track {
    @apply bg-surface;
  }
  ::-webkit-scrollbar-thumb {
    @apply bg-border-emphasis rounded-full;
  }
}
```

- [ ] **Step 5: 创建根布局 src/app/layout.tsx**

```tsx
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: {
    default: "MyTechBlog",
    template: "%s | MyTechBlog",
  },
  description: "个人技术博客，分享前端开发、Web 技术和编程心得",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
```

- [ ] **Step 6: 创建占位首页 src/app/page.tsx**

```tsx
export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-text-primary mb-4">
        欢迎来到 MyTechBlog
      </h1>
      <p className="text-text-secondary">
        博客正在建设中...
      </p>
    </div>
  );
}
```

- [ ] **Step 7: 创建占位组件 src/components/navbar.tsx**

```tsx
export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-xl border-b border-border z-50">
      <div className="max-w-6xl mx-auto px-4 h-full flex items-center justify-between">
        <a href="/" className="text-xl font-bold text-text-primary">
          ⚡ MyTechBlog
        </a>
        <div className="flex items-center gap-6">
          <a href="/" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
            首页
          </a>
          <a href="/tags" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
            标签
          </a>
          <a href="/search" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
            搜索
          </a>
          <a href="/about" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
            关于
          </a>
        </div>
      </div>
    </nav>
  );
}
```

- [ ] **Step 8: 创建占位组件 src/components/footer.tsx**

```tsx
export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-6xl mx-auto px-4 text-center text-text-tertiary text-sm">
        © 2026 MyTechBlog. Built with Next.js & Velite.
      </div>
    </footer>
  );
}
```

- [ ] **Step 9: 验证项目运行**

```bash
npm run dev
```

打开 http://localhost:3000，确认页面正常显示，背景为深色 #0a0a0a。

- [ ] **Step 10: 提交**

```bash
git init
git add -A
git commit -m "feat: initialize Next.js project with Tailwind CSS and dark theme"
```

---

## Task 2: Velite 配置 + 示例文章

**目标:** 配置 Velite 处理 Markdown，创建 2 篇示例文章

**Files:**
- Create: `velite.config.ts`
- Create: `content/posts/hello-world.md`
- Create: `content/posts/getting-started-with-nextjs.md`
- Modify: `next.config.mjs`
- Modify: `tsconfig.json`
- Create: `src/lib/utils.ts`

- [ ] **Step 1: 创建 velite.config.ts**

```ts
import { defineConfig, s } from "velite";
import rehypePrettyCode from "rehype-pretty-code";

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:6].[ext]",
    clean: true,
  },
  collections: {
    posts: {
      name: "Post",
      pattern: "posts/**/*.md",
      schema: s
        .object({
          title: s.string().min(1).max(99),
          date: s.isodate(),
          summary: s.string().min(1).max(200),
          tags: s.array(s.string()).default([]),
          cover: s.string().optional(),
          draft: s.boolean().default(false),
          slug: s.slug("posts"),
          content: s.markdown(),
        })
        .transform((data) => ({
          ...data,
          slug: data.slug,
          url: `/posts/${data.slug}`,
          readingTime: Math.ceil(data.content.split(/\s+/).length / 200),
        })),
    },
  },
  markdown: {
    rehypePlugins: [
      [
        rehypePrettyCode,
        {
          theme: "dark-plus",
          keepBackground: false,
        },
      ],
    ],
  },
});
```

- [ ] **Step 2: 修改 next.config.mjs 集成 Velite**

```mjs
import { build } from "velite";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Velite 在构建时运行
  webpack: (config) => {
    config.plugins.push(new VeliteWebpackPlugin());
    return config;
  },
};

class VeliteWebpackPlugin {
  static started = false;
  apply(/** @type {import('webpack').Compiler} */ compiler) {
    compiler.hooks.beforeCompile.tapPromise("VeliteWebpackPlugin", async () => {
      if (VeliteWebpackPlugin.started) return;
      VeliteWebpackPlugin.started = true;
      const dev = compiler.options.mode === "development";
      await build({ watch: dev, clean: !dev });
    });
  }
}

export default nextConfig;
```

- [ ] **Step 3: 修改 tsconfig.json 添加 Velite 路径**

在 `tsconfig.json` 的 `compilerOptions.paths` 中添加：

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"],
      "#content": ["./.velite"]
    }
  }
}
```

- [ ] **Step 4: 创建工具函数 src/lib/utils.ts**

```ts
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

export function calculateReadingTime(content: string): number {
  const words = content.split(/\s+/).length;
  return Math.ceil(words / 200);
}
```

- [ ] **Step 5: 创建示例文章 content/posts/hello-world.md**

```markdown
---
title: "Hello World — 我的第一篇博客"
date: "2026-05-26"
summary: "欢迎来到我的技术博客！这是第一篇文章，介绍博客的搭建过程和技术选型。"
tags: ["nextjs", "blog", "introduction"]
---

## 你好，世界！

欢迎来到我的技术博客。这里将记录我在前端开发、Web 技术和编程领域的学习与实践。

### 技术栈

这个博客使用以下技术构建：

- **Next.js 14** — React 全栈框架，App Router
- **Velite** — 类型安全的 Markdown 内容层
- **Tailwind CSS** — 原子化 CSS 框架

### 代码示例

```typescript
function greet(name: string): string {
  return `Hello, ${name}!`;
}

console.log(greet("World"));
```

### 未来计划

我计划在这里分享：

1. 前端工程化实践
2. React/Next.js 深度解析
3. TypeScript 类型体操
4. 开源项目实战

敬请期待！
```

- [ ] **Step 6: 创建示例文章 content/posts/getting-started-with-nextjs.md**

```markdown
---
title: "Next.js 入门指南"
date: "2026-05-25"
summary: "从零开始学习 Next.js 14 App Router，了解静态生成、服务端组件和文件路由。"
tags: ["nextjs", "react", "tutorial"]
---

## 什么是 Next.js？

Next.js 是一个基于 React 的全栈框架，由 Vercel 开发和维护。它提供了开箱即用的 SSR、SSG、路由、API 路由等功能。

### App Router

Next.js 13+ 引入了全新的 App Router，基于文件系统的路由方式：

```
app/
├── page.tsx          # 首页 /
├── about/
│   └── page.tsx      # 关于页 /about
└── blog/
    └── [slug]/
        └── page.tsx  # 动态路由 /blog/:slug
```

### 静态生成

使用 `generateStaticParams` 预渲染动态路由：

```typescript
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}
```

### 服务端组件

默认情况下，App Router 中的组件是服务端组件，可以直接访问数据库、文件系统等服务端资源。

```typescript
// 这是一个服务端组件
export default async function Page() {
  const data = await fetch("https://api.example.com/data");
  const json = await data.json();

  return <main>{json.title}</main>;
}
```

### 总结

Next.js 是构建现代 Web 应用的绝佳选择，特别适合博客、文档站和内容驱动的网站。
```

- [ ] **Step 7: 验证 Velite 构建**

```bash
npm run dev
```

确认 `.velite` 目录生成，包含 `posts.json`。访问 http://localhost:3000 确认无报错。

- [ ] **Step 8: 提交**

```bash
git add -A
git commit -m "feat: configure Velite with Markdown processing and add sample posts"
```

---

## Task 3: 导航栏 + 页脚完善

**目标:** 完善导航栏（毛玻璃、GitHub 图标、移动端菜单）和页脚

**Files:**
- Modify: `src/components/navbar.tsx`
- Modify: `src/components/footer.tsx`

- [ ] **Step 1: 完善导航栏 src/components/navbar.tsx**

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Github, Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "首页" },
  { href: "/tags", label: "标签" },
  { href: "/search", label: "搜索" },
  { href: "/about", label: "关于" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-xl border-b border-border z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-text-primary hover:text-accent transition-colors">
          ⚡ MyTechBlog
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-2 rounded-button text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "text-accent bg-accent/10"
                  : "text-text-secondary hover:text-text-primary hover:bg-white/5"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-4 p-2 rounded-button text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-button text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 rounded-button text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "text-accent bg-accent/10"
                    : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 rounded-button text-sm text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors"
            >
              <Github size={16} />
              GitHub
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
```

- [ ] **Step 2: 完善页脚 src/components/footer.tsx**

```tsx
import { Github, Rss } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-tertiary text-sm">
            © 2026 MyTechBlog. Built with Next.js & Velite.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-tertiary hover:text-text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="/feed.xml"
              className="text-text-tertiary hover:text-text-primary transition-colors"
              aria-label="RSS Feed"
            >
              <Rss size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 3: 验证导航栏**

```bash
npm run dev
```

打开 http://localhost:3000，确认：
- 导航栏固定顶部，毛玻璃效果
- 当前页面高亮
- GitHub 图标显示
- 缩小窗口时出现汉堡菜单
- 页脚正确显示

- [ ] **Step 4: 提交**

```bash
git add -A
git commit -m "feat: implement navbar with glass effect and mobile menu, update footer"
```

---

## Task 4: 首页（文章卡片网格）

**目标:** 实现首页文章列表，两列卡片网格

**Files:**
- Create: `src/components/tag-badge.tsx`
- Create: `src/components/article-card.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: 创建标签徽章组件 src/components/tag-badge.tsx**

```tsx
import Link from "next/link";

interface TagBadgeProps {
  tag: string;
}

export function TagBadge({ tag }: TagBadgeProps) {
  return (
    <Link
      href={`/tags/${tag}`}
      className="inline-flex items-center px-2.5 py-0.5 rounded-tag text-xs font-medium bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-colors"
    >
      {tag}
    </Link>
  );
}
```

- [ ] **Step 2: 创建文章卡片组件 src/components/article-card.tsx**

```tsx
import Link from "next/link";
import Image from "next/image";
import { formatDate } from "@/lib/utils";
import { TagBadge } from "./tag-badge";

interface ArticleCardProps {
  title: string;
  date: string;
  summary: string;
  tags: string[];
  slug: string;
  cover?: string;
}

export function ArticleCard({ title, date, summary, tags, slug, cover }: ArticleCardProps) {
  return (
    <Link
      href={`/posts/${slug}`}
      className="group block bg-surface border border-border rounded-card overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-border-emphasis hover:shadow-lg hover:shadow-glow-sm"
    >
      {/* Cover Image */}
      {cover ? (
        <div className="relative h-48 overflow-hidden">
          <Image
            src={cover}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      ) : (
        <div className="h-48 bg-gradient-to-br from-surface-elevated to-surface flex items-center justify-center">
          <span className="text-4xl">📝</span>
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        <time className="text-xs text-text-tertiary">{formatDate(date)}</time>
        <h2 className="mt-2 text-lg font-semibold text-text-primary group-hover:text-accent transition-colors line-clamp-1">
          {title}
        </h2>
        <p className="mt-2 text-sm text-text-secondary line-clamp-2">
          {summary}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
      </div>
    </Link>
  );
}
```

- [ ] **Step 3: 实现首页 src/app/page.tsx**

```tsx
import { posts } from "#content";
import { ArticleCard } from "@/components/article-card";

export default function Home() {
  const publishedPosts = posts
    .filter((post) => !post.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <section className="mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-text-primary tracking-tight">
          技术博客
        </h1>
        <p className="mt-4 text-lg text-text-secondary max-w-2xl">
          分享前端开发、Web 技术和编程心得。记录学习与实践的过程。
        </p>
      </section>

      {/* Article Grid */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {publishedPosts.map((post) => (
            <ArticleCard
              key={post.slug}
              title={post.title}
              date={post.date}
              summary={post.summary}
              tags={post.tags}
              slug={post.slug}
              cover={post.cover}
            />
          ))}
        </div>

        {publishedPosts.length === 0 && (
          <p className="text-center text-text-tertiary py-20">
            暂无文章，请先添加一些 Markdown 文件到 content/posts/ 目录。
          </p>
        )}
      </section>
    </div>
  );
}
```

- [ ] **Step 4: 验证首页**

```bash
npm run dev
```

打开 http://localhost:3000，确认：
- 两列卡片网格显示（移动端单列）
- 封面图或渐变占位显示
- 标签徽章可点击
- 卡片 hover 效果（上浮 + glow）
- 日期格式正确

- [ ] **Step 5: 提交**

```bash
git add -A
git commit -m "feat: implement homepage with article card grid"
```

---

## Task 5: 文章详情页

**目标:** 实现文章详情页，含目录导航、代码高亮、阅读时间

**Files:**
- Create: `src/components/table-of-contents.tsx`
- Create: `src/components/code-block.tsx`
- Create: `src/components/mdx-components.tsx`
- Create: `src/styles/prose.css`
- Create: `src/app/posts/[slug]/page.tsx`
- Create: `src/app/not-found.tsx`

- [ ] **Step 1: 创建目录导航组件 src/components/table-of-contents.tsx**

```tsx
"use client";

import { useEffect, useState } from "react";

interface Heading {
  id: string;
  text: string;
  level: number;
}

export function TableOfContents() {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const headingElements = document.querySelectorAll("article h2, article h3");
    const items: Heading[] = Array.from(headingElements).map((el) => ({
      id: el.id,
      text: el.textContent || "",
      level: parseInt(el.tagName.charAt(1)),
    }));
    setHeadings(items);

    // Intersection Observer 监听标题可见性
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-80px 0px -80% 0px" }
    );

    headingElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [content]);

  if (headings.length === 0) return null;

  return (
    <nav className="sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto">
      <p className="text-xs font-semibold text-text-tertiary uppercase tracking-wider mb-4">
        目录
      </p>
      <ul className="space-y-2.5 border-l-2 border-border">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className={`block text-sm leading-relaxed pl-4 border-l-2 -ml-[2px] transition-colors ${
                activeId === heading.id
                  ? "text-accent border-accent"
                  : "text-text-secondary hover:text-text-primary border-transparent"
              } ${heading.level === 3 ? "ml-4" : ""}`}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
```

- [ ] **Step 2: 创建代码块组件 src/components/code-block.tsx**

```tsx
"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CodeBlockProps {
  children: React.ReactNode;
  "data-language"?: string;
  "data-filename"?: string;
}

export function CodeBlock({ children, "data-language": language, "data-filename": filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const code = (children as HTMLElement)?.props?.children?.toString() || "";
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group my-6 rounded-code border border-border overflow-hidden">
      {/* Header */}
      {(filename || language) && (
        <div className="flex items-center justify-between px-4 py-2 bg-surface-elevated border-b border-border">
          <span className="text-xs text-text-tertiary font-mono">
            {filename || language}
          </span>
        </div>
      )}

      {/* Code */}
      <div className="bg-surface p-4 overflow-x-auto">
        {children}
      </div>

      {/* Copy Button */}
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 p-1.5 rounded-button bg-surface-elevated border border-border opacity-0 group-hover:opacity-100 transition-opacity text-text-tertiary hover:text-text-primary"
        aria-label="Copy code"
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </button>
    </div>
  );
}
```

- [ ] **Step 3: 创建 MDX 组件映射 src/components/mdx-components.tsx**

```tsx
import { CodeBlock } from "./code-block";

export const mdxComponents = {
  pre: ({ children, ...props }: React.HTMLAttributes<HTMLPreElement>) => {
    // rehype-pretty-code 会在 pre 上添加 data 属性
    const preProps = children as React.ReactElement;
    return (
      <CodeBlock
        data-language={preProps?.props?.["data-language"]}
        data-filename={preProps?.props?.["data-filename"]}
      >
        {children}
      </CodeBlock>
    );
  },
};
```

- [ ] **Step 4: 创建 prose 样式 src/styles/prose.css**

```css
/* Markdown 内容样式 */
.prose {
  @apply max-w-3xl mx-auto;
}

.prose h2 {
  @apply text-2xl font-bold text-text-primary mt-12 mb-4 scroll-mt-20;
}

.prose h3 {
  @apply text-xl font-semibold text-text-primary mt-8 mb-3 scroll-mt-20;
}

.prose p {
  @apply text-text-primary leading-relaxed mb-6;
}

.prose a {
  @apply text-accent underline underline-offset-4 hover:text-accent-hover transition-colors;
}

.prose strong {
  @apply font-semibold text-text-primary;
}

.prose em {
  @apply italic text-text-secondary;
}

.prose ul {
  @apply list-disc pl-5 mb-6 text-text-secondary;
}

.prose ol {
  @apply list-decimal pl-5 mb-6 text-text-secondary;
}

.prose li {
  @apply mb-2;
}

.prose blockquote {
  @apply border-l-4 border-accent pl-4 italic text-text-secondary my-6;
}

.prose hr {
  @apply border-border my-8;
}

.prose img {
  @apply w-full rounded-code my-8;
}

.prose table {
  @apply w-full border-collapse my-6;
}

.prose th {
  @apply text-left py-3 px-4 bg-surface-elevated border border-border text-text-secondary text-sm font-semibold uppercase tracking-wider;
}

.prose td {
  @apply py-3 px-4 border border-border text-text-primary text-sm;
}

/* rehype-pretty-code 样式 */
.prose [data-rehype-pretty-code-figure] {
  @apply my-6;
}

.prose [data-rehype-pretty-code-figure] pre {
  @apply bg-surface border border-border rounded-code p-4 overflow-x-auto;
}

.prose [data-rehype-pretty-code-figure] code {
  @apply font-mono text-sm leading-relaxed;
}

.prose [data-rehype-pretty-code-figure] [data-highlighted-line] {
  @apply bg-white/5 -mx-4 px-4 border-l-2 border-accent;
}

.prose [data-rehype-pretty-code-figure] [data-highlighted-chars] {
  @apply bg-accent/20 rounded px-1;
}
```

- [ ] **Step 5: 实现文章详情页 src/app/posts/[slug]/page.tsx**

```tsx
import { posts } from "#content";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/utils";
import { TagBadge } from "@/components/tag-badge";
import { TableOfContents } from "@/components/table-of-contents";
import { mdxComponents } from "@/components/mdx-components";
import { Calendar, Clock } from "lucide-react";
import "@/styles/prose.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return posts
    .filter((post) => !post.draft)
    .map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
    },
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post || post.draft) {
    notFound();
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex gap-12">
        {/* Table of Contents - Desktop */}
        <aside className="hidden lg:block w-48 flex-shrink-0">
          <TableOfContents />
        </aside>

        {/* Article Content */}
        <article className="flex-1 min-w-0">
          {/* Header */}
          <header className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-text-primary tracking-tight">
              {post.title}
            </h1>
            <div className="mt-4 flex items-center gap-4 text-sm text-text-tertiary">
              <span className="flex items-center gap-1.5">
                <Calendar size={14} />
                {formatDate(post.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} />
                {post.readingTime} 分钟阅读
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <TagBadge key={tag} tag={tag} />
              ))}
            </div>
          </header>

          {/* Content */}
          <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
      </div>
    </div>
  );
}
```

- [ ] **Step 6: 创建 404 页面 src/app/not-found.tsx**

```tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-20 text-center">
      <h1 className="text-6xl font-bold text-accent mb-4">404</h1>
      <p className="text-xl text-text-secondary mb-8">
        页面未找到
      </p>
      <Link
        href="/"
        className="inline-flex items-center px-4 py-2 rounded-button bg-accent text-white hover:bg-accent-hover transition-colors"
      >
        返回首页
      </Link>
    </div>
  );
}
```

- [ ] **Step 7: 验证文章详情页**

```bash
npm run dev
```

打开 http://localhost:3000/posts/hello-world，确认：
- 文章标题、日期、阅读时间显示
- 标签徽章显示
- 代码块语法高亮
- 目录导航显示（桌面端）
- 点击目录跳转正确

- [ ] **Step 8: 提交**

```bash
git add -A
git commit -m "feat: implement article detail page with TOC and code highlighting"
```

---

## Task 6: 标签系统

**目标:** 实现标签总览页和标签筛选页

**Files:**
- Create: `src/app/tags/page.tsx`
- Create: `src/app/tags/[tag]/page.tsx`

- [ ] **Step 1: 实现标签总览页 src/app/tags/page.tsx**

```tsx
import { posts } from "#content";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "标签",
  description: "按标签浏览所有文章",
};

export default function TagsPage() {
  const publishedPosts = posts.filter((post) => !post.draft);

  // 统计每个标签的文章数量
  const tagCounts = publishedPosts.reduce(
    (acc, post) => {
      post.tags.forEach((tag) => {
        acc[tag] = (acc[tag] || 0) + 1;
      });
      return acc;
    },
    {} as Record<string, number>
  );

  // 按文章数量排序
  const sortedTags = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-text-primary mb-8">标签</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {sortedTags.map(([tag, count]) => (
          <Link
            key={tag}
            href={`/tags/${tag}`}
            className="group block p-4 bg-surface border border-border rounded-card hover:border-border-emphasis hover:shadow-glow-sm transition-all"
          >
            <span className="text-lg font-medium text-text-primary group-hover:text-accent transition-colors">
              #{tag}
            </span>
            <span className="block mt-1 text-sm text-text-tertiary">
              {count} 篇文章
            </span>
          </Link>
        ))}
      </div>

      {sortedTags.length === 0 && (
        <p className="text-center text-text-tertiary py-20">
          暂无标签
        </p>
      )}
    </div>
  );
}
```

- [ ] **Step 2: 实现标签筛选页 src/app/tags/[tag]/page.tsx**

```tsx
import { posts } from "#content";
import { ArticleCard } from "@/components/article-card";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageProps {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  const publishedPosts = posts.filter((post) => !post.draft);
  const tags = new Set(publishedPosts.flatMap((post) => post.tags));
  return Array.from(tags).map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: PageProps) {
  const { tag } = await params;
  return {
    title: `标签: ${tag}`,
    description: `所有标签为 ${tag} 的文章`,
  };
}

export default async function TagPage({ params }: PageProps) {
  const { tag } = await params;
  const filteredPosts = posts
    .filter((post) => !post.draft && post.tags.includes(tag))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (filteredPosts.length === 0) {
    notFound();
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/tags"
        className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors mb-6"
      >
        <ArrowLeft size={14} />
        所有标签
      </Link>

      <h1 className="text-3xl font-bold text-text-primary mb-2">
        #{tag}
      </h1>
      <p className="text-text-secondary mb-8">
        共 {filteredPosts.length} 篇文章
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPosts.map((post) => (
          <ArticleCard
            key={post.slug}
            title={post.title}
            date={post.date}
            summary={post.summary}
            tags={post.tags}
            slug={post.slug}
            cover={post.cover}
          />
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: 验证标签页**

```bash
npm run dev
```

打开 http://localhost:3000/tags，确认：
- 所有标签显示，按文章数量排序
- 点击标签进入筛选页
- 筛选页显示对应文章
- 返回链接正常

- [ ] **Step 4: 提交**

```bash
git add -A
git commit -m "feat: implement tags overview and filter pages"
```

---

## Task 7: 搜索功能

**目标:** 实现客户端全文搜索

**Files:**
- Create: `src/lib/search.ts`
- Create: `src/components/search-input.tsx`
- Create: `src/app/search/page.tsx`

- [ ] **Step 1: 创建搜索逻辑 src/lib/search.ts**

```ts
import Fuse from "fuse.js";

export interface SearchablePost {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  date: string;
}

let fuseInstance: Fuse<SearchablePost> | null = null;

export function initSearch(posts: SearchablePost[]) {
  fuseInstance = new Fuse(posts, {
    keys: [
      { name: "title", weight: 0.4 },
      { name: "summary", weight: 0.3 },
      { name: "tags", weight: 0.3 },
    ],
    threshold: 0.4,
    includeScore: true,
  });
}

export function search(query: string): SearchablePost[] {
  if (!fuseInstance || !query.trim()) return [];
  return fuseInstance.search(query).map((result) => result.item);
}
```

- [ ] **Step 2: 创建搜索输入框 src/components/search-input.tsx**

```tsx
"use client";

import { Search } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchInput({ value, onChange, placeholder = "搜索文章..." }: SearchInputProps) {
  return (
    <div className="relative">
      <Search
        size={18}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-3 bg-surface border border-border rounded-button text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-colors"
      />
    </div>
  );
}
```

- [ ] **Step 3: 实现搜索页 src/app/search/page.tsx**

```tsx
"use client";

import { useState, useEffect } from "react";
import { posts } from "#content";
import { initSearch, search, type SearchablePost } from "@/lib/search";
import { SearchInput } from "@/components/search-input";
import { ArticleCard } from "@/components/article-card";
import type { Metadata } from "next";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchablePost[]>([]);

  useEffect(() => {
    const searchablePosts: SearchablePost[] = posts
      .filter((post) => !post.draft)
      .map((post) => ({
        slug: post.slug,
        title: post.title,
        summary: post.summary,
        tags: post.tags,
        date: post.date,
      }));
    initSearch(searchablePosts);
  }, []);

  useEffect(() => {
    if (query.trim()) {
      setResults(search(query));
    } else {
      setResults([]);
    }
  }, [query]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-text-primary mb-8">搜索</h1>

      <div className="max-w-xl mb-8">
        <SearchInput value={query} onChange={setQuery} />
      </div>

      {query.trim() && results.length === 0 && (
        <p className="text-center text-text-tertiary py-20">
          未找到匹配的文章
        </p>
      )}

      {!query.trim() && (
        <p className="text-center text-text-tertiary py-20">
          输入关键词开始搜索
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {results.map((post) => (
          <ArticleCard
            key={post.slug}
            title={post.title}
            date={post.date}
            summary={post.summary}
            tags={post.tags}
            slug={post.slug}
          />
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 4: 验证搜索功能**

```bash
npm run dev
```

打开 http://localhost:3000/search，确认：
- 搜索框显示
- 输入关键词后实时过滤
- 搜索结果正确
- 清空搜索框后结果消失

- [ ] **Step 5: 提交**

```bash
git add -A
git commit -m "feat: implement client-side search with Fuse.js"
```

---

## Task 8: 关于页

**目标:** 实现关于页

**Files:**
- Create: `content/about.mdx` (或直接用 JSX)
- Create: `src/app/about/page.tsx`

- [ ] **Step 1: 实现关于页 src/app/about/page.tsx**

```tsx
import type { Metadata } from "next";
import { Github, Mail, Rss } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "关于",
  description: "关于我和这个博客",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-text-primary mb-8">关于</h1>

      <div className="prose">
        <h2>你好 👋</h2>
        <p>
          我是一名前端开发者，热爱 Web 技术和开源社区。这个博客记录我在前端开发、
          React/Next.js 生态、TypeScript 以及各种编程实践中的学习心得。
        </p>

        <h2>技术栈</h2>
        <p>这个博客使用以下技术构建：</p>
        <ul>
          <li><strong>Next.js 14</strong> — React 全栈框架，App Router</li>
          <li><strong>Velite</strong> — 类型安全的 Markdown 内容层</li>
          <li><strong>Tailwind CSS</strong> — 原子化 CSS 框架</li>
          <li><strong>Vercel</strong> — 部署平台</li>
        </ul>

        <h2>联系方式</h2>
        <p>欢迎通过以下方式联系我：</p>
      </div>

      <div className="mt-8 flex items-center gap-4">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-button bg-surface border border-border text-text-primary hover:border-border-emphasis hover:shadow-glow-sm transition-all"
        >
          <Github size={18} />
          GitHub
        </a>
        <a
          href="mailto:your@email.com"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-button bg-surface border border-border text-text-primary hover:border-border-emphasis hover:shadow-glow-sm transition-all"
        >
          <Mail size={18} />
          Email
        </a>
        <Link
          href="/feed.xml"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-button bg-surface border border-border text-text-primary hover:border-border-emphasis hover:shadow-glow-sm transition-all"
        >
          <Rss size={18} />
          RSS
        </Link>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: 验证关于页**

```bash
npm run dev
```

打开 http://localhost:3000/about，确认页面正常显示。

- [ ] **Step 3: 提交**

```bash
git add -A
git commit -m "feat: implement about page"
```

---

## Task 9: SEO 优化

**目标:** 添加 sitemap、robots.txt、Open Graph 标签

**Files:**
- Create: `src/app/sitemap.ts`
- Create: `public/robots.txt`

- [ ] **Step 1: 创建 sitemap 生成器 src/app/sitemap.ts**

```ts
import { posts } from "#content";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://yourdomain.com"; // 替换为你的域名

  const postEntries: MetadataRoute.Sitemap = posts
    .filter((post) => !post.draft)
    .map((post) => ({
      url: `${baseUrl}/posts/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/tags`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...postEntries,
  ];
}
```

- [ ] **Step 2: 创建 robots.txt**

```
User-agent: *
Allow: /

Sitemap: https://yourdomain.com/sitemap.xml
```

- [ ] **Step 3: 验证 SEO**

```bash
npm run build
```

确认构建成功，检查 `out/sitemap.xml` 和 `out/robots.txt` 生成。

- [ ] **Step 4: 提交**

```bash
git add -A
git commit -m "feat: add sitemap and robots.txt for SEO"
```

---

## Task 10: Vercel 部署

**目标:** 配置 Vercel 部署

**Files:**
- Modify: `next.config.mjs` (如需调整)
- Create: `vercel.json` (如需)

- [ ] **Step 1: 确保构建成功**

```bash
npm run build
```

修复所有构建错误。

- [ ] **Step 2: 初始化 Git 仓库（如未初始化）**

```bash
git init
git add -A
git commit -m "feat: complete blog implementation"
```

- [ ] **Step 3: 推送到 GitHub**

```bash
# 创建 GitHub 仓库后
git remote add origin https://github.com/yourusername/blog.git
git push -u origin main
```

- [ ] **Step 4: 连接 Vercel**

1. 访问 https://vercel.com
2. 点击 "New Project"
3. 导入 GitHub 仓库
4. 保持默认设置，点击 "Deploy"
5. 等待部署完成

- [ ] **Step 5: 验证部署**

访问 Vercel 分配的域名，确认：
- 所有页面正常访问
- 文章详情页正常
- 搜索功能正常
- 移动端适配正常

---

## 自检清单

- [ ] 所有页面静态生成
- [ ] 代码块语法高亮正常
- [ ] 标签筛选功能正常
- [ ] 搜索功能正常
- [ ] 移动端响应式适配
- [ ] 导航栏毛玻璃效果
- [ ] 卡片 hover 动效
- [ ] 404 页面正常
- [ ] sitemap.xml 生成
- [ ] 构建无错误
