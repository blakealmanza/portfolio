import type { ReactNode } from "react";
import { cx } from "@/lib/css";
import type from "@/styles/type.module.css";
import styles from "./Statement.module.css";

/** The paragraph a page opens its argument with. */
export function Statement({ children }: { children: ReactNode }) {
  return <p className={cx(type.statement, styles.statement)}>{children}</p>;
}
