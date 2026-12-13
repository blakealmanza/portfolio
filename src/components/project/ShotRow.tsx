import { ViewTransition, type ViewTransitionClass } from "react";
import { cx } from "@/lib/css";
import type { Project } from "@/projects/types";
import { ShotFrame } from "../media";
import styles from "./ShotRow.module.css";

type ShotRowProps = {
  project: Project;
  share: ViewTransitionClass;
  /** The `sizes` of a picture that fills the row, and of one of two phones in it. */
  sizes: { whole: string; phone: string };
  priority?: boolean;
  className?: string;
  shotClassName?: string;
};

/** The one or two pictures a case study opens on. The first travels between pages. */
export function ShotRow({ project, share, sizes, priority, className, shotClassName }: ShotRowProps) {
  const phones = project.opening[0].frame === "phone";

  return (
    <span className={cx(styles.row, className)}>
      <span className={cx(styles.shots, phones && styles.phones)}>
        {project.opening.map((shot, index) => {
          const frame = <ShotFrame shot={shot} priority={priority} sizes={phones ? sizes.phone : sizes.whole} className={cx(styles.shot, shotClassName)} />;
          return index === 0 ? (
            <ViewTransition key={shot.src.src} name={`band-screen-${project.slug}`} share={share} default="none">
              {frame}
            </ViewTransition>
          ) : (
            <span key={shot.src.src}>{frame}</span>
          );
        })}
      </span>
    </span>
  );
}
