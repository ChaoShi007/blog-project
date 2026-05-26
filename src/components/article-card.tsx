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
