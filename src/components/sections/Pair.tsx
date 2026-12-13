import type { ReactNode } from "react";
import { Card, Grid, Reveal, Stack, StoryCopy } from "../primitives";
import styles from "./Pair.module.css";

/** Two panels side by side, each with its copy underneath. */
export function Pair({ children }: { children: ReactNode }) {
  return (
    <Grid as="section" columns={2} stack="phone" className={styles.pair}>
      {children}
    </Grid>
  );
}

export function PairItem({ title, text, className, children }: { title: string; text: string; className?: string; children: ReactNode }) {
  return (
    <Reveal>
      <Stack>
        <Card layout="center" className={className}>
          {children}
        </Card>
        <StoryCopy small title={title}>
          {text}
        </StoryCopy>
      </Stack>
    </Reveal>
  );
}
