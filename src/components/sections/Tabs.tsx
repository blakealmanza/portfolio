import { Card } from "../primitives";
import { cx } from "@/lib/css";
import type from "@/styles/type.module.css";
import styles from "./Tabs.module.css";

/** Screens an app had, with the ones that were cut struck out. */
export function Tabs({ items }: { items: { name: string; detail?: string; cut?: boolean }[] }) {
  return (
    <div className={styles.tabs}>
      {items.map(({ name, detail, cut }) => (
        <Card key={name} as="p" tone={cut ? "dashed" : "white"} className={cx(type.item, styles.tab)}>
          {cut ? <s>{name}</s> : name}
          {detail && <span className={cx(type.small, styles.detail)}>{detail}</span>}
        </Card>
      ))}
    </div>
  );
}
