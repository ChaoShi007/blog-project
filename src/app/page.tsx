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
