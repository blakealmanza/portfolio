import Image from "next/image";
import type { CSSProperties } from "react";
import type { Shot } from "@/content/types";
import styles from "./ShotFrame.module.css";

/** A picture of a product shown as the object it is: a window, a phone, a device, or a bare render. Sized by --w. */
export function ShotFrame({ shot, sizes, priority = false, className = "", style }: { shot: Shot; sizes: string; priority?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <span className={`${styles.frame} ${styles[shot.frame]} ${className}`} style={{ "--ratio": shot.width / shot.height, ...style } as CSSProperties}>
      <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} quality={90} priority={priority} />
    </span>
  );
}
