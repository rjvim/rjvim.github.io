import Link from "next/link";
import {
  type BlogConfiguration,
  type BlogPost,
  type BlogSeries,
} from "./types";
import { slot } from "./shared";

interface SeriesListProps {
  seriesSlug: string;
  configuration?: BlogConfiguration;
  posts?: BlogPost[];
  getSeriesBySlug: (slug: string) => BlogSeries;
}

export function SeriesList({
  seriesSlug,
  configuration = { config: { blogBase: "/blog", pageSize: 5 } },
  posts = [],
  getSeriesBySlug,
}: SeriesListProps) {
  const seriesInfo = getSeriesBySlug(seriesSlug);
  const seriesPosts = posts
    .filter((post) => post.data.series === seriesSlug)
    .sort((a, b) => {
      return (a.data.seriesPart ?? 0) - (b.data.seriesPart ?? 0);
    });

  return (
    <section className="relative mx-auto w-full max-w-[592px] px-4 py-8 text-left md:py-12">
      {slot(configuration?.backgroundPattern, null)}
      <h1 className="text-2xl font-medium leading-snug tracking-tight">
        {seriesInfo.label}
      </h1>
      <p className="mt-2 text-muted-foreground">{seriesInfo.description}</p>
      <ol className="mt-6 list-decimal space-y-2 pl-5 marker:text-muted-foreground">
        {seriesPosts.map((post) => (
          <li key={post.url}>
            <Link
              href={post.url}
              className="underline decoration-border underline-offset-4 transition-colors hover:decoration-current"
            >
              {post.data.title}
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
