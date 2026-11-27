import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { useSlideshow } from "./Slideshow";

let show;
let onScreen;
const Probe = () => {
  show = useSlideshow(["a", "b", "c"], 1000);
  return createElement("div", { ref: show.ref });
};

beforeAll(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  window.matchMedia = () => ({ matches: false });
  global.IntersectionObserver = class {
    constructor(callback) {
      onScreen = (isIntersecting) => callback([{ isIntersecting }]);
    }
    observe() {}
    disconnect() {}
  };
});

test("advances and wraps only while on screen and playing", () => {
  jest.useFakeTimers();
  const root = createRoot(document.createElement("div"));
  const wait = () => act(() => jest.advanceTimersByTime(1000));
  act(() => root.render(createElement(Probe)));

  wait();
  expect(show.index).toBe(0); // off screen

  act(() => onScreen(true));
  wait();
  expect(show.index).toBe(1);
  wait();
  wait();
  expect(show.index).toBe(0); // wrapped

  act(() => show.setPlaying(false));
  wait();
  expect(show.index).toBe(0);

  act(() => root.unmount());
});
