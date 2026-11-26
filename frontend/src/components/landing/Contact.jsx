import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { toast } from "sonner";
import { TerminalWindow } from "./TerminalWindow";

// Search-based embed: shows the neighbourhood. Swap in the office's own Google Maps embed link for an exact pin.
const MAP_SRC = "https://www.google.com/maps?q=Nayabasti,+Boudha,+Kathmandu,+Nepal&z=16&output=embed";

const WEB3FORMS_ACCESS_KEY = process.env.REACT_APP_WEB3FORMS_ACCESS_KEY;

const FIELDS = [
  { key: "name", label: "Name", type: "text", autoComplete: "name", placeholder: "Your full name" },
  { key: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@company.com" },
];

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", brief: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!WEB3FORMS_ACCESS_KEY) {
      toast.error("Contact form is not configured yet. Please email us directly.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New inquiry from ${form.name} via AI Biztech Nepal website`,
          from_name: "AI Biztech Nepal Website",
          name: form.name,
          email: form.email,
          message: form.brief,
        }),
      });
      const result = await response.json();

      if (result.success) {
        toast.success("Inquiry received. Our team will reach out to you shortly.");
        setForm({ name: "", email: "", brief: "" });
      } else {
        toast.error("Something went wrong. Please try again or email us directly.");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again or email us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div data-testid="contact-section" className="shell-width section-gap grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <TerminalWindow id="contact" title="Send us a message" bodyClassName="px-6 py-10 sm:px-10">
        <h2 className="section-title">Tell us what your business needs</h2>
        <form data-testid="contact-form" onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
          {FIELDS.map(({ key, label, ...field }) => (
            <label key={key} className="block font-medium">
              {label}
              <input
                {...field}
                required
                data-testid={`contact-${key}-input`}
                value={form[key]}
                onChange={update(key)}
                className="field"
              />
            </label>
          ))}
          <label className="block font-medium">
            Project brief
            <textarea
              required
              rows={5}
              data-testid="contact-brief-input"
              placeholder="Tell us about your project, goals, and timeline"
              value={form.brief}
              onChange={update("brief")}
              className="field resize-y"
            />
          </label>
          <button type="submit" disabled={isSubmitting} data-testid="contact-submit-btn" className="btn-primary self-start">
            {isSubmitting ? "Sending..." : "Submit inquiry"}
            <Send className="h-4 w-4" />
          </button>
        </form>
      </TerminalWindow>

      <TerminalWindow id="office" title="Visit our office" bodyClassName="flex flex-col">
        <address data-testid="contact-details" className="flex flex-col gap-4 px-6 py-6 not-italic">
          <p className="flex gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-crimson-light" />
            Nayabasti, Boudhha, Kathmandu, Nepal
          </p>
          <p className="flex gap-3">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-crimson-light" />
            <a href="mailto:hello@aibiztech.com.np" data-testid="contact-email-link" className="link">
              hello@aibiztech.com.np
            </a>
          </p>
        </address>
        <iframe
          src={MAP_SRC}
          loading="lazy"
          allowFullScreen
          title="AI Biztech Nepal office location map"
          data-testid="contact-map-iframe"
          className="map-dark block min-h-72 w-full flex-1 border-0"
        />
      </TerminalWindow>
    </div>
  );
};
