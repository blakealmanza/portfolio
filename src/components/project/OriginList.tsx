import Link from "next/link";
import { projectPath, projects } from "@/projects";
import styles from "./OriginList.module.css";
import { faceStyle, projectName, themeStyle } from "./theme";
import { fadeTypes } from "./transitions";

/** What some projects began with: the annoyance, the project that fixed it, and one number. Each row opens its case study. */
export function OriginList() {
  return (
    <ul className={styles.list}>
      {projects.map(
        (project) =>
          project.origin && (
            <li key={project.slug}>
              <Link href={projectPath(project)} transitionTypes={fadeTypes} className={styles.row}>
                <span className={styles.annoyance}>{project.origin.annoyance}</span>{" "}
                <span className={styles.name} style={{ ...themeStyle(project.theme), ...faceStyle(project.face) }}>
                  {projectName(project)}
                </span>{" "}
                <span className={styles.result}>
                  <span className={styles.value}>{project.origin.value}</span> <span className={styles.label}>{project.origin.label}</span>
                </span>
              </Link>
            </li>
          ),
      )}
    </ul>
  );
}
