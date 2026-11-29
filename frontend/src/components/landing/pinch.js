import { useEffect } from "react";

const DEPTH = 32; // px each side moves in at the narrowest point
const FULL_SPEED = 40; // scroll px per frame that gives the full pinch
const SNAP = 0.18; // share of the remaining distance covered each frame: higher snaps back faster
const STEPS = 16;

// A window's outline, pinched toward the middle of the screen. `amount` runs from 0 (flat) to 1.
export const pinchPath = (box, screenHeight, amount, sides = { left: true, right: true }) => {
  const left = [];
  const right = [];
  for (let i = 0; i <= STEPS; i += 1) {
    const y = (box.height * i) / STEPS;
    const onScreen = Math.min(1, Math.max(0, (box.top + y) / screenHeight));
    const inset = (amount * DEPTH * Math.sin(Math.PI * onScreen)).toFixed(1);
    left.push(`${sides.left ? inset : 0}px ${y}px`);
    right.unshift(`calc(100% - ${sides.right ? inset : 0}px) ${y}px`);
  }
  return `polygon(${[...left, ...right].join(", ")})`;
};

// Only outer edges pinch: a side facing a neighbour in the same row stays straight.
export const outerSides = (box, others) => {
  const beside = others.filter((o) => o.height && o.top < box.bottom && o.bottom > box.top);
  return { left: !beside.some((o) => o.right <= box.left), right: !beside.some((o) => o.left >= box.right) };
};

// Pinches the windows while the page scrolls and lets them spring back when it stops.
// shortcut: the outline is clipped, contents are not bent; that needs a WebGL render of the page.
export const usePinch = () => {
  useEffect(() => {
    if (!window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches) return undefined;
    let frame = 0;
    let lastY = window.scrollY;
    let amount = 0;

    const tick = () => {
      const speed = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      amount += (Math.min(1, speed / FULL_SPEED) - amount) * SNAP;
      if (!speed && amount < 0.01) amount = 0;
      const wins = [...document.querySelectorAll(".win")];
      // measured on the untilted parents, so a tilting window doesn't confuse who is beside whom
      const boxes = wins.map((win) => win.parentElement.getBoundingClientRect());
      wins.forEach((win, i) => {
        const box = win.getBoundingClientRect();
        const pinch = amount && !win.dataset.state && box.bottom > 0 && box.top < window.innerHeight;
        win.style.clipPath = pinch ? pinchPath(box, window.innerHeight, amount, outerSides(boxes[i], boxes)) : "";
      });
      frame = amount ? requestAnimationFrame(tick) : 0;
    };

    // lastY is left over from the previous frame, so the first scroll event already has a speed.
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", start, { passive: true });
    return () => {
      window.removeEventListener("scroll", start);
      cancelAnimationFrame(frame);
    };
  }, []);
};
