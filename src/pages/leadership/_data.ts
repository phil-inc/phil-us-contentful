import { TRUSTPILOT_SCORE } from "constants/trustpilot";

export type Leader = {
  id: string;
  name: string;
  title: string;
  bio: string;
  linkedIn: string;
};

export type LeadershipStat = {
  value: number;
  suffix: string;
  label: string;
};

export const LEADERSHIP_STATS: LeadershipStat[] = [
  { value: 2, suffix: "x+", label: "Patient Starts vs. Traditional Access\u00a0Channels" },
  { value: 3, suffix: "x", label: "Refill Adherence vs. Traditional Access\u00a0Channels" },
  { value: 3, suffix: "x+", label: "Gross-to-Net Performance vs. Traditional Access\u00a0Channels" },
  { value: TRUSTPILOT_SCORE, suffix: "/5.0", label: "Patient Satisfaction Score" },
];

export const LEADERS: Leader[] = [
  {
    id: "deepak",
    name: "Deepak Thomas",
    title: "Founder & Chief\nExecutive Officer",
    bio: "Deepak Thomas is the Founder and Chief Executive Officer of PHIL, the digital hub and direct-to-patient platform that helps pharma brands improve access, affordability, and adherence. He brings 25+ years of technology experience, including product and general management roles at eBay and Shutterfly that shaped the current generation of online consumer experiences. Drawing on his own experience as a patient, Deepak is passionate about removing the friction between patients and the therapies they are prescribed.",
    linkedIn: "https://www.linkedin.com/in/deepakthomas/",
  },
  {
    id: "puran",
    name: "Puran Singh",
    title: "Co-Founder, Vice President\nEngineering",
    bio: "Puran Singh is a Co-Founder of PHIL and leads the engineering team and artificial intelligence team powering the platform. He brings 20+ years of software engineering experience, including building consumer-scale products at Shutterfly, Intuit, and Yahoo!. He is passionate about building reliable systems that automate complex prescription workflows and give pharma partners real-time visibility to improve the patient experience.",
    linkedIn: "https://www.linkedin.com/in/narup/",
  },
  {
    id: "chander",
    name: "Chander Viswanathan",
    title: "Chief Technology &\nOperations Officer",
    bio: "Chander Viswanathan leads technology, product, and operations at PHIL, shaping the platform that powers medication access for pharma brands and patients. He brings 20+ years of experience building large-scale systems, most recently leading strategic operations at Amazon Pharmacy. His expertise is bringing e-commerce experiences to life in a compliant healthcare environment that keeps the patient experience at the center.",
    linkedIn: "https://www.linkedin.com/in/chander-viswanathan/",
  },
  {
    id: "sean",
    name: "Sean Burkardt",
    title: "Chief Financial Officer",
    bio: "Sean Burkardt is the Chief Financial Officer of PHIL, overseeing Finance, Accounting, and Strategy & Operations, with a focus on driving growth, operational performance, and long-term value creation. He brings 20+ years of experience in financial leadership roles across healthcare technology and enterprise SaaS businesses, including Kyruus Health, Actifio Inc., and in Healthcare Investment Banking at J.P. Morgan. His expertise focuses on building and scaling high-growth technology businesses, applying the financial and operational discipline needed to support long-term partnerships and sustainable growth.",
    linkedIn: "https://www.linkedin.com/in/seanburkardt/",
  },
  {
    id: "sahil",
    name: "Sahil Naik",
    title: "Chief Growth Officer",
    bio: "Sahil Naik leads commercial growth at PHIL, partnering closely with pharma brands to help maximize their commercial success and helping PHIL build the next-gen capabilities that keep us on the leading edge of patient access innovation. He brings 10+ years of strategy experience across healthcare and consumer sectors, including as a management consultant at Boston Consulting Group. He is passionate about helping life sciences companies break through access barriers and improve commercial impact through technology and data.",
    linkedIn: "https://www.linkedin.com/in/sahil-naik3/",
  },
  {
    id: "allison",
    name: "Allison Bridges",
    title: "Senior Vice President,\nClient Success",
    bio: "Allison Bridges leads client success at PHIL, leading a consultative team that helps our pharma clients drive strategic and operational program improvements to enhance patient experiences and brand performance. She brings 28+ years of experience, including more than six years at pharmaceutical company, Kaléo, where she rose from Director of Access and Trade to Vice President and General Manager. She is passionate about making sure every patient has an affordable path to therapy, and working directly with clients to bring this mission to life.",
    linkedIn: "https://www.linkedin.com/in/allison-bridges/",
  },
  {
    id: "josh",
    name: "Josh Zeidman",
    title: "Senior Vice President,\nBusiness Development",
    bio: "Josh Zeidman is the Senior Vice President of Business Development at PHIL, working closely with pharma leaders and partners to build custom access programs through PHIL tailored to each of their brands. He brings 12+ years of experience in pharma, leading teams in the health tech space and also consulting for global pharma clients at Boston Consulting Group. His expertise is in helping pharma clients design the custom access models that best fits their brand goals and building partnerships grounded in measurable outcomes.",
    linkedIn: "https://www.linkedin.com/in/josh-zeidman/",
  },
  {
    id: "maria",
    name: "Maria Klagos",
    title: "Senior Vice President,\nPeople Operations",
    bio: "Maria Klagos leads the people organization at PHIL, overseeing talent, culture, and operations to support company growth and employee engagement. She brings 18+ years of experience, including as Vice President of People at M1 Finance and recruiting and HR leadership roles at Tempus AI and Google. She is passionate about creating a high-trust work environment where every employee can make a meaningful impact.",
    linkedIn: "https://www.linkedin.com/in/mariaselvaggio/",
  },
  {
    id: "robert",
    name: "Robert Schumaker",
    title: "Senior Vice President,\nPharmacy Network &\nWholesale Operations",
    bio: "Robert Schumaker leads operations at PHIL, including its pharmacy network, wholesale facility, and hub operations, ensuring prescription fulfillment is seamless and reliable for manufacturers and patients nationwide. He brings 20+ years of operations experience, including seven years at PHIL and earlier leadership roles at Managed by Q, Macy's, and Target. His expertise is in building a strong operational foundation that ensures the most efficient path to fulfillment on every order.",
    linkedIn: "https://www.linkedin.com/in/robert-schumaker-77714556/",
  },
  {
    id: "peter",
    name: "Peter Darch",
    title: "Senior Vice President,\nBusiness Operations",
    bio: "Peter Darch is the Senior Vice President of Business Operations at PHIL, aligning the company's strategic and operational priorities to drive value for patients, clients, and partners. He brings 15+ years of operations and consulting experience, including leading operations and supply chain at Perch and three years as a consultant and manager at Bain & Company. His expertise is in data-driven strategy, turning business goals into program optimizations that strengthen outcomes.",
    linkedIn: "https://www.linkedin.com/in/peter-darch/",
  },
  {
    id: "lirys",
    name: "Lirys Crawford",
    title: "Vice President, HCP Engagement",
    bio: "Lirys Crawford leads HCP engagement strategy at PHIL, helping prescribers and their teams get patients started on therapy faster. She brings 20+ years of life sciences commercialization and launch experience, including nearly eight years at Kaléo. She draws on both brand-side and access perspective to turn prescriber insights into better access and adoption for brand partners.",
    linkedIn: "https://www.linkedin.com/in/liryscrawford/",
  },
  {
    id: "dhananjay",
    name: "Dhananjay Ramaswamy",
    title: "Vice President, Product Management",
    bio: "Dhananjay Ramaswamy leads product management at PHIL, shaping the roadmap for the platform that pharma brands, providers, and patients rely on. He brings 30+ years of operations and product experience, including nearly a decade at Amazon leading regional operations across large-scale fulfillment networks and later serving as Director of Product Management. His expertise is at the intersection of product and operations, turning complex, multi-party prescription workflows into simple patient experiences.",
    linkedIn: "https://www.linkedin.com/in/dramaswamy/",
  },
  {
    id: "peggy",
    name: "Peggy Wang",
    title: "Vice President, Finance",
    bio: "Peggy Wang is the Vice President of Finance at PHIL, working alongside the Chief Financial Officer and executive team on planning, forecasting, and financial performance. She brings 12+ years of finance experience, including heading finance at Vitally.io, serving as Director of Finance at ActionIQ, and holding finance and strategy roles at The Estée Lauder Companies. Her expertise is in financial planning and analysis, helping leadership teams make informed decisions in high-growth environments.",
    linkedIn: "https://www.linkedin.com/in/peggy-wang/",
  },
  {
    id: "ryan",
    name: "Ryan Sutton",
    title: "Vice President, Operational Excellence",
    bio: "Ryan Sutton leads operational excellence at PHIL, strengthening the processes and systems that help the company deliver a consistent experience for patients, partners, and clients. He brings 22+ years of experience, including leading operations and growth at consumer and e-commerce companies such as Juiced Bikes, Perch, and Wayfair. He is passionate about building scalable processes that enable sustainable growth.",
    linkedIn: "https://www.linkedin.com/in/ryandsutton/",
  },
  {
    id: "justin",
    name: "Justin Mills",
    title: "Vice President, Controller",
    bio: "Justin Mills is Vice President and Controller at PHIL, overseeing financial accounting and reporting, accounting operations and strategy. He brings 20+ years of accounting leadership at high-growth healthcare and technology companies, including Instacart, Incredible Health, and Zephyr Health. His expertise is in building an accounting foundation that supports business continuity.",
    linkedIn: "https://www.linkedin.com/in/justin-mills-5b703310/",
  },
];
