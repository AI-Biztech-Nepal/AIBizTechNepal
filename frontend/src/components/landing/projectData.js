import attendance from "../../assets/projects/attendance-nepal.jpg";
import hamro from "../../assets/projects/hamro-gng-auto.jpg";
import stock from "../../assets/projects/auto-stock-manager.jpg";
import abroad from "../../assets/projects/all-in-one-abroad.jpg";
import ace from "../../assets/projects/ace-money-exchange.jpg";
import gokarna from "../../assets/projects/gokarna-hillside.jpg";
import ev from "../../assets/projects/ev-service-manager.jpg";
import finance from "../../assets/projects/finance-nepal.jpg";
import portal from "../../assets/projects/aibiztech-portal.jpg";
import hanuman from "../../assets/projects/hanuman-ai.jpg";

// Only repos the team picked from github.com/AI-Biztech-Nepal. `url` is for public websites only;
// web apps get none, so their card asks visitors to request a demo.
// Screenshots are static files: re-capture them when a site changes.
// `note` is shown on the picture: say so whenever figures are invented or names replaced.
// `frame` = colour behind a web app's screen, so the white dashboards can be told apart.
export const PROJECTS = [
  {
    slug: "attendance-nepal",
    title: "Attendance Nepal",
    desc: "Attendance and payroll for your team. Use it with mobile phones only, or with an attendance device.",
    tags: ["Mobile only", "Attendance device"],
    image: attendance,
    frame: "#0f766e",
    note: "Staff names changed",
  },
  {
    slug: "hamro-gng-auto",
    title: "Hamro G&G Auto Enterprises",
    desc: "A second-hand bike and scooter resale platform in Kathmandu with live inventory, service booking, and sell or exchange with photo upload.",
    tags: ["Bike marketplace", "Online booking"],
    image: hamro,
    url: "https://www.hamroauto.com.np",
  },
  {
    slug: "auto-stock-manager",
    title: "Auto Stock Manager",
    desc: "The operating system for a used two-wheeler dealership: stock, repairs, sales, transfer paperwork, dues and warranty service.",
    tags: ["Dealership system", "Web and Android"],
    image: stock,
    frame: "#2563eb",
    note: "Sample data",
  },
  {
    slug: "all-in-one-abroad",
    title: "All In One Abroad",
    desc: "An online store for luggage, kitchen essentials and home appliances, for students and professionals flying out.",
    tags: ["Online store"],
    image: abroad,
    url: "https://allinoneabroad.com",
  },
  {
    slug: "ace-money-exchange",
    title: "Ace Money Exchange",
    desc: "The website of an NRB-licensed currency exchange in Thamel, with a live rate converter.",
    tags: ["Currency exchange", "Live rates"],
    image: ace,
    url: "https://acemoneyexchange.com.np",
  },
  {
    slug: "gokarna-hillside",
    title: "Gokarna Hillside Resort",
    desc: "A resort website with rooms, dining menu and booking, plus an admin panel for pricing and photos.",
    tags: ["Resort website", "Online booking"],
    image: gokarna,
    url: "https://slateblue-monkey-364615.hostingersite.com/",
  },
  {
    slug: "ev-service-manager",
    title: "EV Service Manager",
    desc: "Service, warranty and customer follow-up for electric scooter service centres: schedules, reminders, calls and complaints.",
    tags: ["Service reminders", "Customer records"],
    image: ev,
    frame: "#ffc700",
    note: "Sample data",
  },
  {
    slug: "finance-nepal",
    title: "Finance Nepal",
    desc: "Inventory, billing and finance for a department store: sale and purchase bills, day book and ledgers.",
    tags: ["Billing", "Accounts"],
    image: finance,
    frame: "#b91c1c",
    note: "Sample data",
  },
  {
    slug: "aibiztech-portal",
    title: "AIBIZTECH Portal",
    desc: "One sign-in for your business: attendance, finance and stock together in a single portal.",
    tags: ["Business portal", "One sign-in"],
    image: portal,
    frame: "#1d5fcc",
    inProgress: true,
    note: "In progress",
  },
  {
    slug: "hanuman-ai",
    title: "Hanuman AI",
    desc: "An AI phone agent for Nepali businesses, built to talk with callers in Nepali or English and save their details as leads.",
    tags: ["AI call agent", "Nepali and English"],
    image: hanuman,
    frame: "#be185d",
    inProgress: true,
    note: "In progress",
  },
];
