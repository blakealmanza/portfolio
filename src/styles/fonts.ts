import { Barlow_Semi_Condensed, Host_Grotesk, Inter, Manrope, Martel, Onest, Poppins } from "next/font/google";

const hostGrotesk = Host_Grotesk({ subsets: ["latin"], display: "swap", variable: "--font-sans" });

// Each project's own display typeface, used only for that product's name.
const inter = Inter({ subsets: ["latin"], weight: "600", display: "swap", variable: "--font-inter" });
const martel = Martel({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-martel" });
const manrope = Manrope({ subsets: ["latin"], weight: "700", display: "swap", variable: "--font-manrope" });
const barlow = Barlow_Semi_Condensed({ subsets: ["latin"], weight: "600", display: "swap", variable: "--font-barlow" });
const poppins = Poppins({ subsets: ["latin"], weight: "700", display: "swap", variable: "--font-poppins" });
const onest = Onest({ subsets: ["latin"], weight: "600", display: "swap", variable: "--font-onest" });

/** Class names that define every typeface's variable, for the root element. */
export const fontVariables = [hostGrotesk, inter, martel, manrope, barlow, poppins, onest].map((font) => font.variable).join(" ");
