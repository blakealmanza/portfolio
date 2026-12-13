import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import { cx } from "@/lib/css";
import { projectPath } from "@/projects";
import type { Placement, Project } from "@/projects/types";
import responsive from "@/styles/responsive.module.css";
import { ShotFrame } from "../media";
import { BandPlate } from "./BandPlate";
import { ProjectName } from "./ProjectName";
import styles from "./ProjectTile.module.css";
import { themeStyle } from "./theme";
import { homeShare, openTypes, sharesShot } from "./transitions";

const spans = { narrow: styles.narrow, wide: styles.wide, full: styles.full };

const place = (at: Placement, prefix: string) =>
  at ? { [`--${prefix}x`]: at.x, [`--${prefix}y`]: at.y, [`--${prefix}width`]: at.w } : {};

/** A project on the homepage: one link, in the project's colour, that opens into its case study. */
export function ProjectTile({ project, priority }: { project: Project; priority: boolean }) {
  const { tile } = project;

  return (
    <>
      <BandPlate project={project} />
      <ViewTransition name={`band-${project.slug}`} share={homeShare(project.slug, "band")} default="none">
        <Link
          id={project.slug}
          href={projectPath(project)}
          transitionTypes={openTypes(project.slug, "case-open")}
          className={cx(styles.tile, spans[tile.span])}
          style={{ ...themeStyle(project.theme), "--height": tile.height, "--phone-height": tile.phoneHeight } as CSSProperties}
        >
          <span className={styles.label}>
            <h2 className={styles.name}>
              <ProjectName project={project} share={homeShare(project.slug, "band-part")} />
            </h2>
            <span className={styles.kind}>{project.kind}</span>
          </span>
          {tile.media.map((shot, index) => {
            const frame = (
              <ShotFrame
                shot={shot}
                priority={priority}
                sizes={`(max-width: 640px) ${Math.round(((shot.phoneAt?.w ?? 0) / 358) * 100)}vw, ${Math.round(((shot.at?.w ?? 0) / 1344) * 100)}vw`}
                className={cx(styles.shot, !shot.at && responsive.phoneOnly, !shot.phoneAt && responsive.desktopOnly)}
                style={{ ...place(shot.at, ""), ...place(shot.phoneAt, "phone-"), ...(shot.radius && { "--radius-units": shot.radius }) } as CSSProperties}
              />
            );
            return index === 0 && sharesShot(project) ? (
              <ViewTransition key={shot.src.src} name={`band-screen-${project.slug}`} share={homeShare(project.slug, "band-part")} default="none">
                {frame}
              </ViewTransition>
            ) : (
              <span key={shot.src.src} className={styles.contents}>{frame}</span>
            );
          })}
        </Link>
      </ViewTransition>
    </>
  );
}
