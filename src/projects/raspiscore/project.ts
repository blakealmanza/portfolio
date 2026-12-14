import { defineProject, type Shot } from "../types";
import final from "./images/final.webp";
import firstQuarter from "./images/first-quarter.webp";

const liveShot: Shot = { src: firstQuarter, alt: "Packers and Bills tied at 0 in the first quarter, drawn in LEDs", frame: "screen" };

export const raspiScore = defineProject({
  slug: "raspiscore",
  title: "RaspiScore",
  kind: "LED scoreboard",
  summary: "A scoreboard for a 128 × 64 LED display that moves through live games and headlines. It currently runs in an emulator.",
  face: { family: "var(--font-raspiscore)", weight: 400, tracking: "0", scale: { tile: 0.76, large: 0.52 } },
  theme: { bg: "#E8D98F", ink: "#201D11" },
  tile: {
    span: "narrow",
    height: 520,
    phoneHeight: 434,
    media: [
      { ...liveShot, radius: 8, at: { x: 28, y: 92, w: 379 }, phoneAt: { x: 20, y: 76, w: 318 } },
      { src: final, alt: "Ravens 32, Buccaneers 33, final", frame: "screen", radius: 8, at: { x: 28, y: 302, w: 379 }, phoneAt: { x: 20, y: 255, w: 318 } },
    ],
  },
  opening: [liveShot],
  links: [{ label: "GitHub", href: "https://github.com/blakealmanza/RaspiScore" }],
});
