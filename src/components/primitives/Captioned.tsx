import type { ReactNode } from "react";
import { cx } from "@/lib/css";
import styles from "./Captioned.module.css";
import { ItemLabel } from "./ItemLabel";
import { Reveal } from "./Reveal";

type CaptionedProps = { children: ReactNode } & ({ caption?: string; title?: never } | { caption: string; title: string });

/** A picture or diagram, and the line under it, which can have a short title of its own. */
export function Captioned({ title, caption, children }: CaptionedProps) {
  return (
    <Reveal className={cx(styles.figure, title && styles.titled)}>
      {children}
      {caption && <figcaption className={styles.caption}>{title ? <ItemLabel as="h3" title={title} detail={caption} /> : caption}</figcaption>}
    </Reveal>
  );
}
