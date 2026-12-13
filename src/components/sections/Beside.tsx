import type { ReactNode } from "react";
import { Card, Split } from "../primitives";

/** A panel with copy on one side and a picture on the other, in whichever order they are given. */
export function Beside({ columns = "minmax(0, 376fr) minmax(0, 824fr)", children }: { columns?: string; children: ReactNode }) {
  return (
    <Card as="section">
      <Split columns={columns}>{children}</Split>
    </Card>
  );
}
