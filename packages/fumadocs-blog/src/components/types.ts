import React from "react";
import type { ClassValue } from "clsx";
import type { GetPageOptions } from "fumadocs-core/source";

/**
 * Configuration for blog URLs and paths
 */
export interface BlogConfig {
  /**
   * Base URL for the blog (e.g., "/blog")
   */
  blogBase: string;

  /**
   * Base URL for blog OG images (e.g., "blog-og")
   * If not provided, defaults to blogBase-og
   */
  blogOgImageBase?: string;

  /**
   * Number of posts to display per page
   */
  pageSize: number;
}

// Define a type for blog posts that matches the structure used in the app
export type BlogPost = {
  slugs?: string[];
  data: {
    date: Date;
    lastModified?: Date;
    tags?: string[];
    series?: string;
    seriesPart?: number;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- mirrors the consumer app's frontmatter schema; fields like the compiled MDX `body` component cannot be typed in this package
    [key: string]: any;
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- mirrors the consumer app's frontmatter schema; extra top-level keys (e.g. `slugs`) vary per app
  [key: string]: any;
};

/**
 * Page returned by the blog source; `data` mirrors the frontmatter schema
 * of the blog collection (see apps/web source.config.ts).
 */
export interface BlogSourcePage {
  data: BlogPost["data"];
  url: string;
}

/**
 * Minimal shape of the fumadocs loader output used by the blog.
 */
export interface BlogSource {
  getPage: (
    slugs: string[] | undefined,
    options?: string | GetPageOptions,
  ) => BlogSourcePage | undefined;
  getPages: (language?: string) => BlogSourcePage[];
  generateParams: () => { slug: string[] }[];
}

/**
 * Category metadata returned by the app's category lookup.
 */
export interface BlogCategory {
  label: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

/**
 * Series metadata returned by the app's series lookup.
 */
export interface BlogSeries {
  label: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface BlogConstants {
  blogTitle: string;
  blogDescription: string;
  siteName: string;
  siteUrl?: string;
  defaultAuthorName: string;
  author?: { name: string; url: string };
  creator?: string;
  xUsername: string;
  paginationTitle: (page: number) => string;
  paginationDescription: (page: number) => string;
  categoryPaginationTitle: (category: string, page: number) => string;
  categoryPaginationDescription: (category: string, page: number) => string;
  blogBase: string;
  blogOgImageBase: string;
  pageSize: number;
}

export interface PostCardProps {
  post: NonNullable<BlogPost>;
  configuration?: BlogConfiguration;
}

// Define BlogConfiguration as an interface that extends Record<string, unknown>
export interface BlogConfiguration extends Record<string, unknown> {
  GridBackground?: React.ComponentType<{ maxWidthClass?: string }>;
  PostCard?: React.ComponentType<PostCardProps>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- config-driven component API: the consuming app supplies components with its own prop types, unknown to this package
  Button?: React.ComponentType<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- config-driven component API: the consuming app supplies components with its own prop types, unknown to this package
  Popover?: React.ComponentType<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- config-driven component API: the consuming app supplies components with its own prop types, unknown to this package
  PopoverContent?: React.ComponentType<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- config-driven component API: the consuming app supplies components with its own prop types, unknown to this package
  PopoverTrigger?: React.ComponentType<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- config-driven component API: the consuming app supplies components with its own prop types, unknown to this package
  Badge?: React.ComponentType<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- config-driven component API: the consuming app supplies components with its own prop types, unknown to this package
  Book?: React.ComponentType<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- config-driven component API: the consuming app supplies components with its own prop types, unknown to this package
  Card?: React.ComponentType<any>;
  cn?: (...inputs: ClassValue[]) => string;
  backgroundPattern?: {
    enabled: boolean;
    component: React.ReactNode;
  };

  /**
   * Blog configuration for URLs and pagination
   */
  config: BlogConfig;
}
