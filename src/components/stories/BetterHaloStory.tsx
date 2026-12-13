import Image from "next/image";
import type { CSSProperties } from "react";
import { Reveal } from "../Reveal";
import styles from "../Story.module.css";
import { Band, Beside, Choice, Choices, Crop, Figures, Pair, PairItem, Statement, StoryCopy } from "../StoryParts";

const src = (name: string) => `/projects/better-halo/${name}.webp`;

const scoresAlt = "Halo gradebook with 24 out of 25 typed in for an ungraded quiz";
const projectionAlt = "Gradebook summary showing a projected B+, 88.12%";
const editorAlt = "Theme editor with color controls beside a live preview of Halo";
const addedAlt = "Halo’s student home faded back, with the grades, assignment lists, shortcuts and export button that Better Halo adds left in full color";

/** The requests a class card is filled from. `at` is how far down the card its result shows, and `reach` how far in from the card's right edge. */
const requests = [
  { name: "GradeOverview", detail: "The class’s current grade", at: 9.2, reach: 4.6 },
  { name: "AllAssessmentGrades", detail: "What’s been turned in", at: 55.5, reach: 11.4 },
  { name: "UpcomingAssignments", detail: "Every due date in the class", at: 70.5, reach: 11.4 },
];

export function BetterHaloStory() {
  return (
    <>
      <section className={styles.intro}>
        <Statement>
          Students can’t choose a different site. But finding out what’s due, or where a grade stands, took more clicks than it should. So I improved Halo from the inside.
        </Statement>
        <Figures
          items={[
            { value: "1,100+", label: "students using it" },
            { value: "43", label: "themes, each in light and dark" },
            { value: "React", label: "with TypeScript, GraphQL and Manifest V3" },
          ]}
        />
      </section>

      <Beside>
        <StoryCopy title="What’s due, on the card">
          Each class card lists upcoming and overdue work, shows the current grade, and links straight to the pages students use most.
        </StoryCopy>
        <div>
          <Image className={`${styles.screen} ${styles.desktopOnly}`} src={src("class-cards")} alt="Two class cards listing upcoming and overdue work" width={1650} height={1050} quality={90} sizes="(max-width: 900px) 90vw, 58vw" />
          <Image className={`${styles.screen} ${styles.phoneOnly}`} src={src("class-card")} alt="Class card with an overdue quiz" width={758} height={990} quality={90} sizes="80vw" />
        </div>
      </Beside>

      <section className={styles.section}>
        <StoryCopy title="Make Halo yours">Students pick from 43 themes and can have dark mode switch on at a set time.</StoryCopy>
        <div className={`${styles.figures} ${styles.two}`}>
          <Reveal className={styles.figureItem}>
            <Image className={styles.screen} src={src("default")} alt="Halo student home in its standard purple and white styling" width={2880} height={1800} quality={90} sizes="(max-width: 640px) 92vw, 48vw" />
            <figcaption className={styles.caption}>Halo’s own look</figcaption>
          </Reveal>
          <Reveal className={styles.figureItem}>
            <Image className={styles.screen} src={src("dark-theme")} alt="The same page in the dark Ocean Breeze theme" width={2880} height={1800} quality={90} sizes="(max-width: 640px) 92vw, 48vw" />
            <figcaption className={styles.caption}>Ocean Breeze, one of the 43</figcaption>
          </Reveal>
        </div>
      </section>

      <Band bg="#0f172b" ink="#f1f5f9" soft="#b4c0d0">
        <div className={styles.bandShots}>
          <Image className={styles.desktopOnly} src={src("what-if-scores")} alt={scoresAlt} width={2056} height={650} quality={90} sizes="(max-width: 900px) 94vw, 72vw" />
          <Image className={styles.desktopOnly} src={src("what-if-projection")} alt={projectionAlt} width={2056} height={390} quality={90} sizes="(max-width: 900px) 94vw, 72vw" />
          <Crop flat className={styles.phoneOnly} src={src("what-if-scores")} alt={scoresAlt} size={[2056, 650]} region={[1110, 170, 560, 432]} />
          <Crop flat className={styles.phoneOnly} src={src("what-if-projection")} alt={projectionAlt} size={[2056, 390]} region={[1107, 130, 920, 250]} />
        </div>
        <StoryCopy title="What if I get a 24?">
          Ungraded work becomes editable. Type a score, and the projected grade, points and percentage update right away.
        </StoryCopy>
      </Band>

      <Pair>
        <PairItem className={styles.matched} title="Deadlines in your own calendar" text="Students choose what to export, then import it into Apple Calendar, Google Calendar or Outlook.">
          <Image className={styles.screen} src={src("export-dialog")} alt="Dialog for choosing which assignments to export" width={1200} height={1374} quality={90} sizes="440px" />
        </PairItem>
        <PairItem className={styles.matched} title="Every tool is optional" text="The popup controls how far ahead to look, what to hide, and which shortcuts appear on a card.">
          <Image className={styles.screen} src={src("extension")} alt="Better Halo popup with assignment list settings" width={800} height={1200} quality={90} sizes="340px" />
        </PairItem>
      </Pair>

      <section className={styles.section}>
        <StoryCopy title="Built on Halo’s own data">
          I reverse-engineered Halo’s private GraphQL API. Three requests fill each card, and they’re cached and rate-limited to stay light on Halo’s servers.
        </StoryCopy>
        <Reveal className={`${styles.panel} ${styles.source}`}>
          <Crop className={styles.sourceCard} src={src("default")} alt="Class card with a B+, one overdue quiz and one upcoming assignment" size={[2880, 1800]} region={[1883, 640, 757, 1000]} />
          <ul className={styles.requests}>
            {requests.map((request) => (
              <li key={request.name} style={{ "--at": `${request.at}%`, "--reach": request.reach / 100 } as CSSProperties}>
                <p className={styles.itemTitle}>{request.name}</p>
                <p className={styles.detail}>{request.detail}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <Choices title="Add to Halo, don’t replace it">
        <Choice bleed height={410} title="Improve it in place" text="Students already have to use Halo, so Better Halo works inside its pages instead of being another site to check.">
          <Image className={`${styles.screen} ${styles.desktopOnly}`} src={src("added")} alt={addedAlt} width={2480} height={1170} quality={90} sizes="(max-width: 900px) 90vw, 58vw" />
          <Crop className={styles.phoneOnly} src={src("added")} alt={addedAlt} size={[2480, 1170]} region={[1640, 0, 840, 1170]} />
        </Choice>
        <Choice height={410} title="Step aside when Halo catches up" text="I built a calendar that combined every class. When Halo shipped its own, I removed mine.">
          <div className={styles.tabs}>
            <p className={styles.gone}>
              <s>All Assignments</s>
              <span className={styles.whose}>My calendar tab</span>
            </p>
            <p className={styles.kept}>
              Calendar (all classes)
              <span className={styles.whose}>Halo’s own</span>
            </p>
          </div>
        </Choice>
      </Choices>

      <Reveal className={styles.section}>
        <Crop className={styles.desktopOnly} src={src("theme-customizer")} alt={editorAlt} size={[2920, 1668]} region={[4, 145, 2911, 1315]} />
        <Crop className={styles.phoneOnly} src={src("theme-customizer")} alt={editorAlt} size={[2920, 1668]} region={[130, 150, 1000, 858]} />
        <StoryCopy title="Next: a theme editor">
          Students will adjust colors and type against a live preview of Halo, then share the result. It isn’t released yet.
        </StoryCopy>
      </Reveal>
    </>
  );
}
