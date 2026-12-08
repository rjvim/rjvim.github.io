import Link from "next/link";
import type { PostCardProps } from "./types";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export function PostCard({ post }: PostCardProps) {
  const date = new Date(post.data.date);

  return (
    <div className="flex items-baseline justify-between gap-4 leading-[26px]">
      <Link
        href={post.url}
        className="underline decoration-border underline-offset-4 transition-colors hover:decoration-current"
      >
        {post.data.title}
      </Link>
      <time
        dateTime={date.toISOString().slice(0, 10)}
        className="shrink-0 text-sm text-muted-foreground tabular-nums"
      >
        {dateFormat.format(date)}
      </time>
    </div>
  );
}
