import type { CSSProperties } from "react";
import { Reveal } from "../Reveal";
import styles from "../Story.module.css";
import { Band, Beside, Captioned, Choice, Choices, Crop, Figures, Screen, Statement, StoryCopy } from "../StoryParts";
import own from "./SidelineStory.module.css";

const src = (name: string) => `/projects/sideline/${name}.webp`;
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
export function SidelineStory() {
  return (
    <>
      <Beside columns="minmax(0, 420fr) minmax(0, 760fr)">
        <StoryCopy title="Never spoil the game">
          Streams run behind live, and ESPN doesn’t. Each stream reads its game at its own delay, so the sound never jumps to a play you haven’t seen.
        </StoryCopy>
        <div className={own.delay}>
          {timelines.map((timeline) => (
            <div key={timeline.name}>
              <p className={own.source}>{timeline.name}</p>
              <ol className={own.line}>
                {moments.map((moment) => (
                  <li key={moment.name} style={{ "--at": `${moment.at + timeline.behind}%` } as CSSProperties}>
                    {moment.name}
                  </li>
                ))}
              </ol>
            </div>
          ))}
          <div className={own.settings}>
            <Screen src={src("stream-settings")} alt="Stream settings with the matched game and a 34-second delay" size={[672, 310]} width={420} />
          </div>
        </div>
      </Beside>

      <section className={styles.intro}>
        <Statement>
          Most multiviewers show games side by side and leave every audio decision to you. Sideline finds the biggest moment and takes the sound there.
        </Statement>
        <Figures
          items={[
            { value: "1 sec", label: "between scoring every game" },
            { value: "30 sec", label: "on a game before the sound can move again" },
            { value: "3 min", label: "hands off after you pick a game yourself" },
            { value: "15 sec", label: "without a score bar means it’s an ad break" },
          ]}
        />
      </section>

      <Band bg="#24272e" ink="#f3f4f6" soft="#c3c7cf">
        <Screen src={src("focus")} alt={focusAlt} size={[2620, 1722]} width={1028} />
        <StoryCopy title="One game up front">Make one stream big and keep the rest in view. The blue ring marks the game you’re hearing.</StoryCopy>
      </Band>

      <section className={styles.section}>
        <StoryCopy title="Ads, found in the picture">
          Game data can’t say when a broadcast cuts to ads, but the score bar disappears. Sideline learns each bar from edges that hold still while the video moves.
        </StoryCopy>
        <Reveal className={`${styles.panel} ${own.scoreBar}`}>
          <Screen src={src("score-bar")} alt="Broadcast score bar with the pixels Sideline learned highlighted in green" size={[1130, 248]} width={1020} />
        </Reveal>
      </section>

      <Choices title="Quiet until it matters">
        <Choice bleed height={400} title="Chrome that recedes" text="The window stays dark and the controls live in the gaps between streams. Blue means you’re hearing this, or the main action.">
          <div className={own.corner}>
            <Crop src={src("focus")} alt="Window controls in the gap above the game being heard" size={[2620, 1722]} region={[0, 0, 1677, 710]} width={832} />
          </div>
        </Choice>
        <Choice height={400} title="Say why it switched" text="When the sound moves, the game that gained it gives the reason.">
          <p className={own.reason}>Audio moved here · red zone</p>
        </Choice>
      </Choices>

      <section className={styles.section}>
        <StoryCopy title="Pick a game, not a link">Both lists show what’s live with its score and clock, and work entirely from the keyboard.</StoryCopy>
        <div className={`${styles.figures} ${styles.two}`}>
          <Captioned caption="Add a stream while you watch">
            <Crop src={src("picker")} alt="Picker listing live games beside a playing stream" size={[2400, 1571]} region={[1290, 0, 1110, 726]} phone={[1690, 40, 710, 720]} width={662} />
          </Captioned>
          <Captioned caption="What’s on, when nothing is open">
            <Crop src={src("whats-on")} alt="Empty window listing live games" size={[2400, 1543]} region={[645, 290, 1110, 726]} phone={[845, 290, 710, 720]} width={662} />
          </Captioned>
        </div>
      </section>
    </>
  );
}
