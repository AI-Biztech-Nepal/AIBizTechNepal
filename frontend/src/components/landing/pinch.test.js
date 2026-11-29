import { outerSides, pinchPath } from "./pinch";

const insets = (path) => [...path.matchAll(/(?:\(|, )([\d.]+)px/g)].map((m) => Number(m[1]));

test("is flat when the page is still", () => {
  expect(Math.max(...insets(pinchPath({ top: 0, height: 800 }, 800, 0)))).toBe(0);
});

test("pinches most at the middle of the screen", () => {
  const left = insets(pinchPath({ top: 0, height: 800 }, 800, 1));
  expect(left[0]).toBe(0);
  expect(left[8]).toBe(32);
  expect(left[16]).toBe(0);
});

test("keeps the edges between side-by-side windows straight", () => {
  const first = { left: 0, right: 100, top: 0, bottom: 50, height: 50 };
  const second = { left: 120, right: 220, top: 0, bottom: 50, height: 50 };
  const below = { left: 0, right: 220, top: 70, bottom: 120, height: 50 };
  const all = [first, second, below];
  expect(outerSides(first, all)).toEqual({ left: true, right: false });
  expect(outerSides(second, all)).toEqual({ left: false, right: true });
  expect(outerSides(below, all)).toEqual({ left: true, right: true });
});
