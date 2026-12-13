import { Container } from "../primitives";
import { ContactLinks } from "./ContactLinks";
import styles from "./SiteFooter.module.css";

/** Closes a case study with how to get in touch. */
export function SiteFooter() {
  return (
    <Container as="footer" className={styles.footer}>
      <h2 className={styles.title}>Get in touch</h2>
      <ContactLinks className={styles.links} />
    </Container>
  );
}
