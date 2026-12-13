import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cx } from "@/lib/css";
import styles from "./Container.module.css";

type ContainerProps = ComponentPropsWithoutRef<"div"> & { as?: ElementType; width?: "page" | "window"; "data-chrome"?: boolean };

/** Holds content to the page's width. `width="window"` does the opposite, and breaks out of it to the window's edges. */
export function Container({ as: Element = "div", width = "page", className, ...rest }: ContainerProps) {
  return <Element className={cx(styles[width], className)} {...rest} />;
}
