import { BadgeCheck, Layers, ShieldCheck, Zap } from "lucide-react";
import { TerminalWindow } from "./TerminalWindow";

const HIGHLIGHTS = [
  { icon: ShieldCheck, title: "Secure & Compliant", desc: "Enterprise data handled under strict security and compliance standards.", testId: "highlight-secure" },
  { icon: Zap, title: "High Efficiency", desc: "Automation pipelines that cut operational cost and manual effort.", testId: "highlight-efficiency" },
  { icon: Layers, title: "Scalable Architecture", desc: "Systems engineered to grow from pilot to nationwide deployment.", testId: "highlight-scalable" },
];

export const About = () => (
  <div data-testid="about-section" className="shell-width section-gap">
    <TerminalWindow id="about" title="About us" bodyClassName="grid gap-10 px-6 py-10 sm:px-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
      <div>
        <h2 className="section-title">A Nepali technology partner for businesses of every size</h2>
        <p className="mt-6 max-w-[65ch] text-lg">
          AI Biztech Nepal is a Nepali service provider based in Nayabasti, Boudhha, Kathmandu. We work with small and medium
          enterprises (SMEs) and larger business enterprises alike.
        </p>
        <p className="mt-4 max-w-[65ch] text-lg text-dim">
          We build the tools a business runs on every day: websites and online stores, systems for sales, stock and
          billing, customer follow-up, attendance, and AI that takes over repetitive work.
        </p>
        <p className="mt-4 max-w-[65ch] text-lg text-dim">
          Our team designs, builds, and deploys systems that respect local language, local infrastructure, and local
          workflows, so technology adoption translates directly into measurable business growth.
        </p>
        <p data-testid="about-attendance" className="mt-6 flex max-w-[60ch] items-start gap-3 rounded-lg bg-crimson px-5 py-4 text-lg font-medium text-white">
          <BadgeCheck className="mt-1 h-5 w-5 shrink-0" />
          Multiple businesses already endorse our service.
        </p>
      </div>
      <ul className="divide-y divide-ash-600 self-center">
        {HIGHLIGHTS.map(({ icon: Icon, title, desc, testId }) => (
          <li key={testId} data-testid={testId} className="flex gap-4 py-5">
            <Icon className="mt-0.5 h-6 w-6 shrink-0 text-crimson-light" />
            <div>
              <h3 className="font-heading text-lg font-bold">{title}</h3>
              <p className="mt-1 text-dim">{desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </TerminalWindow>
  </div>
);
