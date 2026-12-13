import { defineProject } from "../types";
import clue from "./images/clue.webp";
import dashboard from "./images/dashboard.webp";

export const kimbo = defineProject({
  slug: "kimbo-learning",
  title: "Kimbo Learning",
  kind: "AI learning stories",
  summary: "Interactive AI stories that turn reading and math practice into adventures for K⁠–⁠3 learners.",
  shortTitle: "Kimbo",
  face: { family: "var(--font-poppins)", weight: 700, tracking: "-0.03em" },
  theme: { bg: "#A8DDD9", ink: "#10201F" },
  tile: {
    span: "narrow",
    height: 520,
    phoneHeight: 394,
    media: [
      { src: clue, alt: "Kimbo asking the reader which clue to follow", frame: "screen", radius: 16, at: { x: 28, y: 119, w: 379 }, phoneAt: { x: 20, y: 76, w: 318 } },
    ],
  },
  opening: [{ src: dashboard, alt: "Kimbo adventure desk with stories to continue", frame: "screen" }],
  links: [],
});
