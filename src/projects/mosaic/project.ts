import { defineProject, type Shot } from "../types";
import device from "./images/device.webp";
import exploded from "./images/exploded.webp";

const deviceShot: Shot = { src: device, alt: "Mosaic desk display showing a review request beside its knob", frame: "device" };

export const mosaic = defineProject({
  slug: "mosaic",
  title: "Mosaic",
  kind: "Desk display",
  summary: "An open-source desk display that shows the notifications that need you, so you can act without switching windows.",
  face: { family: "var(--font-manrope)", weight: 700, tracking: "-0.04em" },
  theme: { bg: "#DBCAFF", ink: "#1E1B26" },
  tile: {
    span: "full",
    height: 600,
    phoneHeight: 248,
    media: [
      { ...deviceShot, at: { x: 84, y: 156, w: 660 }, phoneAt: { x: 20, y: 76, w: 318 } },
      { src: exploded, alt: "Mosaic taken apart to show its enclosure, boards, knob and light ring", frame: "bare", at: { x: 838, y: 66, w: 402 }, phoneAt: null },
    ],
  },
  opening: [deviceShot],
  links: [{ label: "GitHub", href: "https://github.com/mosaic-device/mosaic" }],
});
