import type { ReactNode } from "react";
import { cx } from "@/lib/css";
import link from "@/styles/link.module.css";

/** A link that opens in a new tab, and says so to screen readers. `label` is its full name there. */
export function ExternalLink({ href, label, className, children }: { href: string; label: string; className?: string; children: ReactNode }) {
  return (
    <a className={cx(link.link, className)} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}>
      {children}
    </a>
  );
}
