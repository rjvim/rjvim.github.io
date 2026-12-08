import { Pagination } from "./pagination";
import { DocsTitle, DocsDescription } from "fumadocs-ui/page";
import { BlogConfiguration, type BlogPost } from "./types";
import { slot } from "./shared";

export type PostListProps = {
  posts: BlogPost[];
  currentPage: number;
  totalPages: number;
  heading?: string;
  description?: string;
  basePath?: string;
  disablePagination?: boolean;
  configuration?: BlogConfiguration;
};

export function PostList({
  posts,
  currentPage,
  totalPages,
  heading = "Blog",
  description,
  basePath = "/blog",
  disablePagination = false,
  configuration,
}: PostListProps) {
  return (
    <section className="relative mx-auto w-full max-w-[592px] px-4 py-8 text-left md:py-12">
      {slot(configuration?.backgroundPattern, null)}
      <DocsTitle className="text-2xl font-medium leading-snug tracking-tight capitalize">
        {heading}
      </DocsTitle>
      <DocsDescription className="mt-2 mb-0 text-base">{description}</DocsDescription>
      <ul className="mt-6 space-y-2">
        {posts
          .filter(
            (post): post is NonNullable<typeof post> => post !== undefined
          )
          .map((post) => {
            if (configuration?.PostCard) {
              return (
                <li key={post.url}>
                  <configuration.PostCard
                    post={post}
                    configuration={configuration}
                  />
                </li>
              );
            }
          })}
      </ul>

      {!disablePagination && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          basePath={basePath}
          configuration={configuration}
        />
      )}
    </section>
  );
}
