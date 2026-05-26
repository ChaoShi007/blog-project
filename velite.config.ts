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
