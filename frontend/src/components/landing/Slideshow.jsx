import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "../../lib/utils";

// Steps through `sources` on a timer, only while the element holding `ref` is on screen.
// Starts paused for people who asked their system for less motion.
export const useSlideshow = (sources, delay = 3500) => {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [visible, setVisible] = useState(false);
  const count = sources.length;
  const next = sources[(index + 1) % count];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible || count < 2) return undefined;
    new Image().src = next; // fetched ahead, so the change never shows an empty frame
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), delay);
    return () => clearTimeout(timer);
  }, [playing, visible, count, next, index, delay]);

  return { ref, index, setIndex, playing, setPlaying };
};

export const PlayButton = ({ playing, setPlaying, label, className }) => (
  <button
    type="button"
    onClick={() => setPlaying(!playing)}
    aria-label={`${playing ? "Pause" : "Play"} ${label}`}
    title={playing ? "Pause" : "Play"}
    data-testid="slide-play"
    className={cn("flex h-9 w-9 items-center justify-center rounded-full bg-ash-900/90 text-ink hover:bg-ash-700", className)}
  >
    {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
  </button>
);
