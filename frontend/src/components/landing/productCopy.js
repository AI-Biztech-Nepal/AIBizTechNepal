// The longer pitch shown when a project window is opened. Every feature listed here exists in that
// project's repo (or is visible on its public site); check there before adding a claim.
//
// `screens` are captions in order: the first is the card's cover picture, the rest are
// assets/projects/gallery/<slug>-1.jpg, -2.jpg ... With `ownCover: false` the cover is skipped
// and every caption is a gallery file.
export const DETAILS = {
  "attendance-nepal": {
    headline: "From the first check-in to the salary sheet",
    pitch:
      "Attendance Nepal runs your whole workforce day. See who is in, who is late and who is on leave, pay everyone correctly at month end, and follow how each person is performing. Use it with mobile phones only, or with an attendance device.",
    ownCover: false,
    screens: ["Today's attendance and approvals waiting for you", "Weekly attendance and live check-ins"],
    features: [
      {
        title: "Daily attendance",
        points: [
          "Check in by phone with GPS, QR code or selfie, or on an attendance device",
          "Live view of on time, late, absent, on leave and week-off",
          "Approve missed punches and out-of-office check-ins",
          "Calendar view and attendance reports",
        ],
      },
      {
        title: "Branches, departments and shifts",
        points: ["Manage multiple branches and departments", "Set up shifts and assign staff to them", "Holidays and weekly offs", "Leave requests and approvals"],
      },
      {
        title: "Payroll and salary sheets",
        points: [
          "Salary structure and monthly salary sheets",
          "Overtime, PF, SSF and TDS rates",
          "Print or export your reports",
          "Staff can see their own pay",
        ],
      },
      {
        title: "KPIs and performance",
        points: ["KPIs for every employee", "Reviews and feedback", "Assign tasks and track the time spent"],
      },
      {
        title: "Employee records",
        points: [
          "Documents, work history and conduct",
          "Appraisals, awards, education and training",
          "Alerts before a contract ends",
        ],
      },
      {
        title: "For staff",
        points: ["Mobile app for employees and admins", "Own calendar, tasks, KPIs and profile"],
      },
    ],
  },
  "hamro-gng-auto": {
    headline: "A bike showroom that stays open online",
    pitch:
      "Buyers browse real stock with prices, then message or call in one tap. Sellers and service customers send their details without visiting first.",
    screens: ["Most popular bikes with price and details", "Home page and shop by brand", "Budget deals", "Online service booking"],
    features: [
      { title: "For buyers", points: ["Live inventory with price, year and engine size", "Shop by brand or budget", "WhatsApp and call buttons on every bike"] },
      { title: "Sell, exchange and service", points: ["Sell or exchange your bike with photo upload", "Book a service slot online"] },
      { title: "For the business", points: ["Stock comes straight from the dealership system", "Website enquiries arrive as leads for the team"] },
    ],
  },
  "auto-stock-manager": {
    headline: "Run the whole dealership from one screen",
    pitch:
      "Know what you bought, what it cost to repair, what it sold for and who still owes you. Built for used bike and scooter dealers in Nepal, on the web and Android.",
    screens: [
      "Today's sales, profit and stock",
      "Vehicle inventory with cost and stock age",
      "Sales records with profit and dues",
      "Workshop job cards",
      "Spare parts and low stock",
      "Customer ledger",
      "Warranty follow-up",
      "Ownership transfer (sanakhat)",
      "Leads from your website",
      "Business reports and stock age",
      "Staff and their roles",
      "Balance sheet",
      "Day Book",
      "Statement of all entries",
      "Money to pay and receive",
      "Sales report",
      "Cash and bank accounts",
    ],
    features: [
      { title: "Stock", points: ["Buy from vendors or individuals", "Stock ageing alerts for slow and dead stock", "Vehicle photos and spare parts"] },
      { title: "Sales", points: ["Sale bills, bookings and returns", "Ownership transfer tracking", "Dues you need to collect"] },
      { title: "Workshop", points: ["Job cards for every repair", "Mechanics and parts used", "Warranty follow-up"] },
      { title: "Customers", points: ["CRM with follow-ups and contact history", "Leads from your website"] },
      { title: "Money", points: ["Ledger for customers, vendors and staff", "Finance dashboard and reports"] },
      { title: "Team", points: ["Roles control who sees what", "Nepali (BS) dates throughout", "AI assistant for business advice"] },
    ],
  },
  "all-in-one-abroad": {
    headline: "Everything a student needs before flying out",
    pitch: "An online store for luggage, kitchen essentials and home appliances, where customers browse, save and order from their phone.",
    screens: ["Store home page", "Product catalogue with filters", "Best sellers", "Featured offer"],
    features: [
      { title: "Shopping", points: ["Categories, search and price filters", "Cart and wishlist", "Customer accounts and order history"] },
      { title: "Checkout", points: ["eSewa, Khalti, FonePay and cash on delivery", "Delivery within the Kathmandu valley"] },
      { title: "Promotion", points: ["Offer banners and best sellers", "In-store exclusive offers"] },
    ],
  },
  "ace-money-exchange": {
    headline: "Rates and trust, before the customer walks in",
    pitch: "A website for a licensed money exchange in Thamel. Travellers check the rate, see the services and find the counter.",
    screens: ["Live currency converter", "About the business", "Services offered", "Customers and location"],
    features: [
      { title: "Rates", points: ["Live currency converter", "Rate ticker for major currencies"] },
      { title: "Services", points: ["Foreign currency exchange", "Visa and MasterCard swipe", "Travel money"] },
      { title: "Trust", points: ["Licence and membership shown up front", "Customer photos, map and contact details"] },
    ],
  },
  "gokarna-hillside": {
    headline: "Show the stay, then take the booking",
    pitch: "A resort website that sells rooms, couple packages and dining with real photos, and lets the owners update it themselves.",
    screens: ["Home page", "Couple packages with prices", "Food specials", "Photo gallery"],
    features: [
      { title: "For guests", points: ["Rooms and couple packages", "Dining menu and specials", "Booking and stay estimate", "Photo gallery"] },
      { title: "For the owners", points: ["Admin panel for rooms and prices", "Edit the menu, gallery and contact details"] },
    ],
  },
  "ev-service-manager": {
    headline: "No service visit slips through",
    pitch:
      "Register a customer and their electric scooter, and the service schedule builds itself. Your team is reminded who is due, who to call and which warranty is running out.",
    screens: [
      "Dashboard: what needs attention",
      "Vehicle stock and sales",
      "Customer records",
      "Service visits and job cards",
      "Warranty tracking and claims",
      "Follow-up calls",
      "Due payments",
      "Service and customer reports",
      "Staff and service centres",
      "Service schedule setup",
    ],
    features: [
      { title: "Service", points: ["Automatic service schedule", "Due reminders for staff", "Job cards with parts and pricing"] },
      { title: "Follow-up", points: ["Call tasks with outcomes", "Customer feedback after service", "Complaints that escalate if unresolved"] },
      { title: "Warranty", points: ["Warranty tracking and claims", "Follow-up calls before expiry"] },
      { title: "Customers and vehicles", points: ["Full history per customer", "Import from spreadsheets", "Fleet and bulk sales"] },
      { title: "Money and reports", points: ["Due payments", "Dealer performance and customer retention reports"] },
      { title: "Team", points: ["Staff roles", "Multiple service centres", "View loaded records offline"] },
    ],
  },
  "finance-nepal": {
    headline: "Your books, always up to date",
    pitch:
      "Enter a bill once and the ledger, stock and reports update with it. See what you sold, what you owe and what is owed to you, on the web or your phone.",
    screens: [
      "Company dashboard",
      "Balance sheet",
      "Day Book",
      "Customer and vendor ledger",
      "Statement of all entries",
      "Stock and inventory",
      "Bank accounts",
      "Profit and loss",
      "Sales report",
      "Purchase report",
      "Expense report",
      "Money to receive",
      "Money to pay",
    ],
    features: [
      { title: "Daily books", points: ["Day Book", "Customer and vendor ledgers", "Statements"] },
      { title: "Billing", points: ["Sale and purchase bills", "Received, paid and expense entries", "Journal and contra vouchers"] },
      { title: "Stock and banking", points: ["Stock moves with every bill", "Bank accounts and balances", "Import bank statements"] },
      { title: "Reports", points: ["Sales, purchase and expense reports", "Receivable and payable", "Balance sheet and profit and loss", "Print or export to Excel"] },
    ],
  },
  "aibiztech-portal": {
    headline: "Your whole business behind one sign-in",
    pitch:
      "The AIBIZTECH Portal brings staff attendance, money in and out, and stock into one place. It is in progress, and you can try it free for 7 days.",
    screens: ["Sign in to your workspace", "Start a 7-day free trial"],
    features: [
      { title: "One account", points: ["Attendance, finance and stock with one sign-in", "Invite your team"] },
      { title: "At a glance", points: ["A business dashboard from your finance records"] },
      { title: "Getting started", points: ["7-day free trial", "No payment needed to start"] },
    ],
  },
  "hanuman-ai": {
    headline: "An AI agent for your business calls",
    pitch:
      "Hanuman AI is our phone agent for Nepali businesses, now in progress. It is designed to talk with callers in Nepali or English and keep a record of every lead.",
    screens: ["Sign-in for business customers"],
    features: [
      { title: "On the call", points: ["Nepali or English conversations", "Collects the details you ask for", "Says it is an AI when asked"] },
      { title: "For your business", points: ["See your leads", "Edit what the agent knows and asks", "Try your agent in a test chat"] },
    ],
  },
};

const files = require.context("../../assets/projects/gallery", false, /\.jpg$/);

export const screensFor = (project) => {
  const { screens, ownCover = true } = DETAILS[project.slug];
  return screens.map((caption, i) => {
    const n = ownCover ? i : i + 1;
    return { caption, src: n === 0 ? project.image : files(`./${project.slug}-${n}.jpg`) };
  });
};
