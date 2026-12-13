import type { CSSProperties } from "react";

/** Joins class names, skipping any that are off. */
export const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

/** CSS custom properties as an inline style. */
export const vars = (values: Record<`--${string}`, string | number | undefined>) => values as CSSProperties;
