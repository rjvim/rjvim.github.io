import {
  DocsPage,
  DocsBody,
  DocsDescription,
  DocsTitle,
} from "fumadocs-ui/page";
import {
  type BlogCategory,
  type BlogConfiguration,
  type BlogPost,
  type BlogSourcePage,
} from "./types";

import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { BookOpen } from "lucide-react";
import Link from "next/link";
import { cn } from "./utils";

// Popover and Badge configuration come from configuration context
import { SeriesPopoverContent } from "./series-info";
import { getSeriesInfo } from "./utils";
import { slot } from "./shared";
import { createUrlUtils } from "./url-utils";

interface SinglePostProps {
  page: BlogSourcePage;
  category?: string;
  lastUpdate?: Date;
  tags: string[];
  configuration?: BlogConfiguration;
  getCategoryBySlug: (slug: string) => BlogCategory;
  mdxComponents: unknown;
  posts?: BlogPost[];
}

export function SinglePost({
  page,
  configuration = { config: { blogBase: "/blog", pageSize: 5 } },
  category,
  lastUpdate,
  tags,
  getCategoryBySlug,
  mdxComponents,
  posts = [],
}: SinglePostProps) {
  // Use configuration.cn if available, otherwise use the imported cn
  const classNames = configuration?.cn || cn;
  const MDX = page.data.body;

  const formatDate = (value: Date | string) =>
    new Date(value).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });

  return (
    <DocsLayout
      nav={{ enabled: false }}
      tree={{
        name: "Tree",
        children: [],
      }}
      sidebar={{ enabled: false, prefetch: false, tabs: false }}
      containerProps={{
        // Fumadocs derives its sticky offsets from --fd-banner-height. Setting
        // it to the site header's height keeps the TOC below the header.
        className: "relative container w-full [--fd-banner-height:56px]",
        // A centred 720px column with the TOC to its right. The area names
        // must match the ones Fumadocs assigns to its slots.
        style: {
          gridTemplate: `". header ."
". toc-popover ."
". tabs ."
". main toc" 1fr / minmax(0, 1fr) minmax(0, 720px) minmax(0, 1fr)`,
        },
      }}
    >
      {slot(configuration?.backgroundPattern, null)}

      <DocsPage
        toc={page.data.toc}
        full={page.data.full}
        footer={{
          enabled: false,
        }}
        tableOfContent={{
          style: "clerk",
          single: false,
          container: { className: "w-full ps-8 pe-4 pt-12" },
        }}
        className={classNames(
          // Text is at most 560px wide, centred in the 720px column.
          "blog-post !m-[unset] w-full max-w-none !px-[max(1rem,calc((100%-560px)/2))] py-8 md:py-12 xl:py-12"
        )}
      >
        <header className="mb-4">
          <DocsTitle className="flex items-center gap-2 text-2xl font-medium leading-snug tracking-tight">
            {page.data.title}

            {page.data.series &&
              page.data.seriesPart &&
              configuration.Popover &&
              configuration.PopoverTrigger &&
              configuration.PopoverContent &&
              configuration.Badge &&
              configuration.Button && (
                <configuration.Popover>
                  <configuration.PopoverTrigger asChild>
                    <configuration.Button
                      size="icon"
                      variant="ghost"
                      className="relative ml-1 bg-foreground/5"
                      aria-label="View series information"
                    >
                      <BookOpen className="size-5" aria-hidden="true" />
                      <configuration.Badge className="absolute -top-2 left-full min-w-5 -translate-x-1/2 px-1 text-xs">
                        {page.data.seriesPart}/
                        {getSeriesInfo(page.data.series, posts)?.totalParts || 0}
                      </configuration.Badge>
                    </configuration.Button>
                  </configuration.PopoverTrigger>
                  <configuration.PopoverContent className="w-80 p-0">
                    <SeriesPopoverContent
                      seriesName={page.data.series}
                      currentPart={page.data.seriesPart}
                      posts={posts}
                      configuration={configuration}
                    />
                  </configuration.PopoverContent>
                </configuration.Popover>
              )}
          </DocsTitle>
          {page.data.date && (
            <p className="mt-2 text-sm text-fd-muted-foreground">
              {formatDate(page.data.date)}
            </p>
          )}
          <DocsDescription className="mt-4 mb-0 text-base">
            {page.data.description}
          </DocsDescription>
        </header>
        <DocsBody>
          <MDX configuration={mdxComponents} />
        </DocsBody>
        <footer className="mt-8 flex flex-col gap-2 text-sm text-fd-muted-foreground">
          {category && (
            <Link
              href={
                configuration?.config
                  ? createUrlUtils(configuration.config).getCategoryUrl(
                      category
                    )
                  : `/blog/${category}`
              }
              className="capitalize hover:underline self-start"
            >
              {getCategoryBySlug(category).label}
            </Link>
          )}
          {tags.length > 0 && <p>{tags.join(", ")}</p>}
          {page.data.lastModified && lastUpdate && (
            <p>Last updated on {formatDate(lastUpdate)}</p>
          )}
        </footer>
      </DocsPage>
    </DocsLayout>
  );
}
