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
