import Link from "next/link";
import { ViewTransition } from "react";
import { projectPath } from "@/projects";
import type { Project } from "@/projects/types";
import { Container } from "../primitives";
import { BandPlate } from "./BandPlate";
import styles from "./NextProject.module.css";
import { ProjectName } from "./ProjectName";
import { ShotRow } from "./ShotRow";
import { themeStyle } from "./theme";
import { nextShare, openTypes } from "./transitions";

/** Where a case study ends: the next project, as a band of its colour that grows into its opening. */
export function NextProject({ project }: { project: Project }) {
  return (
    <nav aria-label="Next project">
      <BandPlate project={project} />
      <ViewTransition name={`band-${project.slug}`} share={nextShare("band")} default="none">
        <Link className={styles.band} href={projectPath(project)} transitionTypes={openTypes(project.slug, "case-next")} style={themeStyle(project.theme)} data-chrome>
          <Container as="span" className={styles.inner}>
            <span>
              <span className={styles.label}>Next project</span>
              <span className={styles.name}>
                <ProjectName project={project} share={nextShare("band-part")} stacked />
              </span>
              <span className={styles.kind}>{project.kind}</span>
            </span>
            <ShotRow
              project={project}
              share={nextShare("band-part")}
              sizes={{ whole: "(max-width: 640px) 92vw, 760px", phone: "(max-width: 640px) 45vw, 210px" }}
              className={styles.shots}
              shotClassName={styles.shot}
            />
          </Container>
        </Link>
      </ViewTransition>
    </nav>
  );
}
