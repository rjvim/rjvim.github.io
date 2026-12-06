import { config } from "@repo/eslint-config/react-internal";

/** @type {import("eslint").Linter.Config} */
export default [
  ...config,
  {
    // src/ohimg templates are rendered by next/og (Satori), which consumes the
    // `tw` prop and compiles its Tailwind classes into styles (see the
    // destructuring of `tw` in next's compiled @vercel/og bundle). `tw` is
    // not a DOM property in that pipeline, so teach the rule to expect it.
    files: ["src/ohimg/**/*.tsx"],
    rules: {
      "react/no-unknown-property": ["error", { ignore: ["tw"] }],
    },
  },
];