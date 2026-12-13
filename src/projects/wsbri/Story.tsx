import { Screen } from "@/components/media";
import { Captioned, Card, CheckIcon, Grid, ItemLabel, Statement, StoryCopy } from "@/components/primitives";
import { Band, Beside, Figures, Section, Steps } from "@/components/sections";
import alert from "./images/alert.webp";
import arenas from "./images/arenas.webp";
import event from "./images/event.webp";
import eventsList from "./images/events-list.webp";
import notices from "./images/notices.webp";
import styles from "./Story.module.css";

/** One race as three sites might list it. */
const listings = [
  { title: "Winter Series Rd. 1", detail: "1/16 · Saddle Creek", font: "Georgia, serif" },
  { title: "WINTER SERIES #1", detail: "Sat Jan 16 @ Saddle Creek Arena", font: "Arial, sans-serif" },
  { title: "Saddle Creek Winter Series (1)", detail: "January 16th, 2027", font: "'Trebuchet MS', sans-serif" },
];

/** Follows one race from three websites to one calendar. Every race shown is a made-up sample. */
export function Story() {
  return (
    <>
      <Statement>Races used to be scattered across producer websites, social posts and group updates. Riders had to piece the season together themselves.</Statement>

      <Section title="From three websites to one calendar" text="Scrapers do the typing. A person makes the call, because a wrong date can cost a rider a long haul.">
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
                  <div className={styles.listings}>
                    {listings.map((listing) => (
                      <Card key={listing.title} tone="white" className={styles.listing} style={{ fontFamily: listing.font }}>
                        <p>{listing.title}</p>
                        <p>{listing.detail}</p>
                      </Card>
                    ))}
                  </div>
                  <svg className={styles.merge} viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 45C50 45 50 150 100 150M0 150H100M0 255C50 255 50 150 100 150" />
                  </svg>
                </>
              ),
              labels: [{ title: "Three sites, three spellings", detail: "Python scrapers read each one" }],
            },
            {
              key: "match",
              visual: (
                <Card tone="white">
                  <ItemLabel
                    title="Winter Series: Round 1"
                    detail={
                      <>
                        Sat, Jan 16
                        <br />
                        Saddle Creek Arena
                      </>
                    }
                  />
                  <p className={styles.approved}>
                    <CheckIcon />
                    Approved by a person
                  </p>
                </Card>
              ),
              labels: [{ title: "One match, one approval", detail: "Likely duplicates are paired up for review" }],
            },
            {
              key: "riders",
              visual: <Screen src={alert} alt="Event card in a registration email" region={[111, 547, 1098, 318]} width={420} />,
              labels: [{ title: "One event for riders", detail: "On the calendar and in their reminders" }],
            },
          ]}
        />
      </Section>

      <Beside columns="minmax(0, 500fr) minmax(0, 700fr)">
        <StoryCopy title="One series, many dates">A series is stored once with its own dates. Cancel one night, and only that night changes.</StoryCopy>
        <div className={styles.dates}>
          <Screen src={event} alt="Five numbered dates in one race series" region={[1946, 432, 634, 588]} width={480} />
        </div>
      </Beside>

      <Section title="Find the race, then plan the haul">
        <Grid columns={2} stack="phone">
          <Captioned caption="Filter by distance, registration or event type. Sample events shown.">
            <Screen src={eventsList} alt="List of upcoming events with filters" phone={[906, 414, 1560, 1056]} width={662} />
          </Captioned>
          <Captioned caption="Every date, entry fee and class on one page. Sample events shown.">
            <Screen src={event} alt="Event page with dates, schedule and class pricing" region={[0, 0, 2880, 1800]} phone={[270, 414, 1608, 1080]} width={662} />
          </Captioned>
        </Grid>
      </Section>

      <Beside columns="minmax(0, 608fr) minmax(0, 592fr)">
        <div className={styles.email}>
          <Screen src={alert} alt="Email about one race opening and one closing today" region={[0, 0, 1320, 1320]} width={560} />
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
          <Screen src={arenas} alt="Arena directory with videos beside a map" phone={[830, 640, 1860, 1158]} width={996} />
        </div>
      </Band>

      <Beside columns="minmax(0, 400fr) minmax(0, 800fr)">
        <StoryCopy title="One feed for every change">
          Added races, cancellations and producer notices are posted together, so nobody has to catch the right social post.
        </StoryCopy>
        <Screen src={notices} alt="Feed of recent notices" region={[1040, 40, 1150, 560]} phone={[1040, 40, 740, 560]} width={800} />
      </Beside>

      <Section title="What it changed">
        <Figures
          items={[
            { value: "200+", label: "users served" },
            { value: "~80%", label: "less manual event entry" },
          ]}
        />
      </Section>
    </>
  );
}
