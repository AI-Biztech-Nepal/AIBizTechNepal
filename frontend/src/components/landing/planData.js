// Copied from the portal: Aibiztech_App, apps/aibiztech/lib/plans.ts.
// shortcut: prices and features are duplicated here; update both until the portal serves them from one place.
// A price of null means "not announced yet". Never put a made-up figure here.
export const TRIAL_DAYS = 7;
export const LOGIN_URL = "https://aibiztech.vercel.app/login";

export const PLANS = [
  { key: "trial", name: "Free Trial", about: `${TRIAL_DAYS} days to explore every module. No payment to start.`, price: { monthly: 0, yearly: 0 } },
  { key: "basic", name: "Basic", about: "For small businesses starting their digital journey.", price: { monthly: null, yearly: null } },
  { key: "professional", name: "Professional", about: "For growing businesses that need the complete tools.", price: { monthly: null, yearly: null }, recommended: true },
  { key: "enterprise", name: "Enterprise", about: "For several branches and advanced requirements.", price: "custom" },
];

// One value per plan, in the order above. true / false = included or not; null = not decided yet.
const COMPARISON = [
  // Modules and people
  ["Attendance", true, true, "Advanced", "Advanced"],
  ["Finance", true, "Basic", "Complete", "Complete"],
  ["Stock management", true, "Basic", "Advanced", "Advanced"],
  ["Team members", null, "Limited", "Higher limit", "Custom"],
  // Reports and data
  ["Reports", null, "Standard", "Detailed", "Custom"],
  ["Data export", null, false, true, true],
  ["Advanced analytics", false, false, false, true],
  // Control and support
  ["Multiple branches", false, false, false, true],
  ["Advanced user permissions", false, false, false, true],
  ["Custom integrations", false, false, false, true],
  ["Support", null, "Standard", "Priority", "Dedicated"],
];

// Trial and Basic list all they include; the plans above list only what they add to the one before.
export const planFeatures = (i) => {
  const adds = i > 1;
  const items = COMPARISON.flatMap(([label, ...values]) => {
    const value = values[i];
    if (!value || (adds && value === values[i - 1])) return [];
    return [value === true ? label : `${label}: ${value}`];
  });
  return { lead: adds ? `Everything in ${PLANS[i - 1].name}, plus:` : "Includes:", items };
};

export const priceText = (plan, cycle) => {
  const npr = (n) => `NPR ${Math.round(n).toLocaleString("en-IN")}`;
  if (plan.key === "trial") return { amount: npr(0), per: `for ${TRIAL_DAYS} days` };
  if (plan.price === "custom") return { amount: "Custom", per: "quoted for your business" };
  const n = plan.price[cycle];
  if (n === null) return { amount: "To be announced", per: `billed ${cycle}` };
  return { amount: npr(n), per: cycle === "monthly" ? "per month" : "per year" };
};
