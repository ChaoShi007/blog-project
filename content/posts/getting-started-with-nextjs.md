---
title: "Next.js 入门指南"
date: "2026-05-25"
summary: "从零开始学习 Next.js 14 App Router，了解静态生成、服务端组件和文件路由。"
tags: ["nextjs", "react", "tutorial"]
slug: "getting-started-with-nextjs"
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
