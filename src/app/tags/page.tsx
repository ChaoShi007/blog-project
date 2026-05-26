import { posts } from "#content";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "标签",
  description: "按标签浏览所有文章",
};

export default function TagsPage() {
  const publishedPosts = posts.filter((post) => !post.draft);

  const tagCounts = publishedPosts.reduce(
    (acc, post) => {
      post.tags.forEach((tag) => {
        acc[tag] = (acc[tag] || 0) + 1;
      });
      return acc;
    },
    {} as Record<string, number>
  );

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
