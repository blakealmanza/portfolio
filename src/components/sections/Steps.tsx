import type { ReactNode } from "react";
import { cx, vars } from "@/lib/css";
import { Captioned, Card, ItemLabel, type Label } from "../primitives";
import styles from "./Steps.module.css";

type Step = {
  key: string;
  visual: ReactNode;
  labels: Label[];
  /** Draws its own line to the next stop. */
  joins?: boolean;
};

/** One thing followed from place to place: each stop shows what it looks like there, joined by a line. `gap` is at 1440. */
export function Steps({ columns, gap, caption, items }: { columns: string; gap: number; caption?: string; items: Step[] }) {
  return (
    <Captioned caption={caption}>
      <Card as="ol" className={styles.steps} style={vars({ "--columns": columns, "--step-gap": `${((gap / 1440) * 100).toFixed(2)}vw` })}>
        {items.map((item) => (
          <li key={item.key} className={cx(styles.step, item.joins && styles.joins)}>
            <div className={styles.visual}>{item.visual}</div>
            <div className={styles.labels}>
              {item.labels.map((label) => (
                <div key={label.title}>
                  <ItemLabel {...label} />
                </div>
              ))}
            </div>
          </li>
        ))}
      </Card>
    </Captioned>
  );
}
