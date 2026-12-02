import { useState } from "react";
import { Check } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { PLANS, planFeatures, priceText, LOGIN_URL } from "./planData";
import { useWindows } from "./TerminalWindow";

const CYCLES = [
  ["monthly", "Monthly"],
  ["yearly", "Yearly"],
];

// Subscription plans for the portal, popped up once per page load.
export const PromoBanner = () => {
  const { openWindow } = useWindows();
  const [open, setOpen] = useState(true);
  const [cycle, setCycle] = useState("monthly");

  const action = (plan) => {
    const className = cn(plan.recommended ? "btn-primary" : "btn-ghost", "w-full px-3 py-2.5 text-sm");
    if (plan.key === "enterprise") {
      return (
        <button
          type="button"
          data-testid="promo-enterprise"
          onClick={() => {
            setOpen(false);
            openWindow("contact");
          }}
          className={className}
        >
          Contact Sales
        </button>
      );
    }
    const label = plan.key === "trial" ? "Start Free Trial" : plan.recommended ? `Upgrade to ${plan.name}` : `Choose ${plan.name}`;
    // Paid plans are arranged inside the portal, so sign-in continues to its plans page.
    const href = plan.key === "trial" ? LOGIN_URL : `${LOGIN_URL}?next=%2Fplans`;
    return (
      <a href={href} target="_blank" rel="noreferrer" data-testid={`promo-${plan.key}`} className={className}>
        {label}
      </a>
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* No focus hand-back on close: "Contact Sales" sends the visitor to the contact form. */}
      <DialogContent
        data-testid="promo-banner"
        className="max-h-[92vh] w-[calc(100%-1.5rem)] max-w-6xl overflow-y-auto rounded-xl border-ash-500 bg-ash-800 p-5 shadow-[inset_0_3px_0_#c8102e] sm:rounded-xl sm:p-8"
        onCloseAutoFocus={(e) => e.preventDefault()}
      >
        <div className="text-center">
          <p className="px-8 text-sm font-bold text-crimson-light">AIBIZTECH Portal · Subscription plans</p>
          <DialogTitle className="mt-2 text-balance font-heading text-2xl font-extrabold leading-tight sm:text-3xl">
            Try our business software free for 7 days
          </DialogTitle>
          <DialogDescription className="mx-auto mt-2 max-w-[62ch] text-base text-dim">
            The AIBIZTECH Portal runs your attendance, finance and stock with one sign-in. It is still in progress. All
            prices are in NPR.
          </DialogDescription>
        </div>

        <div role="group" aria-label="Billing period" className="flex gap-1 justify-self-center rounded-full border border-ash-500 bg-shade/25 p-1">
          {CYCLES.map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={cycle === key}
              onClick={() => setCycle(key)}
              className="rounded-full px-5 py-1.5 text-sm font-medium text-dim hover:text-ink aria-pressed:bg-ash-600 aria-pressed:text-ink"
            >
              {label}
            </button>
          ))}
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan, i) => {
            const { amount, per } = priceText(plan, cycle);
            const { lead, items } = planFeatures(i);
            return (
              <li
                key={plan.key}
                className={cn(
                  "flex flex-col gap-4 rounded-xl border bg-shade/25 p-5",
                  plan.recommended ? "border-crimson-light" : "border-ash-600",
                )}
              >
                {/* two rows of height either way, so prices and buttons line up across the cards */}
                <div>
                  <p className="h-5 text-xs font-bold text-crimson-light">{plan.recommended && "Recommended"}</p>
                  <h3 className="font-heading text-2xl font-bold">{plan.name}</h3>
                  <p className="mt-1 text-sm text-dim sm:min-h-[3.75rem]">{plan.about}</p>
                </div>
                <p>
                  <strong className="block font-heading text-2xl">{amount}</strong>
                  <span className="text-sm text-dim">{per}</span>
                </p>
                {action(plan)}
                <div className="border-t border-ash-600 pt-4 text-sm">
                  <p className="font-bold">{lead}</p>
                  <ul className="mt-2.5 flex flex-col gap-2">
                    {items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-crimson-light" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="text-center text-sm text-dim">
          No payment is needed to start a free trial. Online payment is not available yet; subscriptions are arranged with
          AIBIZTECH. When a trial ends, access stops until you subscribe. Your records are not deleted.
        </p>
      </DialogContent>
    </Dialog>
  );
};
