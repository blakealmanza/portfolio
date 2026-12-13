import type { ElementType, ReactNode } from "react";
import { cx } from "@/lib/css";
import styles from "./Stack.module.css";

/** Copy and what it introduces, one above the other. `large` is the space under a statement. */
export function Stack({ as: Element = "div", gap = "medium", className, children }: { as?: ElementType; gap?: "medium" | "large"; className?: string; children: ReactNode }) {
  return <Element className={cx(styles.stack, styles[gap], className)}>{children}</Element>;
}
