import { defineProject, type Shot } from "../types";
import mothership from "./images/mothership.webp";

const albumShot: Shot = { src: mothership, alt: "Mothership album page, lit red by its cover", frame: "screen" };

export const musicApp = defineProject({
  slug: "music-app",
  title: "Music App",
  kind: "Record library",
  summary: "A record library where every album page takes its color from the cover, and every track has room for a conversation.",
  face: { family: "var(--font-onest)", weight: 600, tracking: "-0.04em" },
  theme: { bg: "#FEC2D3", ink: "#26191C" },
  tile: {
    span: "wide",
    height: 600,
    phoneHeight: 275,
    media: [
      { ...albumShot, at: { x: 28, y: 103, w: 833 }, phoneAt: { x: 20, y: 76, w: 318 } },
    ],
  },
  opening: [albumShot],
  links: [{ label: "Live site", href: "https://musicapp.blakealmanza.dev" }],
});
