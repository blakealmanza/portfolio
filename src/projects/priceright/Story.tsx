import { Phone, Phones, Screen } from "@/components/media";
import { StoryCopy } from "@/components/primitives";
import { Band, Beside, Choice, Choices, Figures, Section, Tabs } from "@/components/sections";
import { vars } from "@/lib/css";
import material from "./images/material.webp";
import materialsList from "./images/materials-list.webp";
import priceReport from "./images/price-report.webp";
import pricingMethod from "./images/pricing-method.webp";
import tabs from "./images/tabs.webp";
import styles from "./Story.module.css";


/** Where one sale goes, in dollars. Sums to the $28.95 price. */
const sale = [
  { amount: 6.88, label: "Making it", color: "#13201a" },
  { amount: 5.86, label: "Selling costs", color: "#3f6e58" },
  { amount: 2.75, label: "Etsy fees", color: "#7dbb9b" },
  { amount: 13.46, label: "Profit", color: "#a1e6c3" },
];

const total = sale.reduce((sum, part) => sum + part.amount, 0);
const percent = (amount: number) => `${(amount / total) * 100}%`;

const channels = [
  { name: "Direct sales", price: "$25.95", margin: "48.6%", lowest: "$12.97" },
  { name: "Etsy", price: "$28.95", margin: "46.5%", lowest: "$14.08" },
  { name: "Gift shop consignment", price: "$35.95", margin: "35.8%", lowest: "$17.57" },
];

/** Follows one candle through the app. */
export function Story() {
  return (
    <>
      <Section statement="A price has to cover more than materials. Freight, scrap, shipping and fees each take a share, and a spreadsheet makes it easy to miss one.">
        <div className={styles.sale}>
          <h2 className={styles.saleTitle}>Where a $28.95 candle on Etsy goes</h2>
          <ul className={styles.shares} style={vars({ "--shares": sale.map((part) => `${part.amount}fr`).join(" ") })}>
            {sale.map((part, index) => (
              <li
                key={part.label}
                style={vars({
                  "--color": part.color,
                  "--start": percent(sale.slice(0, index).reduce((sum, earlier) => sum + earlier.amount, 0)),
                  "--share": percent(part.amount),
                })}
              >
                <span className={styles.bar} />
                <span className={styles.amount}>${part.amount.toFixed(2)}</span>
                <span className={styles.part}>{part.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Beside columns="minmax(0, 440fr) minmax(0, 760fr)">
        <StoryCopy title="What it really costs">
          Each material counts its freight, duties and scrap along with its price. That’s how $1.30 of soy wax becomes $1.42 in every candle.
        </StoryCopy>
        <Phones>
          <Phone src={materialsList} alt="Materials for one candle, adding up to $4.21" />
          <Phone src={material} alt="Soy wax with its freight and scrap allowance" />
        </Phones>
      </Beside>

      <section className={styles.channels}>
        <StoryCopy title="A price for every channel">
          Set one target: a profit, a margin or a markup. PriceRight works back through each channel’s fees and rounds up.
        </StoryCopy>
        <table className={styles.ledger}>
          <thead>
            <tr>
              <th scope="col">Channel</th>
              <th scope="col">Price</th>
              <th scope="col">Margin</th>
              <th scope="col">
                Lowest <span className={styles.long}>without a loss</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {channels.map((channel) => (
              <tr key={channel.name}>
                <th scope="row" className={styles.channel}>
                  {channel.name}
                </th>
                <td className={styles.price}>{channel.price}</td>
                <td>{channel.margin}</td>
                <td>{channel.lowest}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Phone className={styles.pricing} src={pricingMethod} alt="Pricing screen with three channel prices and a 100% markup" />
      </section>

      <Band bg="#0e1730" ink="#f1f5f9" soft="#b4c0d0" columns="minmax(0, 400fr) minmax(0, 896fr)">
        <StoryCopy title="The math on paper">Any product exports as a PDF that breaks one sale into its costs, fees and profit. It adds up to the cent.</StoryCopy>
        <Screen className={styles.report} src={priceReport} alt="PDF price report for a lavender soy candle" region={[0, 0, 1836, 1920]} phone={[90, 90, 1660, 1320]} width={765} />
      </Band>

      <Choices layout="thirds" title="Less app, clearer price">
        <Choice height={320} title="Say when no price works" text="No price leaves a 30% margin after 70% in fees. The app names the channel and explains why.">
          <div className={styles.impossible}>
            <p>
              <span>70% fees</span>
              <span>30% margin</span>
            </p>
            <div className={styles.split} />
            <p className={styles.nothing}>Nothing left to make the product</p>
          </div>
        </Choice>
        <Choice height={320} title="Cut what repeats" text="I built both, then removed them. Each repeated something another screen already showed.">
          <Tabs
            items={[
              { name: "What-if calculator", cut: true },
              { name: "Margins", cut: true },
            ]}
          />
        </Choice>
        <Choice className={styles.tabBar} height={320} title="Native navigation on iOS" text="Native tabs, stacks and sheets make it behave like an iPhone app. Android and web have their own.">
          <span className={styles.phoneFoot}>
            <Screen flat src={tabs} alt="Native tab bar with Products, Businesses and Settings" width={310} />
          </span>
        </Choice>
      </Choices>

      <Section statement="I redesigned the whole app around one idea: show where every dollar of a sale goes. I also drew the logo, the app icon and the launch animation.">
        <Figures
          items={[
            { value: "25+", label: "screens redesigned" },
            { value: "3", label: "platforms: iOS, Android and web" },
            { value: ".NET", label: "on Azure Functions, with sign-in through Microsoft Entra" },
          ]}
        />
      </Section>
    </>
  );
}
