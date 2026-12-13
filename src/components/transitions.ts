import type { ViewTransitionClass } from "react";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";

/*
 * Which band pieces pair up across a navigation. Every link into a case study names its destination as a transition
 * type, so only the band being opened morphs. Without that, any band that also appears on the next page (a homepage
 * tile and the same project's next-project band) would pair up too, and hold its colour on screen while another opens.
 */

type Via = "case-open" | "case-next";

/** Transition types for the header's links home, which land elsewhere on the homepage, so no band morphs. */
export const leaveTypes = ["case-back", "case-leave"];

/** Transition types for a link into a case study: how it was opened, and which band it opens. */
export const openTypes = (slug: string, via: Via) => [via, `to-${slug}`];

/** A homepage tile shares only when its own case study opens, or on the way back to its slot. */
export function homeShare(slug: string, className: string): ViewTransitionClass {
  return {
    default: className,
    "case-leave": "none",
    ...Object.fromEntries(projects.map((project) => [`to-${project.slug}`, project.slug === slug ? className : "none"])),
  };
}

/** A case study's own band shares with whatever leads into it or back to its slot, but not when leaving elsewhere. */
export const pageShare = (className: string): ViewTransitionClass => ({ "case-leave": "none", default: className });

/** The next-project band shares only on the navigation it starts itself. */
export const nextShare = (className: string): ViewTransitionClass => ({ "case-next": className, default: "none" });

/**
 * Whether a tile's first picture travels into the case study. It does when the two show the same thing, or, for Better
 * Halo, two dark screens of the same shape. Otherwise the tile's picture fades out with the tile.
 */
export const sharesShot = (project: Project) =>
  project.slug === "better-halo" || project.tile.media[0].src === project.opening[0].src;
