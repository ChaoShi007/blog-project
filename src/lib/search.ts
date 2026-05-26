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
