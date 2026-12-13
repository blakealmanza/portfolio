import type { ReactNode } from "react";
import styles from "./Captioned.module.css";
import { Reveal } from "./Reveal";

/** A picture or diagram, and the line under it. */
export function Captioned({ caption, children }: { caption?: string; children: ReactNode }) {
  return (
    <Reveal className={styles.figure}>
      {children}
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </Reveal>
  );
}
