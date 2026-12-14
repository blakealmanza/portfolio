import type { StaticImageData } from "next/image";

export type ProjectLink = {
  label: string;
  href: string;
};

/** The project's colour on the portfolio. They all share one lightness and strength, so only the hue changes. */
export type ProjectTheme = {
  bg: string;
  /** Near-black, with a hint of the background's hue. */
  ink: string;
};

/** The product's own display typeface, used only for its name. */
export type ProjectFace = {
  family: string;
  weight: number;
  tracking: string;
  /** Sets the name smaller than others, for a typeface drawn much wider: on its tile, and where names are set large. */
  scale?: { tile: number; large: number };
};

/** A picture of the product, and the object it is shown as. */
export type Shot = {
  src: StaticImageData;
  alt: string;
  frame: "screen" | "phone" | "device" | "bare";
  /** Corner radius for a screen, in tile units. */
  radius?: number;
};

/** Where a shot sits in its tile, in units of the design width (1344 across on desktop, 358 on phones). Null hides it. */
export type Placement = { x: number; y: number; w: number } | null;

export type ProjectTile = {
  /** Columns taken on the three-column homepage grid: one, two, or all three. */
  span: "narrow" | "wide" | "full";
  height: number;
  phoneHeight: number;
  media: (Shot & { at: Placement; phoneAt: Placement })[];
};

export type Project<Slug extends string = string> = {
  /** Its address, under /projects/. */
  slug: Slug;
  title: string;
  /** The name set large on the tile and case study; defaults to the title. */
  shortTitle?: string;
  face: ProjectFace;
  /** What it is in two or three words, shown on its homepage tile. */
  kind: string;
  summary: string;
  theme: ProjectTheme;
  tile: ProjectTile;
  /** The one or two pictures the case study opens on; the first also stands in for it as the next project. */
  opening: Shot[];
  links: ProjectLink[];
  /** The annoyance it began with, and one number for the result. Projects with one are listed in About. */
  origin?: { annoyance: string; value: string; label: string };
};

/** Checks a project's data and keeps its slug as an exact type, so stories.ts can tell when one has no story. */
export const defineProject = <const Slug extends string>(project: Project<Slug>) => project;
