import { Container, Grid, Statement } from "@/components/primitives";
import { ProjectTile } from "@/components/project/ProjectTile";
import { ContactLinks } from "@/components/site/ContactLinks";
import { Page } from "@/components/site/Page";
import { projects } from "@/projects";
import styles from "./page.module.css";

export default function Home() {
  return (
    <Page home>
      <Container as="section" className={styles.intro}>
        <h1 className={styles.statement}>
          <span>I design and code </span>
          <span>software that </span>
          <span>feels obvious.</span>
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
        <h2 id="about-title" className={styles.hidden}>About</h2>
        <Statement>
          Most of my work starts with a real annoyance, like a clunky school portal, a spreadsheet nobody trusts, or event schedules scattered across three websites. I design the fix and build it.
        </Statement>
        <Grid ruled columns={3} className={styles.facts}>
          <div>
            <h3 className={styles.factTitle}>Looking for</h3>
            <p>Full-time engineering, design, and technical project roles. Taking select freelance projects.</p>
          </div>
          <div>
            <h3 className={styles.factTitle}>Education</h3>
            <p>Grand Canyon University, Honors College. B.S. Software Development, expected Apr. 2027.</p>
          </div>
          <div id="contact">
            <h3 className={styles.factTitle}>Contact</h3>
            <ContactLinks full className={styles.contact} />
          </div>
        </Grid>
      </Container>
    </Page>
  );
}
