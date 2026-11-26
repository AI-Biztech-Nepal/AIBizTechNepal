// The home window's plain-language assistant: fixed answers, matched by keyword. No AI service behind it.
export const TOPICS = [
  // Order matters: the first match wins ("attendance service" is about attendance, "website cost" about contact).
  {
    id: "attendance",
    ask: "Tell me about attendance",
    match: /\b(attend[ae]nce|payroll|salary|biometric|fingerprint)/,
    reply: [
      "We handle attendance and payroll for your team.",
      "Use it with mobile phones only, or with an attendance device. We offer both.",
    ],
    action: { label: "See Attendance Nepal", target: "project-attendance-nepal", max: true },
  },
  {
    id: "contact",
    ask: "I want to talk to you",
    match: /\b(contact|talk|call|e-?mail|message|reach|price|pricing|cost|quote|charge|how much|demo)/,
    reply: ["Tell us what you need and we will get back to you.", "You can also email hello@aibiztech.com.np."],
    action: { label: "Send us a message", target: "contact" },
  },
  {
    id: "work",
    ask: "Show me your work",
    match: /\b(work|project|portfolio|example|client|built)/,
    reply: ["Here are websites and business systems we have built."],
    action: { label: "See our work", target: "projects" },
  },
  {
    id: "about",
    ask: "Who are you?",
    match: /\b(who|about|where|location|office|company|address)/,
    reply: [
      "We are a Nepali service provider in Nayabasti, Boudhha, Kathmandu.",
      "We work with small and medium enterprises (SMEs) and larger business enterprises.",
    ],
    action: { label: "Read about us", target: "about" },
  },
  {
    id: "services",
    ask: "What can you do for my business?",
    match: /\b(service|website|web ?site|app|software|store|shop|ai\b|automat|bill|account|stock|help|do\b|offer)/,
    reply: [
      "We build websites, online stores, and systems for sales, stock, billing and attendance.",
      "We also use AI to take over repetitive work.",
    ],
    action: { label: "See our services", target: "services" },
  },
];

const GREETING = { reply: ["Namaste! Pick a question below, or type your own."] };

const FALLBACK = {
  reply: ["Sorry, I did not understand that.", "Pick a question below, or send us a message."],
  action: { label: "Send us a message", target: "contact" },
};

// Pure: question in, { reply, action? } back. Returns null for an empty question.
export const answer = (question) => {
  const text = question.trim().toLowerCase();
  if (!text) return null;
  if (/^(hi|hello|hey|namaste)\b[\s!.]*$/.test(text)) return GREETING;
  return TOPICS.find((topic) => topic.match.test(text)) ?? FALLBACK;
};
