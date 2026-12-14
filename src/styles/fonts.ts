import { Barlow_Semi_Condensed, Host_Grotesk, Inter, Manrope, Martel, Onest, Poppins } from "next/font/google";
import localFont from "next/font/local";

const hostGrotesk = Host_Grotesk({ subsets: ["latin"], display: "swap", variable: "--font-sans" });

// Each project's own display typeface, used only for that product's name.
const inter = Inter({ subsets: ["latin"], weight: "600", display: "swap", variable: "--font-inter" });
const martel = Martel({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-martel" });
const manrope = Manrope({ subsets: ["latin"], weight: "700", display: "swap", variable: "--font-manrope" });
const barlow = Barlow_Semi_Condensed({ subsets: ["latin"], weight: "600", display: "swap", variable: "--font-barlow" });
const poppins = Poppins({ subsets: ["latin"], weight: "700", display: "swap", variable: "--font-poppins" });
const onest = Onest({ subsets: ["latin"], weight: "600", display: "swap", variable: "--font-onest" });
// Only the letters in the name, in the typeface RaspiScore draws its scores with. Credited in the README.
const raspiscore = localFont({ src: "../app/fonts/RaspiScore.woff2", weight: "400", display: "swap", variable: "--font-raspiscore" });

/** Class names that define every typeface's variable, for the root element. */
export const fontVariables = [hostGrotesk, inter, martel, manrope, barlow, poppins, onest, raspiscore].map((font) => font.variable).join(" ");
