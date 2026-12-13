import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/primitives";
import { NextProject } from "@/components/project/NextProject";
import { ProjectOpening } from "@/components/project/ProjectOpening";
import { Page } from "@/components/site/Page";
import { SiteFooter } from "@/components/site/SiteFooter";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { getProject, nextProject, projectPath, projects } from "@/projects";
import { stories } from "@/projects/stories";
import styles from "./page.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};

  return pageMetadata({ title: `${project.title} | ${site.name}`, description: project.summary, path: projectPath(project) });
}

export default async function CaseStudyPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const Story = stories[project.slug];

  return (
    <Page>
      <ProjectOpening project={project} />
      <Container className={styles.story}>
        <Story />
      </Container>
      <NextProject project={nextProject(project)} />
      <SiteFooter />
    </Page>
  );
}
