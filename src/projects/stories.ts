import type { ComponentType } from "react";
import type { ProjectSlug } from ".";
import { Story as Annies } from "./annies-house-farm-sitting/Story";
import { Story as BetterHalo } from "./better-halo/Story";
import { Story as GolfCaddie } from "./golf-caddie/Story";
import { Story as Kimbo } from "./kimbo-learning/Story";
import { Story as Mosaic } from "./mosaic/Story";
import { Story as MusicApp } from "./music-app/Story";
import { Story as PriceRight } from "./priceright/Story";
import { Story as RaspiScore } from "./raspiscore/Story";
import { Story as Sideline } from "./sideline/Story";
import { Story as Wsbri } from "./wsbri/Story";

/** The body of each case study. Kept apart from the projects' data so that what only needs the list, such as the sitemap, doesn't pull these in. */
export const stories: Record<ProjectSlug, ComponentType> = {
  "better-halo": BetterHalo,
  priceright: PriceRight,
  mosaic: Mosaic,
  "golf-caddie": GolfCaddie,
  sideline: Sideline,
  "music-app": MusicApp,
  wsbri: Wsbri,
  raspiscore: RaspiScore,
  "annies-house-farm-sitting": Annies,
  "kimbo-learning": Kimbo,
};
