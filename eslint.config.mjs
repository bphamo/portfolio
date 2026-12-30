import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

// Components from the previous design. Nothing imports them.
const unusedLegacy = [
  "src/components/analytics-provider.tsx",
  "src/components/education.tsx",
  "src/components/experience.tsx",
  "src/components/gallery.tsx",
  "src/components/navbar/**",
  "src/components/tech-stack.tsx",
  "src/components/ui/animated-group.tsx",
  "src/components/ui/text-effect.tsx",
  "src/providers/theme-context.tsx",
];

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "playwright-report/**",
    "test-results/**",
    ".agents/**",
    ".claude/**",
    ...unusedLegacy,
  ]),
]);
