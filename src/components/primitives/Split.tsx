import type { ReactNode } from "react";
import { cx, vars } from "@/lib/css";
import styles from "./Split.module.css";

/** Copy on one side and a picture on the other, in whichever order they are given. On small screens the copy leads. */
export function Split({ columns, className, children }: { columns: string; className?: string; children: ReactNode }) {
  return (
    <div className={cx(styles.split, className)} style={vars({ "--split-columns": columns })}>
      {children}
    </div>
  );
}
