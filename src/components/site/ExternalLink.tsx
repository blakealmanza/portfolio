import type { ReactNode } from "react";
import { cx } from "@/lib/css";
import link from "@/styles/link.module.css";
import { ArrowIcon } from "../primitives";
import styles from "./ExternalLink.module.css";

/** A link that opens in a new tab. The arrow says so, and screen readers hear it. `label` is its full name there. */
export function ExternalLink({ href, label, className, children }: { href: string; label: string; className?: string; children: ReactNode }) {
  return (
    <a className={cx(link.link, styles.external, className)} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}>
      {children}
      <ArrowIcon direction="up-right" size={13} />
    </a>
  );
}
