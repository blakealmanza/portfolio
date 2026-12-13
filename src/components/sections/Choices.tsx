import type { ReactNode } from "react";
import { cx, vars } from "@/lib/css";
import { Card, Grid, ItemLabel, Reveal } from "../primitives";
import styles from "./Choices.module.css";
import { Section } from "./Section";

/** Choices shown: a picture of each one, with its reason underneath. Two, the first one wider, or three alike. */
export function Choices({ title, thirds = false, children }: { title: string; thirds?: boolean; children: ReactNode }) {
  return (
    <Section title={title}>
      <Grid columns={thirds ? 3 : "minmax(0, 880fr) minmax(0, 448fr)"} className={styles.choices}>
        {children}
      </Grid>
    </Section>
  );
}

/** `height` is the picture's at 1440. `bleed` starts the picture inside the panel and runs it off the bottom edge. */
export function Choice({ title, text, height, bleed = false, className, children }: { title: string; text: string; height: number; bleed?: boolean; className?: string; children: ReactNode }) {
  return (
    <Reveal>
      <Card layout="center" className={cx(styles.picture, bleed && styles.bleed, className)} style={vars({ "--h": height })}>
        {children}
      </Card>
      <ItemLabel as="h3" paragraph title={title} detail={text} />
    </Reveal>
  );
}
