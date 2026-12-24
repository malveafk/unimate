import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Stray nested duplicate of the whole project (own .git/node_modules/.next);
    // not part of this app and must not be linted.
    "unimate/**",
    // Working copies of this same repository (git worktrees), each with its own
    // .next build: linting them reported some 64,000 problems that are not in
    // this checkout, which buried the 25 that were.
    ".claude/**",
  ]),
  // db.js and index.js are the old Express backend, plain CommonJS run by
  // Node: require() is how those files import, not a mistake in TypeScript.
  {
    files: ["db.js", "index.js"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
]);

export default eslintConfig;
