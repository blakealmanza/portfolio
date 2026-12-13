import type { ReactNode } from "react";
import { Stack, Statement, StoryCopy, type StoryCopyProps } from "../primitives";

type SectionProps = { children: ReactNode } & ((Pick<StoryCopyProps, "title" | "label"> & { text?: ReactNode; statement?: never }) | { statement: ReactNode; title?: never; label?: never; text?: never });

/** The plain section: a title and its copy, or a statement, above whatever it introduces. */
export function Section({ title, label, text, statement, children }: SectionProps) {
  return (
    <Stack as="section" gap={title ? "medium" : "large"}>
      {title ? (
        <StoryCopy title={title} label={label}>
          {text}
        </StoryCopy>
      ) : (
        <Statement>{statement}</Statement>
      )}
      {children}
    </Stack>
  );
}
