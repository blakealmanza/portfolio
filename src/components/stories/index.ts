import type { ComponentType } from "react";
import { AnniesStory } from "./AnniesStory";
import { BetterHaloStory } from "./BetterHaloStory";
import { GolfCaddieStory } from "./GolfCaddieStory";
import { KimboStory } from "./KimboStory";
import { MosaicStory } from "./MosaicStory";
import { PriceRightStory } from "./PriceRightStory";
import { SidelineStory } from "./SidelineStory";
import { WsbriStory } from "./WsbriStory";

/** The body of each case study, by project slug. */
export const stories: Record<string, ComponentType> = {
  "better-halo": BetterHaloStory,
  priceright: PriceRightStory,
  mosaic: MosaicStory,
  "golf-caddie": GolfCaddieStory,
  sideline: SidelineStory,
  wsbri: WsbriStory,
  "annies-house-farm-sitting": AnniesStory,
  "kimbo-learning": KimboStory,
};
