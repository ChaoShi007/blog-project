"use client";

import { useState, useEffect } from "react";
import { posts } from "#content";
import { initSearch, search, type SearchablePost } from "@/lib/search";
import { SearchInput } from "@/components/search-input";
import { ArticleCard } from "@/components/article-card";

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
