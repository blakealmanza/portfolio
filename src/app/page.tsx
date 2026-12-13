import { ArrowIcon } from "@/components/Icons";
import { ProjectTile } from "@/components/ProjectTile";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeChrome } from "@/components/ThemeChrome";
import { contact, site } from "@/config/site";
import { projects } from "@/content/projects";
import styles from "./page.module.css";

function ExternalLink({ href, label, children }: { href: string; label: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={`${label} (opens in a new tab)`}>
      {children}
      <ArrowIcon direction="up-right" size={13} />
    </a>
  );
}

export default function Home() {
  return (
    <main id="top" className={styles.page} data-chrome>
      <a className={styles.skipLink} href="#work">Skip to work</a>
      <ThemeChrome selector="[data-chrome]" />

      <SiteHeader home />

      <section className={styles.intro}>
        <h1 className={styles.statement}>
          <span>I design and code </span>
          <span>software that </span>
          <span>feels obvious.</span>
        </h1>
      </section>

      <section id="work" className={styles.work} aria-label="Selected work">
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <ProjectTile key={project.slug} project={project} priority={index < 2} />
          ))}
        </div>
      </section>

      <section id="about" className={styles.about} aria-labelledby="about-title">
        <h2 id="about-title" className={styles.hidden}>About</h2>
        <p className={styles.lead}>
          Most of my work starts with a real annoyance, like a clunky school portal, a spreadsheet nobody trusts, or event schedules scattered across three websites. I design the fix and build it.
        </p>
        <div className={styles.facts}>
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
            <ul className={styles.contact}>
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><a href={contact.phone.href}>{contact.phone.display}</a></li>
              <li><ExternalLink href={site.resumeHref} label="Resume (PDF)">Resume</ExternalLink></li>
              <li><ExternalLink href={contact.linkedin} label="LinkedIn">LinkedIn</ExternalLink></li>
              <li><ExternalLink href={contact.github} label="GitHub">GitHub</ExternalLink></li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
