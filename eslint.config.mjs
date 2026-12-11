import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: [
      "docs/audits/e05-tools/docker-browser.cjs",
      "docs/audits/e05-tools/docker-diagnose.cjs",
      "docs/audits/e05-tools/docker-integration.cjs",
      "docs/audits/e05-tools/docker-run.cjs",
      "tests/e034/prepare.cjs",
    ],
    // These files explicitly use Node's CommonJS module format.
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    ".next-*/**",
    // Historical backups are not application or tooling sources.
    ".backups/**",
    "output/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
