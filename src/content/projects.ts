import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "better-halo",
    title: "Better Halo",
    kind: "Browser extension",
    summary: "A browser extension that makes Halo, the site GCU students use for every class, easier to live with.",
    face: { family: "var(--font-inter)", weight: 600, tracking: "-0.04em" },
    theme: { bg: "#FEC79E", ink: "#251A13" },
    tile: {
      span: "wide",
      height: 667,
      phoneHeight: 515,
      media: [
        { src: "/projects/better-halo/dashboard.webp", width: 2880, height: 1800, alt: "Halo student home in a dark theme with orange accents", frame: "screen", radius: 12, at: { x: 28, y: 106, w: 833 }, phoneAt: null },
        { src: "/projects/better-halo/class-card.webp", width: 758, height: 990, alt: "Better Halo class card with an overdue quiz", frame: "screen", radius: 12, at: null, phoneAt: { x: 20, y: 76, w: 318 } },
      ],
    },
    opening: [
      { src: "/projects/better-halo/dashboard.webp", width: 2880, height: 1800, alt: "Halo student home in a dark theme with orange accents", frame: "screen" },
    ],
    links: [
      { label: "Chrome Web Store", href: "https://chromewebstore.google.com/detail/goofpkaenamaankebgoegfghpkaolchj" },
      { label: "betterhalo.app", href: "https://www.betterhalo.app" },
    ],
  },
  {
    slug: "priceright",
    title: "PriceRight",
    kind: "Pricing app",
    summary: "An app that helps businesses work out what products cost to make and what to sell them for.",
    face: { family: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI Variable Display", "Segoe UI", Roboto, var(--font-sans)', weight: 700, tracking: "-0.035em" },
    theme: { bg: "#A1E6C3", ink: "#13201A" },
    tile: {
      span: "narrow",
      height: 667,
      phoneHeight: 590,
      media: [
        { src: "/projects/priceright/price.webp", width: 1206, height: 2622, alt: "PriceRight product page with a recommended price of $25.95", frame: "phone", at: { x: 86, y: 94, w: 264 }, phoneAt: { x: 61, y: 78, w: 236 } },
      ],
    },
    opening: [
      { src: "/projects/priceright/price.webp", width: 1206, height: 2622, alt: "PriceRight product page with a recommended price of $25.95", frame: "phone" },
      { src: "/projects/priceright/catalog.webp", width: 1206, height: 2622, alt: "PriceRight product list with prices and costs", frame: "phone" },
    ],
    links: [],
  },
  {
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
        { src: "/projects/mosaic/device.webp", width: 1548, height: 742, alt: "Mosaic desk display showing a review request beside its knob", frame: "device", at: { x: 84, y: 156, w: 660 }, phoneAt: { x: 20, y: 76, w: 318 } },
        { src: "/projects/mosaic/exploded.webp", width: 920, height: 1160, alt: "Mosaic taken apart to show its enclosure, boards, knob and light ring", frame: "bare", at: { x: 838, y: 66, w: 402 }, phoneAt: null },
      ],
    },
    opening: [
      { src: "/projects/mosaic/device.webp", width: 1548, height: 742, alt: "Mosaic desk display showing a review request beside its knob", frame: "device" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/mosaic-device/mosaic" }],
  },
  {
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
        { src: "/projects/golf-caddie/play.webp", width: 786, height: 1706, alt: "Golf Caddie hole map with distances to two targets", frame: "phone", at: { x: 86, y: 94, w: 264 }, phoneAt: { x: 61, y: 78, w: 236 } },
      ],
    },
    opening: [
      { src: "/projects/golf-caddie/play.webp", width: 786, height: 1706, alt: "Golf Caddie hole map with distances to two targets", frame: "phone" },
      { src: "/projects/golf-caddie/home.webp", width: 786, height: 1706, alt: "Golf Caddie home screen with recent rounds", frame: "phone" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/blakealmanza/GolfCaddie" }],
  },
  {
    slug: "sideline",
    title: "Sideline",
    kind: "Sports multiviewer",
    summary: "A Mac app that plays up to four live games at once and moves the sound to whichever one matters most.",
    face: { family: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI Variable Display", "Segoe UI", Roboto, var(--font-sans)', weight: 700, tracking: "-0.035em" },
    theme: { bg: "#BAD7FE", ink: "#161D27" },
    tile: {
      span: "wide",
      height: 667,
      phoneHeight: 309,
      media: [
        { src: "/projects/sideline/grid.webp", width: 2620, height: 1722, alt: "Sideline playing four college football games in a grid", frame: "screen", at: { x: 28, y: 92, w: 833 }, phoneAt: { x: 20, y: 76, w: 318 } },
      ],
    },
    opening: [
      { src: "/projects/sideline/grid.webp", width: 2620, height: 1722, alt: "Sideline playing four college football games in a grid", frame: "screen" },
    ],
    links: [],
  },
  {
    slug: "wsbri",
    title: "Washington State Barrel Racing Info",
    kind: "Event calendar",
    summary: "Event schedules, arenas and producer notices for Washington barrel racers, all in one place.",
    shortTitle: "WSBRI",
    face: { family: "var(--font-martel)", weight: 400, tracking: "0" },
    theme: { bg: "#E8D4BB", ink: "#231B11" },
    tile: {
      span: "narrow",
      height: 520,
      phoneHeight: 369,
      media: [
        { src: "/projects/wsbri/event-card.webp", width: 758, height: 642, alt: "WSBRI event details with registration", frame: "screen", radius: 9, at: { x: 28, y: 133, w: 379 }, phoneAt: { x: 20, y: 76, w: 318 } },
      ],
    },
    opening: [
      { src: "/projects/wsbri/calendar.webp", width: 2880, height: 1970, alt: "WSBRI calendar of barrel racing events, shown with sample events", frame: "screen" },
    ],
    links: [{ label: "Live site", href: "https://www.wsbarrelracing.com" }],
  },
  {
    slug: "annies-house-farm-sitting",
    title: "Annie’s House + Farm Sitting",
    kind: "Booking website",
    summary: "A website with booking inquiries for a farm, house and pet sitting business in Snohomish County, WA.",
    shortTitle: "Annie’s",
    face: { family: "Georgia, \"Times New Roman\", serif", weight: 400, tracking: "-0.03em" },
    theme: { bg: "#C3D1AE", ink: "#1A1F13" },
    tile: {
      span: "narrow",
      height: 520,
      phoneHeight: 497,
      media: [
        { src: "/projects/annies-house-farm-sitting/booking-calendar.webp", width: 782, height: 976, alt: "Annie’s booking calendar with busy days crossed out", frame: "screen", radius: 7, at: { x: 52, y: 88, w: 330 }, phoneAt: { x: 20, y: 76, w: 318 } },
      ],
    },
    opening: [
      { src: "/projects/annies-house-farm-sitting/home.webp", width: 2880, height: 1800, alt: "Annie’s House + Farm Sitting homepage", frame: "screen" },
    ],
    links: [],
  },
  {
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
        { src: "/projects/kimbo-learning/clue.webp", width: 1106, height: 1020, alt: "Kimbo asking the reader which clue to follow", frame: "screen", radius: 16, at: { x: 28, y: 119, w: 379 }, phoneAt: { x: 20, y: 76, w: 318 } },
      ],
    },
    opening: [
      { src: "/projects/kimbo-learning/dashboard.webp", width: 2880, height: 1800, alt: "Kimbo adventure desk with stories to continue", frame: "screen" },
    ],
    links: [],
  },
];
