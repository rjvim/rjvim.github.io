import "react";

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- T must match React's HTMLAttributes<T> for the interface merge to apply; the added member does not use it
  interface HTMLAttributes<T> {
    /**
     * Tailwind classes compiled into styles by the next/og (Satori)
     * renderer that consumes the src/ohimg templates (see eslint.config.mjs
     * for the matching react/no-unknown-property exception). Not a DOM
     * attribute — only meaningful in that rendering pipeline.
     */
    tw?: string;
  }
}