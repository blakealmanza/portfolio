import { Phone, Phones, Screen } from "@/components/media";
import { Card, Split, Statement, StoryCopy } from "@/components/primitives";
import { Annotated, Band, Beside, Pair, PairItem, Section, type Pointer } from "@/components/sections";
import appPlay from "./images/app-play.webp";
import courses from "./images/courses.webp";
import glassCourse from "./images/glass-course.webp";
import glassPlay from "./images/glass-play.webp";
import home from "./images/home.webp";
import logoDark from "./images/logo-dark.webp";
import logoLight from "./images/logo-light.webp";
import play from "./images/play.webp";
import solidCourse from "./images/solid-course.webp";
import solidPlay from "./images/solid-play.webp";
import wireframeCourse from "./images/wireframe-course.webp";
import wireframeCourses from "./images/wireframe-courses.webp";
import wireframeHome from "./images/wireframe-home.webp";
import wireframePlay from "./images/wireframe-play.webp";
import wireframeStats from "./images/wireframe-stats.webp";
import styles from "./Story.module.css";


const stages = [
  { src: wireframePlay, label: "Wireframe", alt: "Grey wireframe of the hole map" },
  { src: play, label: "Design", alt: "Finished design of the hole map" },
  { src: appPlay, label: "App", alt: "The hole map running in the app" },
];

const wireframes = [
  { src: wireframeHome, alt: "Home wireframe" },
  { src: wireframeCourses, alt: "Courses wireframe" },
  { src: wireframeStats, alt: "Stats wireframe" },
  { src: wireframeCourse, alt: "Course wireframe" },
];

const services: Pointer[] = [
  { title: "Google Maps", detail: "Draws the satellite view of each hole", side: "left", y: 250, to: [589, 270] },
  { title: "React and TypeScript", detail: "Works out the yards and the club, right on the phone", side: "left", y: 440, to: [632, 416] },
  { title: "Phone GPS", detail: "Finds you on the hole", side: "right", y: 105, to: [806, 106] },
  { title: "AWS Lambda and DynamoDB", detail: "12 functions save rounds and courses, with sign-in through Cognito", side: "right", y: 560, to: [750, 637] },
];

/** Shows how one screen was designed, then the rest around it. */
export function Story() {
  return (
    <>
      <Section title="From wireframe to fairway" text="The hole map is the screen that matters most. The line, the two distances and the suggested clubs were there from the first wireframe.">
        <Card as="ol" layout="center" className={styles.stages}>
          {stages.map((stage) => (
            <li key={stage.label}>
              <Phone src={stage.src} alt={stage.alt} />
              <p className={styles.stage}>{stage.label}</p>
            </li>
          ))}
        </Card>
      </Section>

      <Statement>On the course, information has to work at a glance. So I planned, sketched and finished every screen in Figma before building it in React.</Statement>

      <section>
        <Split columns="minmax(0, 300fr) minmax(0, 996fr)">
          <StoryCopy title="Structure first">Grey boxes settled what each screen needed before any color or photos went in.</StoryCopy>
          <div className={styles.wireframes}>
            {wireframes.map((wireframe) => (
              <Screen key={wireframe.alt} src={wireframe.src} alt={wireframe.alt} width={230} phoneWidth={45} />
            ))}
          </div>
        </Split>
      </section>

      <Pair>
        <PairItem className={styles.pair} title="Glass" text="Translucent controls let the course show through. This is the one I built.">
          <Phone src={glassCourse} alt="Course page with glass controls" />
          <Phone src={glassPlay} alt="Hole map with glass controls" />
        </PairItem>
        <PairItem className={styles.pair} title="Solid" text="I drew every screen in solid white too, to compare them side by side.">
          <Phone src={solidCourse} alt="Course page with solid controls" />
          <Phone src={solidPlay} alt="Hole map with solid controls" />
        </PairItem>
      </Pair>

      <Band bg="#0a2218" ink="#eaf5ee" soft="#a9c4b5" columns="minmax(0, 400fr) minmax(0, 896fr)">
        <StoryCopy title="A badge for the bag">Crossed flags, a ball and a tee on a shield, drawn for light and dark backgrounds.</StoryCopy>
        <div className={styles.logos}>
          <Screen flat src={logoLight} alt="Golf Caddie logo in green on mint" width={390} phoneWidth={45} />
          <Screen flat src={logoDark} alt="Golf Caddie logo in green on dark green" width={390} phoneWidth={45} />
        </div>
      </Band>

      <Beside columns="minmax(0, 760fr) minmax(0, 440fr)">
        <Phones>
          <Phone src={home} alt="Home screen with the current round and recent scores" />
          <Phone src={courses} alt="Course list with search and recent courses" />
        </Phones>
        <StoryCopy title="Ready before the first tee">Home opens on the round in progress. Courses puts the ones you’ve played recently up front.</StoryCopy>
      </Beside>

      <Section title="What runs behind it" text="It installs from the browser to the home screen, with a serverless API on AWS.">
        <Annotated height={760} labels={services} edges={{ left: 340, right: 1004, text: 272 }} picture={[507, 40, 330]} small={260}>
          <Phone className={styles.subject} src={play} alt="Golf Caddie hole map" />
        </Annotated>
      </Section>
    </>
  );
}
