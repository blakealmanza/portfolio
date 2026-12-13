import Image from "next/image";
import styles from "../Story.module.css";
import { Annotated, Band, Beside, Pair, PairItem, Phone, Statement, StoryCopy } from "../StoryParts";
import own from "./GolfCaddieStory.module.css";

const src = (name: string) => `/projects/golf-caddie/${name}.webp`;
const phone: [number, number] = [786, 1706];

const stages = [
  { name: "wireframe-play", label: "Wireframe", alt: "Grey wireframe of the hole map" },
  { name: "play", label: "Design", alt: "Finished design of the hole map" },
  { name: "app-play", label: "App", alt: "The hole map running in the app" },
];

const wireframes = ["Home", "Courses", "Stats", "Course"];

const services = [
  { title: "Google Maps", detail: "Draws the satellite view of each hole", side: "left", y: 250, to: [589, 270] },
  { title: "React and TypeScript", detail: "Works out the yards and the club, right on the phone", side: "left", y: 440, to: [632, 416] },
  { title: "Phone GPS", detail: "Finds you on the hole", side: "right", y: 105, to: [806, 106] },
  { title: "AWS Lambda and DynamoDB", detail: "12 functions save rounds and courses, with sign-in through Cognito", side: "right", y: 560, to: [750, 637] },
] satisfies Parameters<typeof Annotated>[0]["labels"];

/** Shows how one screen was designed, then the rest around it. */
export function GolfCaddieStory() {
  return (
    <>
      <section className={styles.section}>
        <StoryCopy title="From wireframe to fairway">
          The hole map is the screen that matters most. The line, the two distances and the suggested clubs were there from the first wireframe.
        </StoryCopy>
        <ol className={`${styles.panel} ${own.stages}`}>
          {stages.map((stage) => (
            <li key={stage.label}>
              <Phone src={src(stage.name)} alt={stage.alt} size={phone} />
              <p className={own.stage}>{stage.label}</p>
            </li>
          ))}
        </ol>
      </section>

      <Statement>On the course, information has to work at a glance. So I planned, sketched and finished every screen in Figma before building it in React.</Statement>

      <section className={own.structure}>
        <StoryCopy title="Structure first">Grey boxes settled what each screen needed before any color or photos went in.</StoryCopy>
        <div className={own.wireframes}>
          {wireframes.map((name) => (
            <Image key={name} src={src(`wireframe-${name.toLowerCase()}`)} alt={`${name} wireframe`} width={389} height={847} quality={90} sizes="(max-width: 900px) 45vw, 230px" />
          ))}
        </div>
      </section>

      <Pair>
        <PairItem className={own.pair} title="Glass" text="Translucent controls let the course show through. This is the one I built.">
          <Phone src={src("glass-course")} alt="Course page with glass controls" size={phone} />
          <Phone src={src("glass-play")} alt="Hole map with glass controls" size={phone} />
        </PairItem>
        <PairItem className={own.pair} title="Solid" text="I drew every screen in solid white too, to compare them side by side.">
          <Phone src={src("solid-course")} alt="Course page with solid controls" size={phone} />
          <Phone src={src("solid-play")} alt="Hole map with solid controls" size={phone} />
        </PairItem>
      </Pair>

      <Band bg="#0a2218" ink="#eaf5ee" soft="#a9c4b5" columns="minmax(0, 400fr) minmax(0, 896fr)">
        <StoryCopy title="A badge for the bag">Crossed flags, a ball and a tee on a shield, drawn for light and dark backgrounds.</StoryCopy>
        <div className={own.logos}>
          <Image src={src("logo-light")} alt="Golf Caddie logo in green on mint" width={780} height={780} quality={90} sizes="(max-width: 900px) 45vw, 390px" />
          <Image src={src("logo-dark")} alt="Golf Caddie logo in green on dark green" width={780} height={780} quality={90} sizes="(max-width: 900px) 45vw, 390px" />
        </div>
      </Band>

      <Beside columns="minmax(0, 760fr) minmax(0, 440fr)">
        <div className={styles.phones}>
          <Phone src={src("home")} alt="Home screen with the current round and recent scores" size={phone} />
          <Phone src={src("courses")} alt="Course list with search and recent courses" size={phone} />
        </div>
        <StoryCopy title="Ready before the first tee">Home opens on the round in progress. Courses puts the ones you’ve played recently up front.</StoryCopy>
      </Beside>

      <section className={styles.section}>
        <StoryCopy title="What runs behind it">It installs from the browser to the home screen, with a serverless API on AWS.</StoryCopy>
        <Annotated height={760} labels={services} edges={{ left: 340, right: 1004, text: 272 }} picture={[507, 40, 330]} small={260}>
          <Phone className={own.subject} src={src("play")} alt="Golf Caddie hole map" size={phone} />
        </Annotated>
      </section>
    </>
  );
}
