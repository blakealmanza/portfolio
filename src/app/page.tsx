import { Container, Grid } from "@/components/primitives";
import { OriginList } from "@/components/project/OriginList";
import { ProjectTile } from "@/components/project/ProjectTile";
import { ContactLinks } from "@/components/site/ContactLinks";
import { Page } from "@/components/site/Page";
import { projects } from "@/projects";
import responsive from "@/styles/responsive.module.css";
import styles from "./page.module.css";

export default function Home() {
  return (
    <Page home>
      <Container as="section" className={styles.intro}>
        <h1 className={styles.statement}>
          <span>I design and build </span>
          <span>software that </span>
          <span>makes sense.</span>
        </h1>
      </Container>

      <Container as="section" id="work" className={styles.work} aria-label="Selected work">
        <Grid columns={3} stack="phone" className={styles.grid}>
          {projects.map((project, index) => (
            <ProjectTile key={project.slug} project={project} priority={index < 2} />
          ))}
        </Grid>
      </Container>

      <Container as="section" id="about" className={styles.about} aria-labelledby="about-title">
        <h2 id="about-title" className={styles.aboutTitle}>
          Most of my work starts with a real annoyance. <br className={responsive.desktopOnly} />
          I&nbsp;design the fix and build it.
        </h2>
        <OriginList />
        <div id="contact" className={styles.closing}>
          <p className={styles.bio}>
            I graduate from Grand Canyon University in April 2027 with a degree in software development. I’m looking for a full-time role that mixes design and engineering, and I’m open to freelance work.
          </p>
          <ContactLinks full className={styles.contact} />
        </div>
      </Container>
    </Page>
  );
}
