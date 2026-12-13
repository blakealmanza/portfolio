import { systemFace } from "../faces";
import { defineProject, type Shot } from "../types";
import catalog from "./images/catalog.webp";
import price from "./images/price.webp";

const priceShot: Shot = { src: price, alt: "PriceRight product page with a recommended price of $25.95", frame: "phone" };

export const priceRight = defineProject({
  slug: "priceright",
  title: "PriceRight",
  kind: "Pricing app",
  summary: "An app that helps businesses work out what products cost to make and what to sell them for.",
  origin: { annoyance: "A spreadsheet nobody trusts", value: "25+", label: "screens redesigned" },
  face: systemFace,
  theme: { bg: "#A1E6C3", ink: "#13201A" },
  tile: {
    span: "narrow",
    height: 667,
    phoneHeight: 590,
    media: [
      { ...priceShot, at: { x: 86, y: 94, w: 264 }, phoneAt: { x: 61, y: 78, w: 236 } },
    ],
  },
  opening: [
    priceShot,
    { src: catalog, alt: "PriceRight product list with prices and costs", frame: "phone" },
  ],
  links: [],
});
