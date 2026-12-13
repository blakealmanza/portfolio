import Image from "next/image";
import { LoopVideo } from "../LoopVideo";
import styles from "../Story.module.css";
import { Beside, Crop, Statement, StoryCopy } from "../StoryParts";
import own from "./KimboStory.module.css";

const src = (name: string) => `/projects/kimbo-learning/${name}.webp`;

const settings = [
  { name: "text-size", alt: "Text size: small, medium or large", height: 624 },
  { name: "contrast", alt: "Contrast: normal or high", height: 450 },
  { name: "motion", alt: "Motion: normal or reduced", height: 450 },
];

/** Told in chapters, like its stories. */
export function KimboStory() {
  return (
    <>
      <Statement>Practice can feel disconnected from the stories kids want to read. Kimbo makes practice part of how the story moves forward.</Statement>

      <Beside columns="minmax(0, 376fr) minmax(0, 824fr)">
        <StoryCopy label="Chapter 1 of 4" title="Start with what they love">
          Space, dinosaurs, soccer. Kimbo turns an interest into story ideas, and the reader picks one.
        </StoryCopy>
        <Crop src={src("choose")} alt="Story ideas about space to choose from" size={[2400, 1500]} region={[440, 135, 1520, 1285]} phone={[470, 330, 990, 1080]} width={824} />
      </Beside>

      <section className={`${styles.band} ${own.choose}`} data-chrome>
        <div>
          <StoryCopy label="Chapter 2 of 4" title="Choose what happens next">
            Each chapter is a short passage that ends in a decision, so the reader steers the story they’re practicing with.
          </StoryCopy>
          <Crop flat className={`${own.passage} ${styles.desktopOnly}`} src={src("story")} alt="A story passage beside three clues to choose from" size={[2400, 1442]} region={[243, 380, 1894, 850]} />
          <Crop flat className={`${own.passage} ${styles.phoneOnly}`} src={src("clue")} alt="Three clues to choose from" size={[1106, 1020]} region={[0, 0, 1106, 1020]} />
        </div>
      </section>

      <Beside columns="minmax(0, 720fr) minmax(0, 480fr)">
        <LoopVideo className={own.rocket} src="/projects/kimbo-learning/demo.mp4" poster={src("poster")} label="A rocket with the words Preparing for liftoff" />
        <StoryCopy label="Chapter 3 of 4" title="A wait worth watching">
          The next chapter takes a moment to write. Instead of a spinner, a rocket loops until the story is ready.
        </StoryCopy>
      </Beside>

      <section className={styles.section}>
        <StoryCopy label="Chapter 4 of 4" title="Progress parents can read">
          A separate view shows time spent, active days and the skills that need more practice.
        </StoryCopy>
        <Crop src={src("parent")} alt="Parent view with time on program, an activity heatmap and struggling skills" size={[2400, 1500]} region={[430, 20, 1970, 1255]} phone={[450, 20, 960, 1225]} />
      </section>

      <section className={styles.section}>
        <StoryCopy title="Let readers adjust it">Text size, contrast and motion can be changed from any page, to suit different reading and attention needs.</StoryCopy>
        <div className={`${styles.panel} ${own.settings}`}>
          {settings.map((setting) => (
            <div key={setting.name} className={styles.card}>
              <Image src={src(setting.name)} alt={setting.alt} width={1056} height={setting.height} quality={90} sizes="(max-width: 900px) 80vw, 26vw" />
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>A shelf to come back to</h2>
        <Crop src={src("library")} alt="Library of reading quests and math adventures with progress" size={[2400, 1500]} region={[230, 30, 2100, 1320]} phone={[250, 30, 970, 1310]} />
      </section>
    </>
  );
}
