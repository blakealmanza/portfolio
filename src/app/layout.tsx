import type { Metadata } from "next";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { fontVariables } from "@/styles/fonts";
import "@/styles/tokens.css";
import "@/styles/globals.css";
import "@/styles/transitions.css";

export const metadata: Metadata = {
  metadataBase: site.url ? new URL(site.url) : undefined,
  applicationName: site.name,
  ...pageMetadata({ title: site.title, description: site.description, path: "/" }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fontVariables} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
