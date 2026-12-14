import { Screen } from "@/components/media";
import { Captioned, Grid, ItemLabel, StoryCopy } from "@/components/primitives";
import { Band, Beside, Pair, PairItem, Section } from "@/components/sections";
import after from "./images/after.webp";
import amber from "./images/amber.webp";
import before from "./images/before.webp";
import during from "./images/during.webp";
import headline from "./images/headline.webp";
import logosDimmed from "./images/logos-dimmed.webp";
import logosRaw from "./images/logos-raw.webp";
import smallLogos from "./images/small-logos.webp";
import splash from "./images/splash.webp";
import styles from "./Story.module.css";

/** Says what works and what doesn't first, then how so few pixels stay readable. Every picture is the emulator's own output. */
export function Story() {
  return (
    <>
      <Section statement="Checking a score means picking up your phone. RaspiScore puts live games on one display, sized to read from across the room.">
        <Grid as="ul" ruled columns={2} stack="phone">
          <li>
            <ItemLabel paragraph title="Working" detail="Live scores, game clocks, start times and ESPN headlines for the NFL, NBA and NHL, all in the emulator." />
          </li>
          <li>
            <ItemLabel paragraph title="Not built yet" detail="The physical display. It’s drawn for one, but hasn’t run on real LEDs." />
          </li>
        </Grid>
      </Section>

      <Section title="One layout from kickoff to final">
        <Grid columns={3} stack="phone">
          <Captioned title="Before" caption="The start time, shifted to your time zone.">
            <Screen src={before} alt="Jaguars and Steelers with a 6:15 PM start" width={435} />
          </Captioned>
          <Captioned title="During" caption="The period, clock and score.">
            <Screen src={during} alt="Rangers and Blue Jackets tied in the third period" width={435} />
          </Captioned>
          <Captioned title="After" caption="The final score.">
            <Screen src={after} alt="Dolphins 23, Bears 29, final" width={435} />
          </Captioned>
        </Grid>
      </Section>

      <Band bg="#000" ink="#f4f3ef" soft="#bab8b0" columns="minmax(0, 1fr)">
        <StoryCopy title="Keep the logos, read the score">
          Logos run off the edges so they’re big enough to recognize. Then they’re dimmed, and the text gets a dark outline, so the score always wins.
        </StoryCopy>
        <Grid columns={2} stack="phone">
          <Captioned caption="Full brightness, no outline">
            <Screen className={styles.display} src={logosRaw} alt="Bengals and Chiefs at full brightness, with the Chiefs’ score lost in the logo" width={662} />
          </Captioned>
          <Captioned caption="Dimmed and outlined">
            <Screen className={styles.display} src={logosDimmed} alt="The same game, dimmed and outlined, with both scores clear" width={662} />
          </Captioned>
        </Grid>
      </Band>

      <Pair>
        <PairItem title="Headlines between games" text="Each league’s news follows its scores, fitted to six short lines at most.">
          <Screen src={headline} alt="ESPN headline about the Broncos beating the Jets" width={566} phoneWidth={77} />
        </PairItem>
        <PairItem title="It tells you where to find it" text="It starts by showing its own address. Open it from any device on your network to change the settings.">
          <Screen src={splash} alt="A raspberry above a network address" width={566} phoneWidth={77} />
        </PairItem>
      </Pair>

      <Beside columns="minmax(0, 560fr) minmax(0, 592fr)">
        <div className={styles.settings}>
          <Captioned caption="Smaller logos, shown whole">
            <Screen src={smallLogos} alt="Ravens and Buccaneers with small logos shown whole" width={560} phoneWidth={77} />
          </Captioned>
          <Captioned caption="Amber text, dimmer logos">
            <Screen src={amber} alt="The same game with amber text and darker logos" width={560} phoneWidth={77} />
          </Captioned>
        </div>
        <StoryCopy title="Same game, your way">Text color and logo size, brightness and position are all settings, along with which leagues appear and for how long.</StoryCopy>
      </Beside>
    </>
  );
}
