import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Maximize2, Minimize2, Minus, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePinch } from "./pinch";

const WindowContext = createContext(null);
export const useWindows = () => useContext(WindowContext);

export const WindowProvider = ({ children }) => {
  const [states, setStates] = useState({}); // id -> "closed" | "min" | "max"; absent = normal
  const maxId = Object.keys(states).find((id) => states[id] === "max");
  usePinch();

  // Setting any window also drops whichever one was maximized, so only one can be.
  const setWindow = useCallback((id, state) => {
    setStates((prev) => {
      const next = Object.fromEntries(Object.entries(prev).filter(([key, value]) => key !== id && value !== "max"));
      if (state) next[id] = state;
      return next;
    });
  }, []);

  const openWindow = useCallback(
    (id, state) => {
      setWindow(id, state);
      if (!state) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    },
    [setWindow],
  );

  useEffect(() => {
    if (!maxId) return undefined;
    const onKey = (e) => e.key === "Escape" && setWindow(maxId);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [maxId, setWindow]);

  return <WindowContext.Provider value={{ states, maxId, setWindow, openWindow }}>{children}</WindowContext.Provider>;
};

const tiltReset = (e) => {
  e.currentTarget.style.removeProperty("--tx");
  e.currentTarget.style.removeProperty("--ty");
};

const tiltMove = (e) => {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  // Measured on the parent, which never tilts, so the zones don't move with the window.
  const box = el.parentElement.getBoundingClientRect();
  // Stay flat near the title bar, or the buttons slide out from under the cursor.
  if (e.clientY - box.top < 64) return tiltReset(e);
  el.style.setProperty("--tx", ((e.clientX - box.left) / box.width - 0.5).toFixed(3));
  el.style.setProperty("--ty", ((e.clientY - box.top) / box.height - 0.5).toFixed(3));
};

const Light = ({ color, label, onClick, children, testId }) => (
  <button type="button" onClick={onClick} aria-label={label} title={label} data-testid={testId} className="light">
    <span style={{ backgroundColor: color }}>{children}</span>
  </button>
);

export const TerminalWindow = ({ id, title, tilt = false, className, bodyClassName, children }) => {
  const { states, maxId, setWindow } = useWindows();
  const state = states[id];
  const isMax = state === "max";
  const slotRef = useRef(null);
  const winRef = useRef(null);
  const restingHeight = useRef(0);

  // Remember the height so the page doesn't jump while the window is pulled out to fullscreen.
  useLayoutEffect(() => {
    if (!isMax) restingHeight.current = slotRef.current.offsetHeight;
  });

  useEffect(() => {
    if (isMax && !winRef.current.contains(document.activeElement)) winRef.current.focus({ preventScroll: true });
  }, [isMax]);

  return (
    <div
      id={id}
      ref={slotRef}
      inert={Boolean(maxId) && maxId !== id}
      className={cn("flex scroll-mt-20 flex-col", className)}
      style={isMax ? { minHeight: restingHeight.current } : undefined}
    >
      {state === "closed" && (
        <button
          type="button"
          autoFocus
          onClick={() => setWindow(id)}
          data-testid={`${id}-reopen`}
          className="flex w-full flex-1 items-center justify-center gap-2 rounded-xl border border-dashed border-ash-500 px-4 py-6 font-mono text-sm text-dim transition-colors hover:border-crimson-light hover:text-ink"
        >
          <RotateCcw className="h-4 w-4 shrink-0" />
          <span className="truncate">Reopen {title}</span>
        </button>
      )}

      {/* Hidden rather than unmounted, so form input and shell history survive close/minimize. */}
      <section
        ref={winRef}
        tabIndex={-1}
        hidden={state === "closed"}
        data-state={state}
        data-testid={`${id}-window`}
        aria-label={title}
        role={isMax ? "dialog" : undefined}
        aria-modal={isMax || undefined}
        onPointerMove={tilt && !state ? tiltMove : undefined}
        onPointerLeave={tilt ? tiltReset : undefined}
        className={cn("win", tilt && "win-tilt")}
      >
        {/* A minimized window is a small tile: clicking anywhere on it opens it again. Keyboard users have the yellow button. */}
        <div className="win-bar" onClick={(e) => state === "min" && !e.target.closest("button") && setWindow(id)}>
          <div className="flex items-center">
            <Light color="#ff5f57" label={`Close ${title}`} testId={`${id}-close`} onClick={() => setWindow(id, "closed")}>
              <X />
            </Light>
            <Light
              color="#febc2e"
              label={state ? `Restore ${title}` : `Minimize ${title}`}
              testId={`${id}-minimize`}
              onClick={() => setWindow(id, state ? undefined : "min")}
            >
              <Minus />
            </Light>
            <Light
              color="#28c840"
              label={isMax ? `Exit fullscreen ${title}` : `Maximize ${title}`}
              testId={`${id}-maximize`}
              onClick={() => setWindow(id, isMax ? undefined : "max")}
            >
              {isMax ? <Minimize2 /> : <Maximize2 />}
            </Light>
          </div>
          <span className="truncate text-center font-mono text-[13px] text-dim">
            {title}
            {state === "min" && <span className="text-ink"> · click to open</span>}
          </span>
        </div>
        <div hidden={state === "min"} className={cn("win-body", bodyClassName)}>
          {children}
        </div>
      </section>
    </div>
  );
};
