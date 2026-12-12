import { expect, test } from "vite-plus/test";
import {
  blurPx,
  cells,
  direction,
  fieldWidthUm,
  fill,
  isSharp,
  lengthText,
  magnification,
  scaleBarUm,
  sharpPoint,
  startedTooStrong,
} from "./MikroskopZoom.ts";

test("magnification is eyepiece times objective", () => {
  expect(magnification(10, 4)).toBe(40);
  expect(magnification(10, 40)).toBe(400);
});

test("a stronger objective shows a smaller field", () => {
  expect(fieldWidthUm(4)).toBe(4500);
  expect(fieldWidthUm(10)).toBe(1800);
  expect(fieldWidthUm(40)).toBe(450);
});

test("the picture is sharp only near the sharp point and blurrier further away", () => {
  for (const objective of [4, 10, 40]) {
    const point = sharpPoint(objective);
    expect(isSharp(point, objective)).toBe(true);
    expect(isSharp(point + 30, objective)).toBe(false);
    expect(blurPx(point + 40, objective)).toBeGreaterThan(blurPx(point + 10, objective));
    expect(blurPx(point - 40, objective)).toBeGreaterThan(0);
  }
  // the sharp point differs by objective, so refocusing is needed after a change
  expect(new Set([4, 10, 40].map(sharpPoint)).size).toBe(3);
});

test("scale bar fits the field and has a unit text with decimal comma", () => {
  for (const objective of [4, 10, 40]) expect(scaleBarUm(objective)).toBeLessThanOrEqual(fieldWidthUm(objective) / 3);
  expect(lengthText(100)).toBe("100 µm");
  expect(lengthText(500)).toBe("500 µm");
  expect(lengthText(1000)).toBe("1 mm");
  expect(lengthText(1500)).toBe("1,5 mm");
});

test("cells: more small cells at 4x, few large at 40x; same every time", () => {
  expect(cells(4).length).toBeGreaterThan(cells(10).length);
  expect(cells(10).length).toBeGreaterThan(cells(40).length);
  expect(cells(40).length).toBeGreaterThan(2);
  expect(cells(10)).toEqual(cells(10));
});

test("starting with a strong objective breaks the rule", () => {
  expect(startedTooStrong([{ objective: 4, sharp: false }], 4)).toBe(false);
  expect(startedTooStrong([{ objective: 40, sharp: false }], 4)).toBe(true);
  expect(startedTooStrong([], 4)).toBe(false);
});

test("fill replaces placeholders and keeps unknown ones", () => {
  expect(fill("{n}-fach {x}", { n: 100 })).toBe("100-fach {x}");
});

test("direction says which way to turn", () => {
  for (const objective of [4, 10, 40]) {
    const point = sharpPoint(objective);
    expect(direction(point, objective)).toBe("sharp");
    expect(direction(point - 20, objective)).toBe("low");
    expect(direction(point + 20, objective)).toBe("high");
  }
});
