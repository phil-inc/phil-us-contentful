import { TRUSTPILOT_SCORE } from "../../constants/trustpilot";

export type CompanyValue = { num: string; title: string; body: string; bar: string };

export const VALUES: CompanyValue[] = [
  { num: "01", title: "Patients First", body: "Every decision starts with making access simpler for the patient.", bar: "linear-gradient(90deg, #00615E, #00827E)" },
  { num: "02", title: "Partnership", body: "We work alongside pharma, providers, and pharmacies as one united ecosystem.", bar: "linear-gradient(90deg, #00827E, #1B9489)" },
  { num: "03", title: "People", body: "We hire mission-driven people dedicated to improving the patient experience.", bar: "linear-gradient(90deg, #1B9489, #2EA594)" },
  { num: "04", title: "Ownership", body: "We take responsibility for results, not just effort.", bar: "linear-gradient(90deg, #2EA594, #5ABEA4)" },
];

export type CompanyStat = { value: number; suffix: string; label: string[] };

export const STATS: CompanyStat[] = [
  { value: 2, suffix: "x+", label: ["Patient Starts", "vs. Traditional Access Channels"] },
  { value: 3, suffix: "x+", label: ["Refill Adherence", "vs. Traditional Access Channels"] },
  { value: 3, suffix: "x+", label: ["Gross-to-Net Performance", "vs. Traditional Access Channels"] },
];

export const TRUSTPILOT_STAT: CompanyStat = {
  value: TRUSTPILOT_SCORE,
  suffix: "/5.0",
  label: ["Patient Satisfaction Score"],
};

export type TeamMember = { name: string; role: string[] };

export const TEAM: TeamMember[] = [
  { name: "Deepak Thomas", role: ["Founder & Chief", "Executive Officer"] },
  { name: "Puran Singh", role: ["Co-Founder &", "VP Engineering"] },
  { name: "Chander Viswanathan", role: ["Chief Technology &", "Operations Officer"] },
  { name: "Sean Burkardt", role: ["Chief Financial Officer"] },
  { name: "Sahil Naik", role: ["Chief Growth Officer"] },
  { name: "Allison Bridges", role: ["SVP Client Success"] },
  { name: "Josh Zeidman", role: ["SVP Business Development"] },
  { name: "Maria Klagos", role: ["SVP People Operations"] },
  { name: "Robert Schumaker", role: ["SVP Pharmacy Network &", "Wholesale Operations"] },
  { name: "Peter Darch", role: ["SVP Business Operations"] },
  { name: "Lirys Crawford", role: ["VP HCP Engagement"] },
  { name: "Dhananjay Ramaswamy", role: ["VP Product Management"] },
  { name: "Peggy Wang", role: ["VP Finance"] },
  { name: "Ryan Sutton", role: ["VP Operational Excellence"] },
  { name: "Justin Mills", role: ["VP Controller"] },
];

export const STORY = [
  {
    label: "The Problem",
    color: "#00615E",
    body: "Getting a prescription filled should not be the hardest part of treatment, but for many patients it is.",
  },
  {
    label: "Our Mission",
    color: "#5ABEA4",
    body: "PHIL began with a patient who lived that frustration and our mission has not changed: make every step from prescription to treatment simpler, with the patient first.",
  },
  {
    label: "Our Platform",
    color: "#09AAA5",
    body: "Today, we bring intake, routing, dispensing, and analytics together in our platform, pairing AI-driven technology with human-first care. Programs are fully flexible, so pharma manufacturers can customize them to their brand goals and patients’ needs, from a first launch to a full portfolio.",
  },
];

export type PillarCard = { title: string; lead: string; body: string; bg: string; bar: string; rule: string };

export const PILLARS: PillarCard[] = [
  {
    title: "Access",
    lead: "Start more patients on their prescribed treatment.",
    body: "A digital front door lets patients begin through their doctor’s office, telehealth, or a prescription transfer, with fast, free home delivery by default. Brands see 2x+ patient starts compared to traditional access channels.",
    bg: "linear-gradient(180deg, #D3E6E4 0%, #EEF5F4 55%, #FFFFFF 100%)",
    bar: "linear-gradient(90deg, #00615E, #00827E)",
    rule: "#00615E",
  },
  {
    title: "Affordability",
    lead: "Make the affordable path the easy one.",
    body: "One-click PA forms arrive pre-populated for provider review, and flexible business rules surface the most affordable option for each patient, whether insurance, cash, or hybrid. PHIL delivers a 90%+ PA submission rate, and brands see 3x+ gross-to-net performance.",
    bg: "linear-gradient(180deg, #D3EFE6 0%, #EEF8F5 55%, #FFFFFF 100%)",
    bar: "linear-gradient(90deg, #00827E, #5ABEA4)",
    rule: "#5ABEA4",
  },
  {
    title: "Adherence",
    lead: "Help patients follow their treatment plan.",
    body: "Refill reminders, brand-specific education, and affordability that carries through every refill help patients take their medication as directed. Brands see 3x+ refill adherence compared to traditional access channels.",
    bg: "linear-gradient(180deg, #CDEBEE 0%, #ECF7F8 55%, #FFFFFF 100%)",
    bar: "linear-gradient(90deg, #5ABEA4, #09AAA5)",
    rule: "#09AAA5",
  },
];

export type Testimonial = { eyebrow: string; quote: string; name: string; role: string; featured?: boolean };

export const TESTIMONIALS: Testimonial[] = [
  {
    eyebrow: "What Pharma Says",
    quote:
      "PHIL is very strong in driving starts and adherence across our portfolio. As a partner, we love their willingness to be agile and create new things with us that hadn’t necessarily been done before.",
    name: "SVP, Market Access",
    role: "PHIL client",
    featured: true,
  },
  {
    eyebrow: "What Patients Say",
    quote:
      "I wasn’t able to afford a medication that helped me. My doctor found it through PHILRx, and I could continually purchase 3 months of this prescription at a time to receive a HUGE discount. It changed my life.",
    name: "Carla R.",
    role: "PHIL patient",
  },
  {
    eyebrow: "What Providers Say",
    quote:
      "Communication is fantastic! From start to finish, PHILRx does a great job keeping [our office] in the loop.",
    name: "Susan F.",
    role: "Healthcare provider",
  },
];

/** Grid order of the Life at PHIL tiles: a photo tile or a solid brand-colour circle. */
export const LIFE_TILES: ({ kind: "photo" } | { kind: "dot"; color: string })[] = [
  { kind: "photo" },
  { kind: "dot", color: "#5ABEA4" },
  { kind: "photo" },
  { kind: "photo" },
  { kind: "dot", color: "#09AAA5" },
  { kind: "photo" },
  { kind: "dot", color: "#00827E" },
  { kind: "photo" },
];
