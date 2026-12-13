import type { CSSProperties, ElementType, ReactNode } from "react";
import { cx } from "@/lib/css";
import styles from "./Card.module.css";

type CardProps = {
  as?: ElementType;
  /** What it looks like: a warm panel, a white card that floats on one, a hairline frame, or a dashed outline for something absent. */
  tone?: "panel" | "white" | "outline" | "dashed";
  /** Space inside it. Defaults to what suits the tone. */
  padding?: "none" | "small" | "large";
  /** `center` sets its children in a centred row, `rows` in a list with a rule between each. */
  layout?: "block" | "center" | "rows";
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

/** Every surface on the site. Nothing else sets a panel's or card's background, corners, shadow or padding. */
export function Card({ as: Element = "div", tone = "panel", padding = tone === "white" || tone === "dashed" ? "small" : "large", layout = "block", className, style, children }: CardProps) {
  return (
    <Element className={cx(styles[tone], styles[padding], styles[layout], className)} style={style}>
      {children}
    </Element>
  );
}
