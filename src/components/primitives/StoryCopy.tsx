import type { ReactNode } from "react";
import { cx } from "@/lib/css";
import type from "@/styles/type.module.css";
import styles from "./StoryCopy.module.css";

export type StoryCopyProps = {
  title: string;
  children?: ReactNode;
  /** Says which part of the story this is, above the title. */
  label?: string;
  /** For a title that shares its row with another. */
  small?: boolean;
};

/** A title and the paragraph under it. */
export function StoryCopy({ title, children, label, small = false }: StoryCopyProps) {
  return (
    <div className={styles.copy}>
      {label && <p className={styles.label}>{label}</p>}
      <h2 className={cx(small ? type.sub : type.section, !small && styles.title)}>{title}</h2>
      {children && <p className={cx(type.prose, styles.text)}>{children}</p>}
    </div>
  );
}
