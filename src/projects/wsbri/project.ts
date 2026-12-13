import { defineProject } from "../types";
import calendar from "./images/calendar.webp";
import eventCard from "./images/event-card.webp";

export const wsbri = defineProject({
  slug: "wsbri",
  title: "Washington State Barrel Racing Info",
  kind: "Event calendar",
  summary: "Event schedules, arenas and producer notices for Washington barrel racers, all in one place.",
  origin: { annoyance: "Schedules scattered across three websites", value: "200+", label: "users, one calendar" },
  shortTitle: "WSBRI",
  face: { family: "var(--font-martel)", weight: 400, tracking: "0" },
  theme: { bg: "#E8D4BB", ink: "#231B11" },
  tile: {
    span: "narrow",
    height: 520,
    phoneHeight: 369,
    media: [
      { src: eventCard, alt: "WSBRI event details with registration", frame: "screen", radius: 9, at: { x: 28, y: 133, w: 379 }, phoneAt: { x: 20, y: 76, w: 318 } },
    ],
  },
  opening: [{ src: calendar, alt: "WSBRI calendar of barrel racing events, shown with sample events", frame: "screen" }],
  links: [{ label: "Live site", href: "https://www.wsbarrelracing.com" }],
});
