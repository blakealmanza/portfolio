import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/** Limits what files in one folder may import, so shared pieces stay shared. Each group is gitignore-style patterns. */
const imports = (files, ...patterns) => ({
  files,
  rules: { "no-restricted-imports": ["error", { patterns: patterns.map(([message, ...group]) => ({ group, message })) }] },
});

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Stories are built from shared components and never reach into their CSS. Only the project's own CSS is its own.
  imports(
    ["src/projects/*/*.tsx"],
    ["Stories style only their own pieces. Use a component from media, primitives or sections, or add an option to one.", "**/*.module.css", "!./Story.module.css"],
    ["Import from @/components/media, /primitives or /sections.", "@/components/*/*", "@/components/project", "@/components/site"],
    ["A project can't depend on another. Move what they share into components.", "../*/**"],
  ),
  // Primitives and media know nothing about what is built from them.
  imports(
    ["src/components/primitives/**", "src/components/media/**"],
    ["Primitives and media can't depend on anything built from them.", "**/sections", "**/sections/**", "**/components/project/**", "**/components/site/**", "../project/**", "../site/**"],
  ),
  imports(["src/components/sections/**"], ["Sections can't depend on a page's own pieces.", "**/components/project/**", "**/components/site/**", "../project/**", "../site/**"]),
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
