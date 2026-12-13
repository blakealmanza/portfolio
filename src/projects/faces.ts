import type { ProjectFace } from "./types";

/** For apps set in the platform's own typeface. Web fonts are loaded in styles/fonts.ts. */
export const systemFace: ProjectFace = {
  family: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI Variable Display", "Segoe UI", Roboto, var(--font-sans)',
  weight: 700,
  tracking: "-0.035em",
};
