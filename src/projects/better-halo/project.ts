import { defineProject, type Shot } from "../types";
import classCard from "./images/class-card.webp";
import dashboard from "./images/dashboard.webp";

const dashboardShot: Shot = { src: dashboard, alt: "Halo student home in a dark theme with orange accents", frame: "screen" };

export const betterHalo = defineProject({
  slug: "better-halo",
  title: "Better Halo",
  kind: "Browser extension",
  summary: "A browser extension that makes Halo, the site GCU students use for every class, easier to live with.",
  origin: { annoyance: "A clunky school portal", value: "1,100+", label: "students using it" },
  face: { family: "var(--font-inter)", weight: 600, tracking: "-0.04em" },
  theme: { bg: "#FEC79E", ink: "#251A13" },
  tile: {
    span: "wide",
    height: 667,
    phoneHeight: 515,
    media: [
      { ...dashboardShot, radius: 12, at: { x: 28, y: 106, w: 833 }, phoneAt: null },
      { src: classCard, alt: "Better Halo class card with an overdue quiz", frame: "screen", radius: 12, at: null, phoneAt: { x: 20, y: 76, w: 318 } },
    ],
  },
  opening: [dashboardShot],
  links: [
    { label: "Chrome Web Store", href: "https://chromewebstore.google.com/detail/goofpkaenamaankebgoegfghpkaolchj" },
    { label: "betterhalo.app", href: "https://www.betterhalo.app" },
  ],
});
