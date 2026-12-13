import Image from "next/image";
import { ShotFrame } from "../ShotFrame";
import styles from "../Story.module.css";
import { Annotated, Band, Beside, Captioned, CheckIcon, Choice, Choices, Crop, Pair, PairItem, Screen, Statement, Steps, StoryCopy } from "../StoryParts";
import own from "./MosaicStory.module.css";

const src = (name: string) => `/projects/mosaic/${name}.webp`;

/** Where each part is in the exploded render. */
const parts = [
  { title: "Acrylic front", detail: "One clear sheet", side: "left", y: 100, to: [497, 127] },
  { title: "5″ touchscreen", detail: "On an ESP32-P4 board", side: "left", y: 232, to: [479, 220] },
  { title: "Carrier board", detail: "My own circuit board", side: "left", y: 386, to: [516, 347] },
  { title: "Enclosure", detail: "Modeled around the parts", side: "left", y: 560, to: [460, 462] },
  { title: "Knob", detail: "Turn and press", side: "right", y: 120, to: [826, 180] },
  { title: "Light ring", detail: "Spreads the glow", side: "right", y: 256, to: [829, 276] },
  { title: "LED ring", detail: "Sits under the knob", side: "right", y: 360, to: [820, 360] },
  { title: "Rotary encoder", detail: "Reads the knob", side: "right", y: 450, to: [804, 437] },
] satisfies Parameters<typeof Annotated>[0]["labels"];

/** Takes the device apart, then follows a notification to it. */
export function MosaicStory() {
  return (
    <>
      <section className={styles.section}>
        <StoryCopy title="Designed around the real parts">
          I modeled the enclosure around everything it holds, and the same model renders every product image here.
        </StoryCopy>
        <Annotated height={788} labels={parts} edges={{ left: 292, right: 1060, text: 220 }} picture={[392, 34, 570]} small={420}>
          <Image className={own.whole} src={src("exploded")} alt="Mosaic taken apart into its front, screen, boards, knob and enclosure" width={920} height={1160} quality={90} sizes="(max-width: 900px) 420px, 43vw" />
        </Annotated>
      </section>

      <section className={styles.intro}>
        <Statement>
          Most notifications need a glance or a quick answer, but each one still costs a window switch. Mosaic moves them to a small display beside the keyboard.
        </Statement>
        <div className={`${styles.columns} ${own.status}`}>
          <div>
            <h2 className={styles.itemTitle}>Working on the device</h2>
            <p className={styles.itemText}>Wi-Fi setup, pairing with the server, and showing and dismissing notifications.</p>
          </div>
          <div>
            <h2 className={styles.itemTitle}>In progress</h2>
            <p className={styles.itemText}>Service integrations, starting with GitHub. Calendar, Slack and Jira are planned.</p>
          </div>
        </div>
      </section>

      <Band className={own.review} bg="#000000" ink="#f4f3f7" soft="#b5b2bf" columns="minmax(0, 376fr) minmax(0, 957fr)">
        <StoryCopy title="Act without switching windows">
          A review request shows who asked and how big the change is. Approve it here, open it on the laptop, or dismiss it with the knob.
        </StoryCopy>
        <Image className={own.render} src={src("review")} alt="Mosaic showing a GitHub review request, lit blue from below" width={2024} height={1450} quality={90} sizes="(max-width: 900px) 100vw, 70vw" />
      </Band>

      <div className={own.board}>
        <Beside columns="minmax(0, 780fr) minmax(0, 400fr)">
          <Image className={own.carrier} src={src("carrier")} alt="Carrier board with connectors for the encoder, light sensor and LEDs" width={1440} height={740} quality={90} sizes="(max-width: 900px) 92vw, 55vw" />
          <StoryCopy title="A board instead of hand wiring">
            This 30 × 70 mm board plugs onto the display and gives every part its own latching connector. It replaces a hand-wired prototype.
          </StoryCopy>
        </Beside>
        <Captioned caption="Buffers lift the LED data to a clean 5 V, and pull-downs keep the LEDs dark while the chip starts.">
          <div className={own.schematic}>
            <Crop flat src={src("schematic")} alt="Carrier board schematic with LED buffers, jumpers and connectors" size={[2583, 1051]} region={[0, 23, 2583, 1028]} phone={[0, 0, 1300, 1051]} width={1240} />
          </div>
        </Captioned>
      </div>

      <Pair>
        <PairItem title="Set up from a phone" text="Scan the code to join the device’s own Wi-Fi and open its setup page. There’s no app to install.">
          <Screen src={src("setup")} alt="Setup screen with a QR code" size={[1280, 720]} width={566} />
        </PairItem>
        <PairItem title="Made for a knob and a fingertip" text="Type is sized for desk distance, and brightness follows the light in the room.">
          <Screen src={src("settings")} alt="Settings for brightness, sounds, volume and LED lights" size={[1280, 720]} width={566} />
        </PairItem>
      </Pair>

      <Choices title="Test it before it’s built">
        <Choice height={464} title="Run the real firmware on a laptop" text="A preview builds the actual firmware against simulated hardware, so screens are designed without flashing a board.">
          <div className={own.window}>
            <div className={own.windowBar} aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <Image src={src("preview")} alt="Mosaic firmware showing its clock screen in a laptop window" width={1280} height={720} quality={90} sizes="(max-width: 900px) 84vw, 43vw" />
          </div>
        </Choice>
        <Choice height={464} title="Check the board like code" text="Every pull request to the circuit board runs these, and any violation fails it.">
          <ul className={`${styles.card} ${own.checks}`}>
            {["Electrical rules", "Design rules", "Fabrication files"].map((check) => (
              <li key={check}>
                <CheckIcon />
                {check}
              </li>
            ))}
          </ul>
        </Choice>
      </Choices>

      <section className={styles.section}>
        <StoryCopy title="Your keys stay on your server">The server holds every service connection, so no third-party credentials live on the device.</StoryCopy>
        <Steps
          caption="Sample notification shown."
          columns="minmax(0, 340fr) minmax(0, 272fr) minmax(0, 508fr)"
          gap={64}
          items={[
            {
              key: "github",
              visual: (
                <div className={styles.card}>
                  <p className={own.cardTitle}>Avery requested your review</p>
                  <p className={styles.detail}>
                    mosaic-device/mosaic #194
                    <br />
                    Show and run notification actions on the device
                  </p>
                </div>
              ),
              labels: [{ title: "GitHub", detail: "First integration, in progress" }],
            },
            {
              key: "server",
              visual: (
                <div className={styles.card}>
                  <p className={own.cardTitle}>Your .NET server</p>
                  <p className={own.key}>
                    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="4" y="11" width="16" height="10" rx="2" />
                      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                    </svg>
                    GitHub key stays here
                  </p>
                </div>
              ),
              labels: [{ title: "Self-hosted", detail: "Managed from a React admin app" }],
            },
            {
              key: "device",
              visual: (
                <ShotFrame
                  className={own.device}
                  shot={{ src: src("device"), width: 1548, height: 742, alt: "Mosaic showing the same review request", frame: "device" }}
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
      </section>
    </>
  );
}
