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
