import { LoopVideo, Screen } from "@/components/media";
import { Card, Grid, Statement, StoryCopy } from "@/components/primitives";
import { Band, Beside, Section } from "@/components/sections";
import choose from "./images/choose.webp";
import clue from "./images/clue.webp";
import contrast from "./images/contrast.webp";
import library from "./images/library.webp";
import motion from "./images/motion.webp";
import parent from "./images/parent.webp";
import poster from "./images/poster.webp";
import story from "./images/story.webp";
import textSize from "./images/text-size.webp";
import styles from "./Story.module.css";

const settings = [
  { src: textSize, alt: "Text size: small, medium or large" },
  { src: contrast, alt: "Contrast: normal or high" },
  { src: motion, alt: "Motion: normal or reduced" },
];

/** Told in chapters, like its stories. */
export function Story() {
  return (
    <>
      <Statement>Practice can feel disconnected from the stories kids want to read. Kimbo makes practice part of how the story moves forward.</Statement>

      <Beside columns="minmax(0, 376fr) minmax(0, 824fr)">
        <StoryCopy label="Chapter 1 of 4" title="Start with what they love">
          Space, dinosaurs, soccer. Kimbo turns an interest into story ideas, and the reader picks one.
        </StoryCopy>
        <Screen src={choose} alt="Story ideas about space to choose from" region={[528, 162, 1824, 1542]} phone={[564, 396, 1188, 1296]} width={824} />
      </Beside>

      <Band bleed bg="#0c3a4d" ink="#f3f8fa" soft="#b9d3db">
        <StoryCopy label="Chapter 2 of 4" title="Choose what happens next">
          Each chapter is a short passage that ends in a decision, so the reader steers the story they’re practicing with.
        </StoryCopy>
        <Screen flat src={story} alt="A story passage beside three clues to choose from" region={[303, 474, 2361, 1060]} phone={{ src: clue, alt: "Three clues to choose from" }} />
      </Band>

      <Beside columns="minmax(0, 720fr) minmax(0, 480fr)">
        <LoopVideo className={styles.rocket} src="/projects/kimbo-learning/demo.mp4" poster={poster} label="A rocket with the words Preparing for liftoff" />
        <StoryCopy label="Chapter 3 of 4" title="A wait worth watching">
          The next chapter takes a moment to write. Instead of a spinner, a rocket loops until the story is ready.
        </StoryCopy>
      </Beside>

      <Section label="Chapter 4 of 4" title="Progress parents can read" text="A separate view shows time spent, active days and the skills that need more practice.">
        <Screen src={parent} alt="Parent view with time on program, an activity heatmap and struggling skills" region={[516, 24, 2364, 1506]} phone={[540, 24, 1152, 1470]} />
      </Section>

      <Section title="Let readers adjust it" text="Text size, contrast and motion can be changed from any page, to suit different reading and attention needs.">
        <Card className={styles.settings}>
          <Grid columns={3} className={styles.settingsGrid}>
            {settings.map((setting) => (
              <Card key={setting.alt} tone="white">
                <Screen flat src={setting.src} alt={setting.alt} width={370} phoneWidth={80} />
              </Card>
            ))}
          </Grid>
        </Card>
      </Section>

      <Section title="A shelf to come back to">
        <Screen src={library} alt="Library of reading quests and math adventures with progress" region={[276, 36, 2520, 1584]} phone={[300, 36, 1164, 1572]} />
      </Section>
    </>
  );
}
