import type { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="blog flex flex-1 flex-col">
      {children}
    </div>
  );
}
