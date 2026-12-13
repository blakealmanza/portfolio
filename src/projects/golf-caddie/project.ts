import { defineProject, type Shot } from "../types";
import home from "./images/home.webp";
import play from "./images/play.webp";

const playShot: Shot = { src: play, alt: "Golf Caddie hole map with distances to two targets", frame: "phone" };

export const golfCaddie = defineProject({
  slug: "golf-caddie",
  title: "Golf Caddie",
  kind: "Golf GPS app",
  summary: "GPS yardages, shot tracking, club recommendations and course maps for every round.",
  face: { family: "var(--font-barlow)", weight: 600, tracking: "-0.01em" },
  theme: { bg: "#C4DFA3", ink: "#1A1F14" },
  tile: {
    span: "narrow",
    height: 667,
    phoneHeight: 590,
    media: [
      { ...playShot, at: { x: 86, y: 94, w: 264 }, phoneAt: { x: 61, y: 78, w: 236 } },
    ],
  },
  opening: [
    playShot,
    { src: home, alt: "Golf Caddie home screen with recent rounds", frame: "phone" },
  ],
  links: [{ label: "GitHub", href: "https://github.com/blakealmanza/GolfCaddie" }],
});
