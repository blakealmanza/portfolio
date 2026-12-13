import { Grid } from "../primitives";
import type from "@/styles/type.module.css";
import styles from "./Figures.module.css";

/** Numbers and one-word facts, set large in ruled columns. */
export function Figures({ items }: { items: { value: string; label: string }[] }) {
  return (
    <Grid as="ul" ruled columns={items.length}>
      {items.map((item) => (
        <li key={item.label}>
          <p className={type.figure}>{item.value}</p>
          <p className={styles.label}>{item.label}</p>
        </li>
      ))}
    </Grid>
  );
}
