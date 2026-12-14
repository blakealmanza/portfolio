import { Phone, Phones, Screen } from "@/components/media";
import { Captioned, Card, Grid, Statement, StoryCopy } from "@/components/primitives";
import { Beside, Choice, Choices, Section } from "@/components/sections";
import { vars } from "@/lib/css";
import abbeyRoad from "./images/abbey-road.webp";
import commentsPhone from "./images/comments-phone.webp";
import comments from "./images/comments.webp";
import coverPixels from "./images/cover-pixels.webp";
import cover from "./images/cover.webp";
import exodusPhone from "./images/exodus-phone.webp";
import exodus from "./images/exodus.webp";
import phoneAlbum from "./images/phone-album.webp";
import phoneLibrary from "./images/phone-library.webp";
import topBar from "./images/top-bar.webp";
import styles from "./Story.module.css";

/** What the app counts in the Abbey Road cover: each group of hues, 30 degrees wide, as a share of the strongest. */
const hues = [
  { share: 0.002, color: "#7c6a5c" },
  { share: 0.155, color: "#ccc7b2" },
  { share: 0.003, color: "#959680" },
  { share: 0 },
  { share: 0.057, color: "#41634d" },
  { share: 0.247, color: "#3b5b52" },
  { share: 1, color: "#6b91a3" },
  { share: 0 },
  { share: 0 },
  { share: 0 },
  { share: 0 },
  { share: 0 },
];

const roles = [
  { name: "Guest", can: "Reads every album, track and comment." },
  { name: "User", can: "Comments, and edits or deletes their own." },
  { name: "Admin", can: "Manages albums and removes any comment." },
];

/** Starts from how a cover colors its page, which is what makes each album its own place. */
export function Story() {
  return (
    <>
      <Section title="Lit by its own cover" text="The browser finds the strongest color in the artwork and lights the page with it. Gray covers stay gray.">
        <Grid columns={4} className={styles.stages}>
          <Captioned title="The cover" caption="Any image an admin adds.">
            <Screen src={cover} alt="Abbey Road cover" width={321} phoneWidth={45} />
          </Captioned>
          <Captioned title="1,024 pixels" caption="Shrunk to 32 × 32, so it’s quick to read.">
            <Screen src={coverPixels} alt="The same cover reduced to 32 by 32 pixels" width={321} phoneWidth={45} />
          </Captioned>
          <Captioned title="12 groups of hue" caption="Vivid pixels count for more. The strongest group wins.">
            <Card padding="none" className={styles.hues}>
              <div role="img" aria-label="Twelve bars, one for each group of hues, with blue far ahead">
                {hues.map((hue, index) => (
                  <span key={index} style={vars({ "--share": `${hue.share * 100}%`, "--hue": hue.color })} />
                ))}
              </div>
            </Card>
          </Captioned>
          <Captioned title="The page" caption="A glow and the selected track. Buttons stay neutral.">
            <Screen src={abbeyRoad} alt="Abbey Road page with a blue glow" region={[128, 0, 819, 819]} width={321} phoneWidth={45} />
          </Captioned>
        </Grid>
      </Section>

      <Statement>A music library can turn every record into the same page. This one gives each album a place of its own, and keeps the controls out of its way.</Statement>

      <Beside columns="minmax(0, 500fr) minmax(0, 660fr)">
        <div className={styles.conversation}>
          <StoryCopy title="A conversation on every track">Rules are checked on the server, so hiding a button is never the only thing stopping someone.</StoryCopy>
          <dl className={styles.roles}>
            {roles.map((role) => (
              <div key={role.name}>
                <dt>{role.name}</dt>
                <dd>{role.can}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Captioned caption="Sample comments shown.">
          <Screen src={comments} alt="Comments under a track" phone={{ src: commentsPhone, alt: "Comments under a track" }} width={660} phoneWidth={77} />
        </Captioned>
      </Beside>

      <Choices layout="halves" title="Always know where you are">
        <Choice height={581} title="The title follows you down" text="Once the heading scrolls away, the bar picks up the album’s name.">
          <div className={styles.scrolled}>
            <Screen src={exodus} alt="Exodus album heading" region={[187, 108, 1705, 530]} phone={{ src: exodusPhone, alt: "Exodus album heading" }} width={566} phoneWidth={77} />
            <Screen src={topBar} alt="Top bar showing the Exodus cover, title and artist" phone={[0, 0, 760, 112]} width={566} phoneWidth={77} />
          </div>
        </Choice>
        <Choice height={581} title="Nothing lost on a phone" text="The library drops to two across, and tracks move under the album.">
          <Phones>
            <Phone className={styles.phone} src={phoneLibrary} alt="Album library on a phone, two across" />
            <Phone className={styles.phone} src={phoneAlbum} alt="Traveller on a phone, with its tracks below" />
          </Phones>
        </Choice>
      </Choices>
    </>
  );
}
