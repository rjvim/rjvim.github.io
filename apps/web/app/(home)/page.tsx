import Link from "next/link";
import type { ReactNode } from "react";
import { GridBackground } from "@repo/ui/components/grid-background";
import { getBlogPosts } from "@/lib/source";

// One line each. Edit freely; order is display order.
const beliefs = [
  "Build to scale on limited resources, and keep costs low until market fit.",
  "Product vision comes first; a sustainable tech stack is how it gets delivered.",
  "Start an interface from the data model; the simplest one is often a table.",
  "Ask only for the data you need: smaller forms mean fewer bugs.",
  "Spend the expensive model on judgment and let cheap local models do the reading.",
  "Failures and challenges are worth sharing, not just successes.",
];

const linkClass =
  "underline decoration-border underline-offset-4 transition-colors hover:decoration-current";

function Section({
  label,
  children,
}: {
  label: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="container mx-auto grid gap-3 px-4 py-10 md:grid-cols-12 md:gap-8 lg:px-6 lg:py-14">
      <div className="md:col-span-3">{label}</div>
      <div className="max-w-2xl md:col-span-9">{children}</div>
    </section>
  );
}

const labelClass = "text-base font-semibold leading-7";

const dayFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

function getPostsByYear() {
  const posts = getBlogPosts()
    .filter((post) => !post.data.draft)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  const years = new Map<number, typeof posts>();
  for (const post of posts) {
    const year = post.data.date.getUTCFullYear();
    years.set(year, [...(years.get(year) ?? []), post]);
  }
  return [...years.entries()];
}

export default function HomePage() {
  const postsByYear = getPostsByYear();

  return (
    <div className="relative flex flex-1 flex-col overflow-x-hidden">
      <GridBackground maxWidthClass="container" />

      <div className="flex flex-col divide-y divide-dashed divide-border/70 text-left dark:divide-border">
        <Section label={<h1 className={labelClass}>Rajiv Seelam</h1>}>
          <p className="leading-7">
            I&apos;m a software engineer and entrepreneur. Since 2016 I&apos;ve
            run{" "}
            <a href="https://betalectic.com" className={linkClass}>
              betalectic.com
            </a>
            , a web development agency that helps first-time founders go to
            market with production-ready applications. You can find me on{" "}
            <a href="https://x.com/rjv_im" className={linkClass}>
              X
            </a>
            .
          </p>
        </Section>

        <Section
          label={
            <h2 id="beliefs" className={labelClass}>
              Beliefs
            </h2>
          }
        >
          <ul
            aria-labelledby="beliefs"
            className="list-disc space-y-2 pl-5 leading-7 marker:text-muted-foreground"
          >
            {beliefs.map((belief) => (
              <li key={belief}>{belief}</li>
            ))}
          </ul>
        </Section>

        <Section
          label={
            <h2 id="writing" className={labelClass}>
              Writing
            </h2>
          }
        >
          <div className="space-y-8">
            {postsByYear.map(([year, posts]) => (
              <section
                key={year}
                aria-labelledby={`year-${year}`}
                className="grid gap-2 sm:grid-cols-[4rem_1fr] sm:gap-4"
              >
                <h3
                  id={`year-${year}`}
                  className="text-sm leading-7 text-muted-foreground tabular-nums"
                >
                  {year}
                </h3>
                <ul className="space-y-2">
                  {posts.map((post) => (
                    <li
                      key={post.url}
                      className="flex items-baseline justify-between gap-4 leading-7"
                    >
                      <Link href={post.url} className={linkClass}>
                        {post.data.title}
                      </Link>
                      <time
                        dateTime={post.data.date.toISOString().slice(0, 10)}
                        className="shrink-0 text-sm text-muted-foreground tabular-nums"
                      >
                        {dayFormat.format(post.data.date)}
                      </time>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}
