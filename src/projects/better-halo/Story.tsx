import { Screen } from "@/components/media";
import { Captioned, Card, Grid, ItemLabel, Reveal, Stack, StoryCopy } from "@/components/primitives";
import { Band, Beside, Choice, Choices, Figures, Pair, PairItem, Section, Tabs } from "@/components/sections";
import { vars } from "@/lib/css";
import added from "./images/added.webp";
import classCard from "./images/class-card.webp";
import classCards from "./images/class-cards.webp";
import darkTheme from "./images/dark-theme.webp";
import haloHome from "./images/default.webp";
import exportDialog from "./images/export-dialog.webp";
import extension from "./images/extension.webp";
import themeCustomizer from "./images/theme-customizer.webp";
import whatIfProjection from "./images/what-if-projection.webp";
import whatIfScores from "./images/what-if-scores.webp";
import styles from "./Story.module.css";

/** The requests a class card is filled from. `at` is how far down the card its result shows, and `reach` how far in from the card's right edge. */
const requests = [
  { title: "GradeOverview", detail: "The class’s current grade", at: 9.2, reach: 4.6 },
  { title: "AllAssessmentGrades", detail: "What’s been turned in", at: 55.5, reach: 11.4 },
  { title: "UpcomingAssignments", detail: "Every due date in the class", at: 70.5, reach: 11.4 },
];

/** Shows what it adds to Halo, then what feeds it. */
export function Story() {
  return (
    <>
      <Section statement="Students can’t choose a different site. But finding out what’s due, or where a grade stands, took more clicks than it should. So I improved Halo from the inside.">
        <Figures
          items={[
            { value: "1,100+", label: "students using it" },
            { value: "43", label: "themes, each in light and dark" },
            { value: "React", label: "with TypeScript, GraphQL and Manifest V3" },
          ]}
        />
      </Section>

      <Beside>
        <StoryCopy title="What’s due, on the card">
          Each class card lists upcoming and overdue work, shows the current grade, and links straight to the pages students use most.
        </StoryCopy>
        <div>
          <Screen src={classCards} alt="Two class cards listing upcoming and overdue work" width={824} phone={{ src: classCard, alt: "Class card with an overdue quiz" }} />
        </div>
      </Beside>

      <Section title="Make Halo yours" text="Students pick from 43 themes and can have dark mode switch on at a set time.">
        <Grid columns={2} stack="phone">
          <Captioned caption="Halo’s own look">
            <Screen src={haloHome} alt="Halo student home in its standard purple and white styling" width={662} />
          </Captioned>
          <Captioned caption="Ocean Breeze, one of the 43">
            <Screen src={darkTheme} alt="The same page in the dark Ocean Breeze theme" width={662} />
          </Captioned>
        </Grid>
      </Section>

      <Band bg="#0f172b" ink="#f1f5f9" soft="#b4c0d0">
        <div className={styles.bandShots}>
          <Screen flat src={whatIfScores} alt="Halo gradebook with 24 out of 25 typed in for an ungraded quiz" width={1028} phone={[1110, 170, 560, 432]} />
          <Screen flat src={whatIfProjection} alt="Gradebook summary showing a projected B+, 88.12%" width={1028} phone={[1107, 130, 920, 250]} />
        </div>
        <StoryCopy title="What if I get a 24?">
          Ungraded work becomes editable. Type a score, and the projected grade, points and percentage update right away.
        </StoryCopy>
      </Band>

      <Pair>
        <PairItem className={styles.matched} title="Deadlines in your own calendar" text="Students choose what to export, then import it into Apple Calendar, Google Calendar or Outlook.">
          <Screen src={exportDialog} alt="Dialog for choosing which assignments to export" width={524} />
        </PairItem>
        <PairItem className={styles.matched} title="Every tool is optional" text="The popup controls how far ahead to look, what to hide, and which shortcuts appear on a card.">
          <Screen src={extension} alt="Better Halo popup with assignment list settings" width={400} />
        </PairItem>
      </Pair>

      <Section title="Built on Halo’s own data" text="I reverse-engineered Halo’s private GraphQL API. Three requests fill each card, and they’re cached and rate-limited to stay light on Halo’s servers.">
        <Reveal>
          <Card layout="center" className={styles.source}>
            <Screen className={styles.sourceCard} src={haloHome} alt="Class card with a B+, one overdue quiz and one upcoming assignment" region={[1883, 640, 757, 1000]} width={440} />
            <ul className={styles.requests}>
              {requests.map((request) => (
                <li key={request.title} style={vars({ "--at": `${request.at}%`, "--reach": request.reach / 100 })}>
                  <ItemLabel title={request.title} detail={request.detail} />
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </Section>

      <Choices title="Add to Halo, don’t replace it">
        <Choice bleed height={410} title="Improve it in place" text="Students already have to use Halo, so Better Halo works inside its pages instead of being another site to check.">
          <Screen
            src={added}
            alt="Halo’s student home faded back, with the grades, assignment lists, shortcuts and export button that Better Halo adds left in full color"
            width={800}
            phone={[1640, 0, 840, 1170]}
          />
        </Choice>
        <Choice height={410} title="Step aside when Halo catches up" text="I built a calendar that combined every class. When Halo shipped its own, I removed mine.">
          <Tabs
            items={[
              { name: "All Assignments", detail: "My calendar tab", cut: true },
              { name: "Calendar (all classes)", detail: "Halo’s own" },
            ]}
          />
        </Choice>
      </Choices>

      <Reveal>
        <Stack>
          <Screen
            src={themeCustomizer}
            alt="Theme editor with color controls beside a live preview of Halo"
            region={[4, 145, 2911, 1315]}
            phone={[130, 150, 1000, 858]}
          />
          <StoryCopy title="Next: a theme editor">
            Students will adjust colors and type against a live preview of Halo, then share the result. It isn’t released yet.
          </StoryCopy>
        </Stack>
      </Reveal>
    </>
  );
}
