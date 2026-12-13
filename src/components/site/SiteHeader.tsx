import Link from "next/link";
import { ViewTransition, type ReactNode } from "react";
import { site } from "@/config/site";
import { Container } from "../primitives";
import { ExternalLink } from "./ExternalLink";
import styles from "./SiteHeader.module.css";
import link from "@/styles/link.module.css";
import { leaveTypes } from "../project/transitions";

type NavLinkProps = { home: boolean; href: string; className?: string; children: ReactNode };

/** On the homepage a plain in-page anchor; elsewhere a link home, through the return transition. */
function NavLink({ home, href, className, children }: NavLinkProps) {
  return home ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className} transitionTypes={leaveTypes}>
      {children}
    </Link>
  );
}

/**
 * The sticky header shared by every page. It wears the colour of the section beneath it (see ThemeChrome)
 * and holds still through page transitions. On the homepage its links are in-page anchors; elsewhere they lead home first.
 */
export function SiteHeader({ home = false }: { home?: boolean }) {
  const base = home ? "" : "/";

  return (
    // A pair on every page, so React always starts a transition when the page changes, even with no band to morph.
    <ViewTransition name="site-header" share="auto" default="none">
      <header data-site-header className={styles.header}>
        <Container className={styles.inner}>
          <NavLink home={home} className={styles.brand} href={home ? "#top" : "/"}>
            {site.name}
          </NavLink>
          <nav className={styles.nav} aria-label="Main">
            <NavLink home={home} className={link.link} href={`${base}#about`}>About</NavLink>
            <ExternalLink href={site.resumeHref} label="Resume (PDF)">
              Resume
            </ExternalLink>
          </nav>
        </Container>
      </header>
    </ViewTransition>
  );
}
