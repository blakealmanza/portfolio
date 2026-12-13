import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseEnding } from "@/components/CaseEnding";
import { ProjectOpening } from "@/components/ProjectOpening";
import { SiteHeader } from "@/components/SiteHeader";
import { stories } from "@/components/stories";
import styles from "@/components/Story.module.css";
import { ThemeChrome } from "@/components/ThemeChrome";
import { site } from "@/config/site";
import { projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  return {
    title: `${project.title} | ${site.name}`,
    description: project.summary,
    alternates: site.url ? { canonical: `/projects/${project.slug}` } : undefined,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const Story = stories[project.slug];

  return (
    <main className={styles.page} data-case-study data-chrome>
      <SiteHeader />
      <ThemeChrome selector="[data-chrome]" pinFirstAtTop />
      <ProjectOpening project={project} />
      <div className={styles.story}>
        <Story />
      </div>
      <CaseEnding next={next} />
    </main>
  );
}
