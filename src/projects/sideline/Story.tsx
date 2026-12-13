import { Screen } from "@/components/media";
import { Captioned, Card, Grid, Reveal, StoryCopy } from "@/components/primitives";
import { Band, Beside, Choice, Choices, Figures, Section } from "@/components/sections";
import { vars } from "@/lib/css";
import focus from "./images/focus.webp";
import picker from "./images/picker.webp";
import scoreBar from "./images/score-bar.webp";
import streamSettings from "./images/stream-settings.webp";
import whatsOn from "./images/whats-on.webp";
import styles from "./Story.module.css";

const focusAlt = "Focus layout with one large game and three smaller ones";

/** The same three moments on both lines, as a share of the line's width. */
const moments = [
  { name: "Kickoff", at: 0 },
  { name: "First down", at: 24 },
  { name: "Touchdown", at: 47 },
];

const timelines = [
  { name: "ESPN, live", behind: 0 },
  { name: "Your stream, 34 s behind", behind: 36 },
];

/** Starts from the delay between a stream and live, which everything else follows from. */
export function Story() {
  return (
    <>
      <Beside columns="minmax(0, 420fr) minmax(0, 760fr)">
        <StoryCopy title="Never spoil the game">
          Streams run behind live, and ESPN doesn’t. Each stream reads its game at its own delay, so the sound never jumps to a play you haven’t seen.
        </StoryCopy>
        <div className={styles.delay}>
          {timelines.map((timeline) => (
            <div key={timeline.name}>
              <p className={styles.source}>{timeline.name}</p>
              <ol className={styles.line}>
                {moments.map((moment) => (
                  <li key={moment.name} style={vars({ "--at": `${moment.at + timeline.behind}%` })}>
                    {moment.name}
                  </li>
                ))}
              </ol>
            </div>
          ))}
          <div className={styles.settings}>
            <Screen src={streamSettings} alt="Stream settings with the matched game and a 34-second delay" width={420} />
          </div>
        </div>
      </Beside>

      <Section statement="Most multiviewers show games side by side and leave every audio decision to you. Sideline finds the biggest moment and takes the sound there.">
        <Figures
          items={[
            { value: "1 sec", label: "between scoring every game" },
            { value: "30 sec", label: "on a game before the sound can move again" },
            { value: "3 min", label: "hands off after you pick a game yourself" },
            { value: "15 sec", label: "without a score bar means it’s an ad break" },
          ]}
        />
      </Section>

      <Band bg="#24272e" ink="#f3f4f6" soft="#c3c7cf">
        <Screen src={focus} alt={focusAlt} width={1028} />
        <StoryCopy title="One game up front">Make one stream big and keep the rest in view. The blue ring marks the game you’re hearing.</StoryCopy>
      </Band>

      <Section title="Ads, found in the picture" text="Game data can’t say when a broadcast cuts to ads, but the score bar disappears. Sideline learns each bar from edges that hold still while the video moves.">
        <Reveal>
          <Card layout="center">
            <Screen className={styles.scoreBar} src={scoreBar} alt="Broadcast score bar with the pixels Sideline learned highlighted in green" width={1020} />
          </Card>
        </Reveal>
      </Section>

      <Choices title="Quiet until it matters">
        <Choice bleed height={400} title="Chrome that recedes" text="The window stays dark and the controls live in the gaps between streams. Blue means you’re hearing this, or the main action.">
          <div className={styles.corner}>
            <Screen src={focus} alt="Window controls in the gap above the game being heard" region={[0, 0, 1677, 710]} width={832} />
          </div>
        </Choice>
        <Choice height={400} title="Say why it switched" text="When the sound moves, the game that gained it gives the reason.">
          <p className={styles.reason}>Audio moved here · red zone</p>
        </Choice>
      </Choices>

      <Section title="Pick a game, not a link" text="Both lists show what’s live with its score and clock, and work entirely from the keyboard.">
        <Grid columns={2} stack="phone">
          <Captioned caption="Add a stream while you watch">
            <Screen src={picker} alt="Picker listing live games beside a playing stream" region={[1472, 0, 1266, 828]} phone={[1928, 46, 810, 821]} width={662} />
          </Captioned>
          <Captioned caption="What’s on, when nothing is open">
            <Screen src={whatsOn} alt="Empty window listing live games" region={[752, 338, 1295, 847]} phone={[986, 338, 828, 840]} width={662} />
          </Captioned>
        </Grid>
      </Section>
    </>
  );
}
