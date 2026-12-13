import type { CSSProperties } from "react";
import type { Project, ProjectFace, ProjectTheme } from "@/projects/types";

export const projectName = (project: Project) => project.shortTitle ?? project.title;

export const themeStyle = (theme: ProjectTheme) => ({ "--bg": theme.bg, "--ink": theme.ink }) as CSSProperties;

/** The product's own typeface. It is only ever used for the product's name. */
export const faceStyle = (face: ProjectFace): CSSProperties => ({
  fontFamily: face.family,
  fontWeight: face.weight,
  letterSpacing: face.tracking,
});
