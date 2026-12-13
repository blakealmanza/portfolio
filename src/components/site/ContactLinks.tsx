import { contact, profileLinks } from "@/config/site";
import link from "@/styles/link.module.css";
import { ExternalLink } from "./ExternalLink";

/** Every way to get in touch. `full` adds the phone number. */
export function ContactLinks({ full = false, className }: { full?: boolean; className: string }) {
  return (
    <ul className={className}>
      <li>
        <a className={link.link} href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
      </li>
      {full && (
        <li>
          <a className={link.link} href={contact.phone.href}>
            {contact.phone.display}
          </a>
        </li>
      )}
      {profileLinks.map((profile) => (
        <li key={profile.label}>
          <ExternalLink href={profile.href} label={profile.name}>
            {profile.label}
          </ExternalLink>
        </li>
      ))}
    </ul>
  );
}
