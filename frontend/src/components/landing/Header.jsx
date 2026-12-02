import { useEffect, useState } from "react";
import { Boxes, FolderOpen, House, Info, Mail, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import logoLight from "../../assets/logo-light.png";
import logoDark from "../../assets/logo-dark.png";
import { useWindows } from "./TerminalWindow";

const APPS = [
  { id: "home", label: "Home", icon: House },
  { id: "projects", label: "Our work", icon: FolderOpen },
  { id: "services", label: "Services", icon: Boxes },
  { id: "about", label: "About us", icon: Info },
  { id: "contact", label: "Contact", icon: Mail },
];

// The header's text links; Home is the name itself and Contact is the button.
const LINKS = APPS.slice(1, -1);

// Which section is crossing the upper-middle of the screen.
const useActiveSection = () => {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    APPS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
};

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Switch to light theme" : "Switch to dark theme"}
      data-testid="theme-toggle"
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-dim transition-colors hover:bg-ash-700 hover:text-ink"
    >
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
};

export const Header = () => {
  const { maxId, setWindow } = useWindows();
  const active = useActiveSection();
  return (
    <header
      data-testid="site-header"
      inert={Boolean(maxId)}
      className="sticky top-0 z-40 border-b border-shade/60 bg-ash-900 shadow-[inset_0_3px_0_#c8102e]"
    >
      <div className="shell-width flex h-[4.5rem] items-center justify-between gap-4">
        <a
          href="#home"
          onClick={() => setWindow("home")}
          data-testid="logo-link"
          className="flex items-center gap-2 whitespace-nowrap font-heading text-[1.1rem] font-extrabold leading-none tracking-tight sm:gap-3 sm:text-[1.6rem]"
        >
          {/* Two cutouts, no tile: the glowing one for the dark header, a glow-free one with a steel A for the light header. */}
          <img src={logoLight} alt="" width="56" height="56" className="h-10 w-10 sm:h-14 sm:w-14 dark:hidden" />
          <img src={logoDark} alt="" width="56" height="56" className="hidden h-10 w-10 sm:h-14 sm:w-14 dark:block" />
          <span>
            AI Biztech <span className="text-crimson-light">Nepal</span>
          </span>
        </a>
        <nav aria-label="Main" data-testid="desktop-nav" className="ml-auto hidden items-center gap-1 md:flex">
          {LINKS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setWindow(id)}
              aria-current={active === id ? "true" : undefined}
              data-testid={`header-link-${id}`}
              className="header-link"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:ml-2">
          <ThemeToggle />
          <a
            href="#contact"
            onClick={() => setWindow("contact")}
            data-testid="header-contact-cta"
            className="btn-primary whitespace-nowrap px-4 py-2 text-sm sm:px-5"
          >
            Contact us
          </a>
        </div>
      </div>
    </header>
  );
};

export const Dock = () => {
  const { states, maxId, setWindow } = useWindows();
  return (
    <nav
      aria-label="Dock"
      data-testid="dock"
      inert={Boolean(maxId)}
      className="fixed bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-end gap-1 rounded-2xl border border-ash-500 bg-ash-900 p-1.5 shadow-[0_12px_32px_var(--dock-shadow)]"
    >
      {APPS.map(({ id, label, icon: Icon }) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={() => setWindow(id)}
          data-testid={`nav-link-${id}`}
          className="dock-item"
        >
          <Icon className="h-5 w-5" />
          <span className="whitespace-nowrap">{label}</span>
          {/* running dot goes hollow when that window is closed or minimized */}
          <i
            aria-hidden="true"
            className={`h-1 w-1 rounded-full ${states[id] ? "border border-dim" : "bg-crimson-light"}`}
          />
        </a>
      ))}
    </nav>
  );
};
