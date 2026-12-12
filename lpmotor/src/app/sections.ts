import { About } from "../sections/About";
import { Contacts } from "../sections/Contacts";
import { Footer } from "../sections/Footer";
import { Header } from "../sections/Header";
import { Hero } from "../sections/Hero";
import { Prices } from "../sections/Prices";
import { Promotions } from "../sections/Promotions";
import { Reviews } from "../sections/Reviews";
import { Services } from "../sections/Services";
import { Team } from "../sections/Team";

const header = { name: "header", prefix: "bnav", Component: Header } as const;
const footer = { name: "footer", prefix: "bftr", Component: Footer } as const;
const services = {
  name: "services",
  prefix: "bsvc",
  Component: Services,
} as const;
const prices = { name: "prices", prefix: "bprc", Component: Prices } as const;
const reviews = {
  name: "reviews",
  prefix: "brev",
  Component: Reviews,
} as const;
const contacts = {
  name: "contacts",
  prefix: "bcnt",
  Component: Contacts,
} as const;

export const mainSections = [
  { name: "hero", prefix: "bhro", Component: Hero },
  { name: "about", prefix: "babt", Component: About },
  { name: "team", prefix: "btim", Component: Team },
  services,
  { name: "promotions", prefix: "bpro", Component: Promotions },
  prices,
  reviews,
  contacts,
] as const;

export const sections = [header, ...mainSections, footer] as const;
export const interactiveSections = [
  header,
  services,
  prices,
  reviews,
  contacts,
];
