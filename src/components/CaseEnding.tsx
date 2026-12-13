import Link from "next/link";
import { ViewTransition } from "react";
import { contact, site } from "@/config/site";
import type { Project } from "@/content/types";
import { BandPlate } from "./BandPlate";
import styles from "./CaseEnding.module.css";
import { themeStyle } from "./project";
import { ProjectName } from "./ProjectName";
import { ShotFrame } from "./ShotFrame";
import { nextShare, openTypes } from "./transitions";

/** The end of a case study: the next project, as a band of its colour that grows into its opening, then the footer. */
export function CaseEnding({ next }: { next: Project }) {
  return (
    <>
      <nav aria-label="Next project">
        <NextBand project={next} />
      </nav>
      <footer className={styles.footer}>
        <h2 className={styles.title}>Get in touch</h2>
        <ul className={styles.links}>
          <li>
            <a className={styles.link} href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </li>
          {[
            { label: "Resume", name: "Resume (PDF)", href: site.resumeHref },
            { label: "LinkedIn", name: "LinkedIn", href: contact.linkedin },
            { label: "GitHub", name: "GitHub", href: contact.github },
          ].map((link) => (
            <li key={link.label}>
              <a className={styles.link} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`${link.name} (opens in a new tab)`}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </>
  );
}

function NextBand({ project }: { project: Project }) {
  const phones = project.opening[0].frame === "phone";

  return (
    <>
      <BandPlate project={project} />
      <ViewTransition name={`band-${project.slug}`} share={nextShare("band")} default="none">
        <Link className={styles.band} href={`/projects/${project.slug}`} transitionTypes={openTypes(project.slug, "case-next")} style={themeStyle(project.theme)} data-chrome>
          <span className={styles.inner}>
            <span>
              <span className={styles.label}>Next project</span>
              <span className={styles.name}>
                <ProjectName project={project} share={nextShare("band-part")} stacked />
              </span>
              <span className={styles.kind}>{project.kind}</span>
            </span>
            <span className={styles.media}>
              <span className={`${styles.shots} ${phones ? styles.phones : ""}`}>
                {project.opening.map((shot, index) => {
                  const frame = <ShotFrame shot={shot} sizes={phones ? "(max-width: 640px) 45vw, 210px" : "(max-width: 640px) 92vw, 760px"} className={styles.shot} />;
                  return index === 0 ? (
                    <ViewTransition key={shot.src} name={`band-screen-${project.slug}`} share={nextShare("band-part")} default="none">
                      {frame}
                    </ViewTransition>
                  ) : (
                    <span key={shot.src}>{frame}</span>
                  );
                })}
              </span>
            </span>
          </span>
        </Link>
      </ViewTransition>
    </>
  );
}
