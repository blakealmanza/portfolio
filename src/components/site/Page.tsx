import type { ReactNode } from "react";
import styles from "./Page.module.css";
import { SiteHeader } from "./SiteHeader";
import { ThemeChrome } from "./ThemeChrome";

/** What the homepage and every case study share: the white page, the header, and the header's changing colour. */
export function Page({ home = false, children }: { home?: boolean; children: ReactNode }) {
  return (
    // data-case-study names the page for the trip back home (styles/transitions.css).
    <main id={home ? "top" : undefined} className={styles.page} data-case-study={home ? undefined : ""} data-chrome>
      {home && (
        <a className={styles.skipLink} href="#work">
          Skip to work
        </a>
      )}
      <SiteHeader home={home} />
      <ThemeChrome pinFirstAtTop={!home} />
      {children}
    </main>
  );
}
