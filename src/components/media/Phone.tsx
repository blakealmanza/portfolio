import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { cx } from "@/lib/css";
import styles from "./Phone.module.css";
import { ShotFrame } from "./ShotFrame";

/** A screenshot in a phone. Its width is --w. */
export function Phone({ src, alt, className }: { src: StaticImageData; alt: string; className?: string }) {
  return <ShotFrame shot={{ src, alt, frame: "phone" }} sizes="(max-width: 900px) 50vw, 330px" className={cx(styles.phone, className)} />;
}

/** Phones side by side. */
export function Phones({ children }: { children: ReactNode }) {
  return <div className={styles.row}>{children}</div>;
}
