import type { ReactNode } from "react";

interface MdxLayoutProps {
  children: ReactNode;
  title: string;
}

export default function VanillaMdx({
  children,
  title,
}: MdxLayoutProps): ReactNode {
  return (
    <article className="mx-auto w-full max-w-[592px] flex-1 px-4 py-8 md:py-12">
      <h1 className="text-2xl font-medium leading-snug tracking-tight">
        {title}
      </h1>
      <div className="prose mt-6">{children}</div>
    </article>
  );
}