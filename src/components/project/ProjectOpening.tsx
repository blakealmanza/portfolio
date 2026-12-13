import { ViewTransition } from "react";
import { vars } from "@/lib/css";
import type { Project } from "@/projects/types";
import { Container } from "../primitives";
import { ExternalLink } from "../site/ExternalLink";
import { BandPlate } from "./BandPlate";
import { ProjectName } from "./ProjectName";
import styles from "./ProjectOpening.module.css";
import { ShotRow } from "./ShotRow";
import { projectName, themeStyle } from "./theme";
import { pageShare } from "./transitions";

/** The first screen of a case study: the project's colour, its name and links, and the product shown whole. */
export function ProjectOpening({ project }: { project: Project }) {
  // The longest word sets how large the name can go on a phone.
  const longest = Math.max(...projectName(project).split(" ").map((word) => word.length));

  return (
    <>
      <BandPlate project={project} />
      <ViewTransition name={`band-${project.slug}`} share={pageShare("band")} default="none">
        <header className={styles.opening} style={themeStyle(project.theme)} data-chrome>
          <Container className={styles.inner}>
            <div className={styles.copy}>
              <h1 className={styles.name} style={vars({ "--longest": longest })}>
                <ProjectName project={project} share={pageShare("band-part")} stacked />
              </h1>
              <p className={styles.summary}>{project.summary}</p>
              {project.links.length > 0 && (
                <div className={styles.links}>
                  {project.links.map((link) => (
                    <ExternalLink key={link.href} href={link.href} label={`${link.label} for ${project.title}`}>
                      {link.label}
                    </ExternalLink>
                  ))}
                </div>
              )}
            </div>
            <ShotRow
              project={project}
              share={pageShare("band-part")}
              priority
              sizes={{ whole: "(max-width: 900px) 100vw, 60vw", phone: "(max-width: 900px) 45vw, 360px" }}
              className={styles.shots}
            />
          </Container>
        </header>
      </ViewTransition>
    </>
  );
}
