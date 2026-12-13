import type { ElementType, ReactNode } from "react";
import { cx, vars } from "@/lib/css";
import styles from "./Grid.module.css";

type GridProps = {
  as?: ElementType;
  /** How many equal columns, or a template for unequal ones. */
  columns: number | string;
  /** The size of window it drops to one column on. */
  stack?: "tablet" | "phone";
  /** Draws a line above each item. */
  ruled?: boolean;
  className?: string;
  children: ReactNode;
};

/** Items side by side, in one column on small screens. */
export function Grid({ as: Element = "div", columns, stack = "tablet", ruled = false, className, children }: GridProps) {
  return (
    <Element className={cx(styles.grid, styles[stack], ruled && styles.ruled, className)} style={vars({ "--grid-columns": typeof columns === "number" ? `repeat(${columns}, minmax(0, 1fr))` : columns })}>
      {children}
    </Element>
  );
}
