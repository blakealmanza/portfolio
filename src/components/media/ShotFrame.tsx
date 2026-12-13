import type { CSSProperties } from "react";
import { cx } from "@/lib/css";
import type { Shot } from "@/projects/types";
import { Picture } from "./Picture";
import styles from "./ShotFrame.module.css";

/** A picture of a product shown as the object it is: a window, a phone, a device, or a bare render. Sized by --w. */
export function ShotFrame({ shot, sizes, priority = false, className, style }: { shot: Shot; sizes: string; priority?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <span className={cx(styles.frame, styles[shot.frame], className)} style={{ "--ratio": shot.src.width / shot.src.height, ...style } as CSSProperties}>
      <Picture src={shot.src} alt={shot.alt} sizes={sizes} priority={priority} />
    </span>
  );
}
