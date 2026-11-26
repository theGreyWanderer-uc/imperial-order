import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  globalIgnores([
    ".next/**",
    "out/**",
    "coverage/**",
    "next-env.d.ts",
    "io_archive/**",
    "reference/**",
    "public/**",
    // Vendored from tgwICIS (linted there); re-synced with `npm run icis:sync`.
    "src/components/icis/**",
  ]),
]);
