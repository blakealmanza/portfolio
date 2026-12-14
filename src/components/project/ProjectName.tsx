import { ViewTransition, type ViewTransitionClass } from "react";
import type { Project } from "@/projects/types";
import { faceStyle, projectName } from "./theme";
import styles from "./ProjectName.module.css";

/**
 * A project's name in its own typeface. Each word travels between pages as its own piece, so a name set on one line in
 * a tile can arrive stacked on two.
 */
export function ProjectName({ project, share, stacked = false }: { project: Project; share: ViewTransitionClass; stacked?: boolean }) {
  const scale = project.face.scale?.[stacked ? "large" : "tile"];

  return (
    <span className={stacked ? styles.stacked : styles.inline} style={{ ...faceStyle(project.face), fontSize: scale && `${scale}em` }}>
      {projectName(project).split(" ").map((word, index) => (
        <span key={word}>
          {index > 0 && " "}
          <ViewTransition name={`band-title-${project.slug}-${index}`} share={share} default="none">
            <span className={styles.word}>{word}</span>
          </ViewTransition>
        </span>
      ))}
    </span>
  );
}
