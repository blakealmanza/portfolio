import { systemFace } from "../faces";
import { defineProject, type Shot } from "../types";
import grid from "./images/grid.webp";

const gridShot: Shot = { src: grid, alt: "Sideline playing four college football games in a grid", frame: "screen" };

export const sideline = defineProject({
  slug: "sideline",
  title: "Sideline",
  kind: "Sports multiviewer",
  summary: "A Mac app that plays up to four live games at once and moves the sound to whichever one matters most.",
  face: systemFace,
  theme: { bg: "#BAD7FE", ink: "#161D27" },
  tile: {
    span: "wide",
    height: 667,
    phoneHeight: 309,
    media: [
      { ...gridShot, at: { x: 28, y: 92, w: 833 }, phoneAt: { x: 20, y: 76, w: 318 } },
    ],
  },
  opening: [gridShot],
  links: [],
});
