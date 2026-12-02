import { useEffect, useRef, useState } from "react";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { answer, TOPICS } from "./shell";
import { TerminalWindow, useWindows } from "./TerminalWindow";

// Buttons read best in this order; TOPICS is ordered for matching.
const QUESTIONS = ["services", "work", "attendance", "about", "contact"].map((id) => TOPICS.find((topic) => topic.id === id));

const Assistant = () => {
  const { openWindow } = useWindows();
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState("");
  const logRef = useRef(null);

  useEffect(() => {
    // Bring the newest question to the top of the log; only the log scrolls, never the page.
    if (history.length) logRef.current.scrollTop = logRef.current.lastElementChild.offsetTop - 16;
  }, [history]);

  const ask = (question) => {
    const result = answer(question);
    if (!result) return;
    setHistory((prev) => [...prev, { question: question.trim(), ...result }]);
    setInput("");
  };

  return (
    <div className="flex min-h-0 flex-col bg-shade/30">
      <div
        ref={logRef}
        role="log"
        aria-label="Conversation"
        tabIndex={0}
        data-testid="shell-output"
        className="relative h-64 overflow-y-auto px-5 py-5 sm:px-6 lg:h-auto lg:flex-1 lg:basis-0"
      >
        <p className="boot-line text-lg">
          <span className="font-bold">Namaste!</span> How can we help your business? Pick a question, or type your own.
        </p>
        {history.map((entry, i) => (
          <div key={i} className="boot-line mt-5">
            <p className="font-mono text-[15px] text-crimson-light">
              <span aria-hidden="true">› </span>
              <span className="sr-only">You asked: </span>
              {entry.question}
            </p>
            {entry.reply.map((line) => (
              <p key={line} className="mt-1.5">
                {line}
              </p>
            ))}
            {entry.action && (
              <button
                type="button"
                data-testid="shell-action"
                onClick={() => openWindow(entry.action.target, entry.action.max ? "max" : undefined)}
                className="btn-primary mt-3 px-4 py-2 text-sm"
              >
                {entry.action.label}
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        ))}
      </div>

      <ul aria-label="Common questions" className="flex flex-wrap gap-2 border-t border-ash-600 px-5 pt-4 sm:px-6">
        {QUESTIONS.map((topic) => (
          <li key={topic.id}>
            <button
              type="button"
              onClick={() => ask(topic.ask)}
              data-testid={`ask-${topic.id}`}
              className="rounded-lg border border-ash-500 bg-ash-700 px-3 py-2 text-left text-[15px] transition-colors hover:border-crimson-light hover:bg-ash-600"
            >
              {topic.ask}
            </button>
          </li>
        ))}
      </ul>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="flex items-stretch gap-2 px-5 py-4 sm:px-6"
      >
        <label htmlFor="shell-input" className="sr-only">
          Type your question
        </label>
        <input
          id="shell-input"
          data-testid="shell-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question"
          autoComplete="off"
          className="field mt-0 min-w-0 flex-1 py-2.5"
        />
        <button type="submit" className="btn-ghost px-5 py-2.5">
          Ask
        </button>
      </form>
    </div>
  );
};

export const Hero = () => (
  <div data-testid="hero-section" className="shell-width pt-8 sm:pt-14">
    <TerminalWindow id="home" title="Welcome to AI Biztech Nepal" bodyClassName="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr]">
      <div className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-14">
        <h1
          data-testid="hero-headline"
          className="text-balance font-heading text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl xl:text-[3.5rem]"
        >
          Transforming Nepalese Enterprises with <span className="text-crimson-light">Applied AI</span>
        </h1>
        <p data-testid="hero-subtitle" className="mt-6 max-w-[52ch] text-lg text-dim">
          We are a Nepali service provider for businesses of every size, from SMEs to large enterprises. We build the
          software you run on, automate daily work and put AI to practical use.
        </p>
        <p data-testid="hero-proof" className="mt-5 flex items-start gap-2.5 font-medium">
          <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-crimson-light" />
          Multiple businesses already endorse our service.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" data-testid="hero-explore-projects-btn" className="btn-primary">
            See our work
          </a>
          <a href="#contact" data-testid="hero-get-in-touch-btn" className="btn-ghost">
            Get in touch
          </a>
        </div>
      </div>
      <Assistant />
    </TerminalWindow>
  </div>
);
