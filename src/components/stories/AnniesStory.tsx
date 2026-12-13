import styles from "../Story.module.css";
import { Band, Choice, Choices, Crop, Screen, Statement, Steps, StoryCopy } from "../StoryParts";
import own from "./AnniesStory.module.css";

const src = (name: string) => `/projects/annies-house-farm-sitting/${name}.webp`;

/** Made-up events, so the diagram shows what is hidden without showing anything of Annie's. */
const events = [
  { dates: "Dec 10–12", name: "Farm stay" },
  { dates: "Dec 21", name: "Dentist" },
  { dates: "Dec 28–31", name: "Family trip" },
];

function Events({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className={`${styles.card} ${own.events}`}>
      {events.map((event) => (
        <li key={event.dates}>
          <span>{event.dates}</span>
          {hidden ? "Busy" : event.name}
        </li>
      ))}
    </ul>
  );
}

/** Opens on Annie herself, then shows how her own calendar runs the site. */
export function AnniesStory() {
  return (
    <>
      <div className={own.about}>
        <Screen src={src("about")} alt="Annie standing between two horses, beside the words A familiar face. For your familiar place." size={[2400, 1448]} phone={[206, 165, 760, 1065]} width={1440} />
      </div>

      <Statement>People are handing over their home and their animals. So the site introduces Annie first, with her own photos and in her own voice.</Statement>

      <Band bg="#3a432c" ink="#f7f3ea" soft="#cbd0bb" columns="minmax(0, 500fr) minmax(0, 796fr)">
        <StoryCopy title="Only the days she’s free">
          Customers pick a range, and the days Annie is already booked are crossed out. It reads her real calendar, and never shows what’s on it.
        </StoryCopy>
        <div className={own.calendar}>
          <Crop src={src("booking-calendar")} alt="Date picker with booked days crossed out" size={[782, 976]} region={[4, 4, 774, 968]} width={440} />
        </div>
      </Band>

      <section className={styles.section}>
        <StoryCopy title="Her phone is the admin panel">Annie blocks dates the way she always has. There’s nothing new to log in to and no monthly bill.</StoryCopy>
        <Steps
          caption="Sample calendar shown."
          columns="minmax(0, 330fr) minmax(0, 300fr) minmax(0, 400fr)"
          gap={105}
          items={[
            { key: "calendar", visual: <Events />, labels: [{ title: "Annie’s calendar", detail: "Google or Apple, on her phone" }] },
            { key: "busy", visual: <Events hidden />, labels: [{ title: "Only the dates", detail: "A Cloudflare Worker turns busy events into unavailable days" }] },
            {
              key: "free",
              visual: <Crop className={own.days} src={src("booking-calendar")} alt="Booking calendar with the same days crossed out" size={[782, 976]} region={[30, 378, 722, 396]} width={420} />,
              labels: [{ title: "The days she’s free", detail: "Customers pick their dates, and Annie gets the inquiry by email" }],
            },
          ]}
        />
      </section>

      <Choices thirds title="Seen before a customer sees it">
        <Choice className={own.state} height={554} title="Still checking" text="Dates stay dimmed until her calendar answers.">
          <Screen src={src("calendar-checking")} alt="Calendar with its dates dimmed while it checks availability" size={[760, 951]} width={341} />
        </Choice>
        <Choice className={own.state} height={554} title="Can’t reach her calendar" text="It uses the last good copy for up to a week. After that, it says so and still takes the inquiry.">
          <Screen src={src("calendar-offline")} alt="Calendar saying availability couldn’t be checked" size={[778, 1082]} width={341} />
        </Choice>
        <Choice className={own.state} height={554} title="Nearly booked" text="Crossed-out days can’t be picked, so nobody asks for one she can’t do.">
          <Screen src={src("calendar-busy")} alt="Calendar with most days crossed out" size={[778, 972]} width={341} />
        </Choice>
      </Choices>

      <section className={styles.section}>
        <StoryCopy title="Three kinds of care">
          Each service says what Annie will ask about before she takes the job, so the first conversation starts in the right place.
        </StoryCopy>
        <Screen src={src("services")} alt="Services section covering farm animal care, house sitting and pet care" size={[2400, 1347]} phone={[280, 60, 900, 1130]} width={1344} />
      </section>
    </>
  );
}
