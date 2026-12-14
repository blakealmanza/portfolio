import { annies } from "./annies-house-farm-sitting/project";
import { betterHalo } from "./better-halo/project";
import { golfCaddie } from "./golf-caddie/project";
import { kimbo } from "./kimbo-learning/project";
import { mosaic } from "./mosaic/project";
import { musicApp } from "./music-app/project";
import { priceRight } from "./priceright/project";
import { raspiScore } from "./raspiscore/project";
import { sideline } from "./sideline/project";
import type { Project } from "./types";
import { wsbri } from "./wsbri/project";

/** Every project, in the order the homepage shows them and each case study leads to the next. */
const ordered = [betterHalo, priceRight, mosaic, golfCaddie, sideline, musicApp, wsbri, raspiScore, annies, kimbo] as const;

export type ProjectSlug = (typeof ordered)[number]["slug"];

export const projects: readonly Project<ProjectSlug>[] = ordered;

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

/** The project a case study ends on. The last leads back to the first. */
export const nextProject = (project: Project) => projects[(projects.findIndex((item) => item.slug === project.slug) + 1) % projects.length];

export const projectPath = (project: Project) => `/projects/${project.slug}`;
