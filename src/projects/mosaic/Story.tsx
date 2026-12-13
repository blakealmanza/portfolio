import { Screen, ShotFrame } from "@/components/media";
import { Captioned, Card, CheckIcon, Grid, ItemLabel, StoryCopy } from "@/components/primitives";
import { Annotated, Band, Beside, Choice, Choices, Pair, PairItem, Section, Steps, type Pointer } from "@/components/sections";
import carrier from "./images/carrier.webp";
import device from "./images/device.webp";
import exploded from "./images/exploded.webp";
import preview from "./images/preview.webp";
import review from "./images/review.webp";
import schematic from "./images/schematic.webp";
import settings from "./images/settings.webp";
import setup from "./images/setup.webp";
import styles from "./Story.module.css";

/** Where each part is in the exploded render. */
const parts: Pointer[] = [
  { title: "Acrylic front", detail: "One clear sheet", side: "left", y: 100, to: [497, 127] },
  { title: "5″ touchscreen", detail: "On an ESP32-P4 board", side: "left", y: 232, to: [479, 220] },
  { title: "Carrier board", detail: "My own circuit board", side: "left", y: 386, to: [516, 347] },
  { title: "Enclosure", detail: "Modeled around the parts", side: "left", y: 560, to: [460, 462] },
  { title: "Knob", detail: "Turn and press", side: "right", y: 120, to: [826, 180] },
  { title: "Light ring", detail: "Spreads the glow", side: "right", y: 256, to: [829, 276] },
  { title: "LED ring", detail: "Sits under the knob", side: "right", y: 360, to: [820, 360] },
  { title: "Rotary encoder", detail: "Reads the knob", side: "right", y: 450, to: [804, 437] },
];

/** Takes the device apart, then follows a notification to it. */
export function Story() {
  return (
    <>
      <Section title="Designed around the real parts" text="I modeled the enclosure around everything it holds, and the same model renders every product image here.">
        <Annotated height={788} labels={parts} edges={{ left: 292, right: 1060, text: 220 }} picture={[392, 34, 570]} small={420}>
          <Screen flat src={exploded} alt="Mosaic taken apart into its front, screen, boards, knob and enclosure" width={570} />
        </Annotated>
      </Section>

      <Section statement="Most notifications need a glance or a quick answer, but each one still costs a window switch. Mosaic moves them to a small display beside the keyboard.">
        <Grid ruled columns={2}>
          <div>
            <ItemLabel as="h2" paragraph title="Working on the device" detail="Wi-Fi setup, pairing with the server, and showing and dismissing notifications." />
          </div>
          <div>
            <ItemLabel as="h2" paragraph title="In progress" detail="Service integrations, starting with GitHub. Calendar, Slack and Jira are planned." />
          </div>
        </Grid>
      </Section>

      <Band className={styles.review} bg="#000000" ink="#f4f3f7" soft="#b5b2bf" columns="minmax(0, 376fr) minmax(0, 957fr)">
        <StoryCopy title="Act without switching windows">
          A review request shows who asked and how big the change is. Approve it here, open it on the laptop, or dismiss it with the knob.
        </StoryCopy>
        <Screen flat className={styles.render} src={review} alt="Mosaic showing a GitHub review request, lit blue from below" width={1005} phoneWidth={100} />
      </Band>

      <div className={styles.board}>
        <Beside columns="minmax(0, 780fr) minmax(0, 400fr)">
          <Screen flat className={styles.carrier} src={carrier} alt="Carrier board with connectors for the encoder, light sensor and LEDs" width={780} />
          <StoryCopy title="A board instead of hand wiring">
            This 30 × 70 mm board plugs onto the display and gives every part its own latching connector. It replaces a hand-wired prototype.
          </StoryCopy>
        </Beside>
        <Captioned caption="Buffers lift the LED data to a clean 5 V, and pull-downs keep the LEDs dark while the chip starts.">
          <Card tone="outline" className={styles.schematic}>
            <Screen flat src={schematic} alt="Carrier board schematic with LED buffers, jumpers and connectors" region={[0, 23, 2583, 1028]} phone={[0, 0, 1300, 1051]} width={1240} />
          </Card>
        </Captioned>
      </div>

      <Pair>
        <PairItem title="Set up from a phone" text="Scan the code to join the device’s own Wi-Fi and open its setup page. There’s no app to install.">
          <Screen src={setup} alt="Setup screen with a QR code" width={566} />
        </PairItem>
        <PairItem title="Made for a knob and a fingertip" text="Type is sized for desk distance, and brightness follows the light in the room.">
          <Screen src={settings} alt="Settings for brightness, sounds, volume and LED lights" width={566} />
        </PairItem>
      </Pair>

      <Choices title="Test it before it’s built">
        <Choice height={464} title="Run the real firmware on a laptop" text="A preview builds the actual firmware against simulated hardware, so screens are designed without flashing a board.">
          <div className={styles.window}>
            <div className={styles.windowBar} aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <Screen flat src={preview} alt="Mosaic firmware showing its clock screen in a laptop window" width={608} />
          </div>
        </Choice>
        <Choice height={464} title="Check the board like code" text="Every pull request to the circuit board runs these, and any violation fails it.">
          <Card as="ul" tone="white" layout="rows" className={styles.checks}>
            {["Electrical rules", "Design rules", "Fabrication files"].map((check) => (
              <li key={check}>
                <CheckIcon />
                {check}
              </li>
            ))}
          </Card>
        </Choice>
      </Choices>

      <Section title="Your keys stay on your server" text="The server holds every service connection, so no third-party credentials live on the device.">
        <Steps
          caption="Sample notification shown."
          columns="minmax(0, 340fr) minmax(0, 272fr) minmax(0, 508fr)"
          gap={64}
          items={[
            {
              key: "github",
              visual: (
                <Card tone="white" className={styles.notification}>
                  <ItemLabel
                    title="Avery requested your review"
                    detail={
                      <>
                        mosaic-device/mosaic #194
                        <br />
                        Show and run notification actions on the device
                      </>
                    }
                  />
                </Card>
              ),
              labels: [{ title: "GitHub", detail: "First integration, in progress" }],
            },
            {
              key: "server",
              visual: (
                <Card tone="white" className={styles.notification}>
                  <p className={styles.cardTitle}>Your .NET server</p>
                  <p className={styles.key}>
                    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="4" y="11" width="16" height="10" rx="2" />
                      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                    </svg>
                    GitHub key stays here
                  </p>
                </Card>
              ),
              labels: [{ title: "Self-hosted", detail: "Managed from a React admin app" }],
            },
            {
              key: "device",
              visual: (
                <ShotFrame
                  className={styles.device}
                  shot={{ src: device, alt: "Mosaic showing the same review request", frame: "device" }}
                  sizes="(max-width: 900px) 92vw, 36vw"
                />
              ),
              labels: [
                { title: "Mosaic", detail: "C++ and LVGL on an ESP32-P4" },
                { title: "Desktop companion", detail: "Opens things on the laptop" },
              ],
            },
          ]}
        />
      </Section>
    </>
  );
}
