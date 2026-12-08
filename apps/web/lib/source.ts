import { blog } from "@/.source/server";
import { toFumadocsSource } from "fumadocs-mdx/runtime/server";
import { loader } from "fumadocs-core/source";

// Drafts show in local dev only. Production builds leave them out everywhere:
// pages, social images, sitemap and search.
const visiblePosts =
  process.env.NODE_ENV === "production"
    ? blog.filter((post) => !post.draft)
    : blog;

export const blogSource = loader({
  baseUrl: "/blog",
  source: toFumadocsSource(visiblePosts, []),
});

export const {
  getPage: getBlogPost,
  getPages: getBlogPosts,
  pageTree: pageBlogTree,
} = blogSource;

export type BlogPost = ReturnType<typeof getBlogPost>;