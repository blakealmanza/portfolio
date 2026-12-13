import { Fragment, type ReactNode } from "react";
import { vars } from "@/lib/css";
import { Card, ItemLabel, Reveal, type Label } from "../primitives";
import styles from "./Annotated.module.css";

/** A label, which side of the picture it stands on and how far down, and the point it names. */
export type Pointer = Label & { side: "left" | "right"; y: number; to: [x: number, y: number] };

type AnnotatedProps = {
  height: number;
  labels: Pointer[];
  /** Where the lines start on each side, and how wide the labels are. */
  edges: { left: number; right: number; text: number };
  /** The picture's left, top and width. */
  picture: [x: number, y: number, width: number];
  /** The picture's widest, in pixels, when it stands above the labels. */
  small: number;
  children: ReactNode;
};

const stageWidth = 1344;

/**
 * A picture with a line from each label to the part it names. Positions are drawn on a stage 1344 wide. On small
 * screens the lines go, and the labels list under the picture.
 */
export function Annotated({ height, labels, edges, picture, small, children }: AnnotatedProps) {
  const x = (value: number) => `${(value / stageWidth) * 100}%`;
  const y = (value: number) => `${(value / height) * 100}%`;

  return (
    <Reveal>
      <Card padding="none" className={styles.stage} style={vars({ "--ratio": `${stageWidth} / ${height}`, "--label": x(edges.text), "--small": `${small}px` })}>
        <div className={styles.subject} style={{ left: x(picture[0]), top: y(picture[1]), ...vars({ "--drawn": `${(picture[2] / stageWidth) * 100}cqw` }) }}>
          {children}
        </div>
        <svg className={styles.pointers} viewBox={`0 0 ${stageWidth} ${height}`} aria-hidden="true">
          {labels.map((label) => (
            <Fragment key={label.title}>
              <path d={`M${label.side === "left" ? edges.left : edges.right} ${label.y} L${label.to[0]} ${label.to[1]}`} />
              <circle cx={label.to[0]} cy={label.to[1]} r="4.5" />
            </Fragment>
          ))}
        </svg>
        <ul className={styles.labels}>
          {labels.map((label) => (
            <li key={label.title} style={{ top: y(label.y), left: label.side === "left" ? x(48) : x(edges.right + 18) }}>
              <ItemLabel title={label.title} detail={label.detail} />
            </li>
          ))}
        </ul>
      </Card>
    </Reveal>
  );
}
