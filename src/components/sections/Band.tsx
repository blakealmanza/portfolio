import type { ReactNode } from "react";
import { cx, vars } from "@/lib/css";
import { Container, Split } from "../primitives";
import styles from "./Band.module.css";

type BandProps = {
  bg: string;
  ink: string;
  /** Its secondary text. */
  soft: string;
  columns?: string;
  /** Stacks the copy over the picture, which runs off the band's bottom edge as if it carries on. */
  bleed?: boolean;
  className?: string;
  children: ReactNode;
};

/** A section in the product's own colour, the full width of the window. */
export function Band({ bg, ink, soft, columns = "minmax(0, 1028fr) minmax(0, 268fr)", bleed = false, className, children }: BandProps) {
  return (
    <Container as="section" width="window" className={cx(styles.band, bleed && styles.bleed, className)} style={vars({ "--bg": bg, "--ink": ink, "--soft": soft })} data-chrome>
      <Container className={cx(bleed && styles.stacked)}>{bleed ? children : <Split columns={columns}>{children}</Split>}</Container>
    </Container>
  );
}
