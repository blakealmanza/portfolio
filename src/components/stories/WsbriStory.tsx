import styles from "../Story.module.css";
import { Band, Beside, Captioned, CheckIcon, Crop, Figures, Screen, Statement, Steps, StoryCopy } from "../StoryParts";
import own from "./WsbriStory.module.css";

const src = (name: string) => `/projects/wsbri/${name}.webp`;

/** One race as three sites might list it. */
const listings = [
  { title: "Winter Series Rd. 1", detail: "1/16 · Saddle Creek", font: "Georgia, serif" },
  { title: "WINTER SERIES #1", detail: "Sat Jan 16 @ Saddle Creek Arena", font: "Arial, sans-serif" },
  { title: "Saddle Creek Winter Series (1)", detail: "January 16th, 2027", font: "'Trebuchet MS', sans-serif" },
];

/** Follows one race from three websites to one calendar. Every race shown is a made-up sample. */
export function WsbriStory() {
  return (
    <>
      <Statement>Races used to be scattered across producer websites, social posts and group updates. Riders had to piece the season together themselves.</Statement>

      <section className={styles.section}>
        <StoryCopy title="From three websites to one calendar">Scrapers do the typing. A person makes the call, because a wrong date can cost a rider a long haul.</StoryCopy>
        <Steps
          caption="Sample event shown."
          columns="minmax(0, 340fr) minmax(0, 300fr) minmax(0, 420fr)"
          gap={94}
          items={[
            {
              key: "listings",
              joins: true,
              visual: (
                <>
                  <div className={own.listings}>
                    {listings.map((listing) => (
                      <div key={listing.title} className={`${styles.card} ${own.listing}`} style={{ fontFamily: listing.font }}>
                        <p>{listing.title}</p>
                        <p>{listing.detail}</p>
                      </div>
                    ))}
                  </div>
                  <svg className={own.merge} viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 45C50 45 50 150 100 150M0 150H100M0 255C50 255 50 150 100 150" />
                  </svg>
                </>
              ),
              labels: [{ title: "Three sites, three spellings", detail: "Python scrapers read each one" }],
            },
            {
              key: "match",
              visual: (
                <div className={styles.card}>
                  <p className={styles.itemTitle}>Winter Series: Round 1</p>
                  <p className={styles.detail}>
                    Sat, Jan 16
                    <br />
                    Saddle Creek Arena
                  </p>
                  <p className={own.approved}>
                    <CheckIcon />
                    Approved by a person
                  </p>
                </div>
              ),
              labels: [{ title: "One match, one approval", detail: "Likely duplicates are paired up for review" }],
            },
            {
              key: "riders",
              visual: <Crop src={src("alert")} alt="Event card in a registration email" size={[560, 857]} region={[47, 232, 466, 135]} width={420} />,
              labels: [{ title: "One event for riders", detail: "On the calendar and in their reminders" }],
            },
          ]}
        />
      </section>

      <Beside columns="minmax(0, 500fr) minmax(0, 700fr)">
        <StoryCopy title="One series, many dates">A series is stored once with its own dates. Cancel one night, and only that night changes.</StoryCopy>
        <div className={own.dates}>
          <Crop src={src("event")} alt="Five numbered dates in one race series" size={[2400, 1850]} region={[1622, 360, 528, 490]} width={480} />
        </div>
      </Beside>

      <section className={styles.section}>
        <h2 className={styles.title}>Find the race, then plan the haul</h2>
        <div className={`${styles.figures} ${styles.two}`}>
          <Captioned caption="Filter by distance, registration or event type. Sample events shown.">
            <Screen src={src("events-list")} alt="List of upcoming events with filters" size={[2400, 1500]} phone={[755, 345, 1300, 880]} width={662} />
          </Captioned>
          <Captioned caption="Every date, entry fee and class on one page. Sample events shown.">
            <Crop src={src("event")} alt="Event page with dates, schedule and class pricing" size={[2400, 1850]} region={[0, 0, 2400, 1500]} phone={[225, 345, 1340, 900]} width={662} />
          </Captioned>
        </div>
      </section>

      <Beside columns="minmax(0, 608fr) minmax(0, 592fr)">
        <div className={own.email}>
          <Crop src={src("alert")} alt="Email about one race opening and one closing today" size={[560, 857]} region={[0, 0, 560, 560]} width={560} />
        </div>
        <StoryCopy title="A reminder on the right day">
          Riders save the races they want. The morning registration opens or closes, they get an email with the link.
        </StoryCopy>
      </Beside>

      <Band bg="#e8d4bb" ink="#231b11" soft="#57483a" columns="minmax(0, 300fr) minmax(0, 996fr)">
        <StoryCopy title="Know the arena">
          A map and directory of arenas across the region, with video of the grounds and notes on gates and parking.
        </StoryCopy>
        <div>
          <Screen src={src("arenas")} alt="Arena directory with videos beside a map" size={[2992, 1798]} phone={[830, 640, 1860, 1158]} width={996} />
        </div>
      </Band>

      <Beside columns="minmax(0, 400fr) minmax(0, 800fr)">
        <StoryCopy title="One feed for every change">
          Added races, cancellations and producer notices are posted together, so nobody has to catch the right social post.
        </StoryCopy>
        <Crop src={src("notices")} alt="Feed of recent notices" size={[2232, 1216]} region={[1040, 40, 1150, 560]} phone={[1040, 40, 740, 560]} width={800} />
      </Beside>

      <section className={styles.section}>
        <h2 className={styles.title}>What it changed</h2>
        <Figures
          items={[
            { value: "200+", label: "users served" },
            { value: "~80%", label: "less manual event entry" },
          ]}
        />
      </section>
    </>
  );
}
