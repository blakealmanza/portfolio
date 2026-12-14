import { Screen } from "@/components/media";
import { Card, Container, Statement, StoryCopy } from "@/components/primitives";
import { Band, Choice, Choices, Section, Steps } from "@/components/sections";
import about from "./images/about.webp";
import bookingCalendar from "./images/booking-calendar.webp";
import calendarBusy from "./images/calendar-busy.webp";
import calendarChecking from "./images/calendar-checking.webp";
import calendarOffline from "./images/calendar-offline.webp";
import services from "./images/services.webp";
import styles from "./Story.module.css";

/** Made-up events, so the diagram shows what is hidden without showing anything of Annie's. */
const events = [
  { dates: "Dec 10–12", name: "Farm stay" },
  { dates: "Dec 21", name: "Dentist" },
  { dates: "Dec 28–31", name: "Family trip" },
];

function Events({ hidden = false }: { hidden?: boolean }) {
  return (
    <Card as="ul" tone="white" layout="rows" className={styles.events}>
      {events.map((event) => (
        <li key={event.dates}>
          <span>{event.dates}</span>
          {hidden ? "Busy" : event.name}
        </li>
      ))}
    </Card>
  );
}

/** Opens on Annie herself, then shows how her own calendar runs the site. */
export function Story() {
  return (
    <>
      <Container width="window" className={styles.about}>
        <Screen src={about} alt="Annie standing between two horses, beside the words A familiar face. For your familiar place." phone={[206, 165, 760, 1065]} width={1440} />
      </Container>

      <Statement>People are handing over their home and their animals. So the site introduces Annie first, with her own photos and in her own voice.</Statement>

      <Band bg="#3a432c" ink="#f7f3ea" soft="#cbd0bb" columns="minmax(0, 500fr) minmax(0, 796fr)">
        <StoryCopy title="Only the days she’s free">
          Customers pick a range, and the days Annie is already booked are crossed out. It reads her real calendar, and never shows what’s on it.
        </StoryCopy>
        <div className={styles.calendar}>
          <Screen src={bookingCalendar} alt="Date picker with booked days crossed out" region={[4, 4, 774, 968]} width={440} />
        </div>
      </Band>

      <Section title="Her phone is the admin panel" text="Annie blocks dates the way she always has. There’s nothing new to log in to and no monthly bill.">
        <Steps
          caption="Sample calendar shown."
          columns="minmax(0, 330fr) minmax(0, 300fr) minmax(0, 400fr)"
          gap={105}
          items={[
            { key: "calendar", visual: <Events />, labels: [{ title: "Annie’s calendar", detail: "Google or Apple, on her phone" }] },
            { key: "busy", visual: <Events hidden />, labels: [{ title: "Only the dates", detail: "A Cloudflare Worker turns busy events into unavailable days" }] },
            {
              key: "free",
              visual: <Screen className={styles.days} src={bookingCalendar} alt="Booking calendar with the same days crossed out" region={[30, 378, 722, 396]} width={420} />,
              labels: [{ title: "The days she’s free", detail: "Customers pick their dates, and Annie gets the inquiry by email" }],
            },
          ]}
        />
      </Section>

      <Choices layout="thirds" title="Seen before a customer sees it">
        <Choice className={styles.state} height={554} title="Still checking" text="Dates stay dimmed until her calendar answers.">
          <Screen src={calendarChecking} alt="Calendar with its dates dimmed while it checks availability" width={341} />
        </Choice>
        <Choice className={styles.state} height={554} title="Can’t reach her calendar" text="It uses the last good copy for up to a week. After that, it says so and still takes the inquiry.">
          <Screen src={calendarOffline} alt="Calendar saying availability couldn’t be checked" width={341} />
        </Choice>
        <Choice className={styles.state} height={554} title="Nearly booked" text="Crossed-out days can’t be picked, so nobody asks for one she can’t do.">
          <Screen src={calendarBusy} alt="Calendar with most days crossed out" width={341} />
        </Choice>
      </Choices>

      <Section title="Three kinds of care" text="Each service says what Annie will ask about before she takes the job, so the first conversation starts in the right place.">
        <Screen src={services} alt="Services section covering farm animal care, house sitting and pet care" phone={[336, 72, 1080, 1356]} width={1344} />
      </Section>
    </>
  );
}
