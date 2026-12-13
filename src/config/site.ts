export const site = {
  name: "Blake Almanza",
  title: "Blake Almanza | Engineer & Designer",
  role: "Engineer & Designer",
  description:
    "Blake Almanza designs and builds software, hardware, and the systems behind them.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, ""),
  resumeHref: "/Blake_Almanza_Resume.pdf",
};

export const contact = {
  email: "blakealmanza02@gmail.com",
  phone: { display: "(360) 202-8791", href: "tel:+13602028791" },
  linkedin: "https://www.linkedin.com/in/blakealmanza",
  github: "https://github.com/blakealmanza",
};

/** The places to find me that open in a new tab. `name` is the fuller one, for screen readers. */
export const profileLinks = [
  { label: "Resume", name: "Resume (PDF)", href: site.resumeHref },
  { label: "LinkedIn", name: "LinkedIn", href: contact.linkedin },
  { label: "GitHub", name: "GitHub", href: contact.github },
];
