import { defineProject } from "../types";
import bookingCalendar from "./images/booking-calendar.webp";
import home from "./images/home.webp";

export const annies = defineProject({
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
      { src: bookingCalendar, alt: "Annie’s booking calendar with busy days crossed out", frame: "screen", radius: 7, at: { x: 52, y: 88, w: 330 }, phoneAt: { x: 20, y: 76, w: 318 } },
    ],
  },
  opening: [{ src: home, alt: "Annie’s House + Farm Sitting homepage", frame: "screen" }],
  links: [],
});
