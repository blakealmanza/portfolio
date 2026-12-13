import type { ReactNode } from "react";
import { cx } from "@/lib/css";
import type from "@/styles/type.module.css";
import styles from "./ItemLabel.module.css";

export type Label = { title: string; detail: ReactNode };

/** A short title with a line about it. `paragraph` gives the line the room a sentence or two needs. */
export function ItemLabel({ title, detail, as: Title = "p", paragraph = false }: Label & { as?: "p" | "h2" | "h3"; paragraph?: boolean }) {
  return (
    <>
      <Title className={type.item}>{title}</Title>
      <p className={cx(styles.detail, paragraph && styles.paragraph)}>{detail}</p>
    </>
  );
}
