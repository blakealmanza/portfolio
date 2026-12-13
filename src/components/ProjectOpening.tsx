import { ViewTransition, type CSSProperties } from "react";
import type { Project } from "@/content/types";
import { BandPlate } from "./BandPlate";
import { projectName, themeStyle } from "./project";
import { ProjectName } from "./ProjectName";
import styles from "./ProjectOpening.module.css";
import { ShotFrame } from "./ShotFrame";
import { pageShare } from "./transitions";

/** The first screen of a case study: the project's colour, its name and links, and the product shown whole. */
export function ProjectOpening({ project }: { project: Project }) {
  const phones = project.opening[0].frame === "phone";
  // The longest word sets how large the name can go on a phone.
  const longest = Math.max(...projectName(project).split(" ").map((word) => word.length));

  return (
    <>
      <BandPlate project={project} />
      <ViewTransition name={`band-${project.slug}`} share={pageShare("band")} default="none">
        <header className={styles.opening} style={themeStyle(project.theme)} data-chrome>
          <div className={styles.inner}>
            <div className={styles.copy}>
              <h1 className={styles.name} style={{ "--longest": longest } as CSSProperties}>
                <ProjectName project={project} share={pageShare("band-part")} stacked />
              </h1>
              <p className={styles.summary}>{project.summary}</p>
              {project.links.length > 0 && (
                <div className={styles.links}>
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`${link.label} for ${project.title} (opens in a new tab)`}>
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <div className={styles.media}>
              <div className={`${styles.shots} ${phones ? styles.phones : ""}`}>
                {project.opening.map((shot, index) => {
                  const frame = (
                    <ShotFrame
                      shot={shot}
                      priority
                      sizes={phones ? "(max-width: 900px) 45vw, 360px" : "(max-width: 900px) 100vw, 60vw"}
                      className={styles.shot}
                    />
                  );
                  return index === 0 ? (
                    <ViewTransition key={shot.src} name={`band-screen-${project.slug}`} share={pageShare("band-part")} default="none">
                      {frame}
                    </ViewTransition>
                  ) : (
                    <span key={shot.src}>{frame}</span>
                  );
                })}
              </div>
            </div>
          </div>
        </header>
      </ViewTransition>
    </>
  );
}
