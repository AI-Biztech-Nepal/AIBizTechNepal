import { ArrowUpRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TerminalWindow, useWindows } from "./TerminalWindow";

const SERVICES = [
  {
    id: "ai-integration",
    title: "AI Integration & Automation",
    desc: "Embed intelligent agents and automated workflows into your existing operations. From document processing to customer support, we deploy AI that works inside your business, not beside it.",
    tags: ["AI assistants", "Automation", "Process design"],
  },
  {
    id: "custom-software",
    title: "Custom Software & Analytics",
    desc: "Bespoke platforms, data pipelines, and analytics dashboards built around your KPIs. Turn scattered business data into decisions with software engineered for your exact needs.",
    tags: ["Reports", "Dashboards", "Connected systems"],
  },
  {
    id: "consulting",
    title: "Strategic Tech Consulting",
    desc: "Roadmaps for AI adoption, vendor selection, and digital transformation. We help leadership teams invest in the right technology at the right time, with clear goals for what it should earn back.",
    tags: ["AI planning", "Tech review", "Team training"],
  },
];

export const Services = () => {
  const { setWindow } = useWindows();
  return (
    <div data-testid="services-section" className="shell-width section-gap">
      <TerminalWindow id="services" title="Our services">
        <div className="px-6 pt-8 sm:px-10">
          <h2 className="section-title">What we build for you</h2>
        </div>
        <Tabs defaultValue={SERVICES[0].id} orientation="vertical" className="mt-8 grid border-t border-ash-600 md:grid-cols-[minmax(0,18rem)_1fr]">
          <TabsList className="flex h-auto flex-col items-stretch justify-start gap-1 rounded-none border-b border-ash-600 bg-black/25 p-3 md:border-b-0 md:border-r">
            {SERVICES.map((service) => (
              <TabsTrigger
                key={service.id}
                value={service.id}
                data-testid={`service-tab-${service.id}`}
                className="justify-start gap-3 whitespace-normal px-3 py-3 text-left text-[15px] text-dim hover:text-ink data-[state=active]:bg-ash-600 data-[state=active]:text-ink"
              >
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-crimson-light" />
                {service.title}
              </TabsTrigger>
            ))}
          </TabsList>
          {SERVICES.map((service) => (
            <TabsContent key={service.id} value={service.id} data-testid={`service-${service.id}`} className="mt-0 px-6 py-8 sm:px-10">
              <h3 className="font-heading text-2xl font-bold">{service.title}</h3>
              <p className="mt-3 max-w-[65ch] text-lg text-dim">{service.desc}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <li key={tag} className="chip">
                    {tag}
                  </li>
                ))}
              </ul>
              <a href="#contact" onClick={() => setWindow("contact")} className="link mt-7">
                Discuss this service
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </TabsContent>
          ))}
        </Tabs>
      </TerminalWindow>
    </div>
  );
};
