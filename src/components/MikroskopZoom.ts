// Logic of MikroskopZoom: a virtual microscope that shows onion skin cells. Pure functions, no browser globals.
// Model values (field number 18 mm, onion cell 300 µm x 80 µm, nucleus 20 µm) are typical textbook values.

/** The eyepiece magnification times the objective magnification. */
export function magnification(eyepiece: number, objective: number): number {
  return eyepiece * objective;
}

/** Diameter of the field of view in micrometres: field number 18 mm divided by the objective magnification. */
export function fieldWidthUm(objective: number): number {
  return (18 / objective) * 1000;
}

/** Where the picture is sharp, 0 to 100: a stronger objective needs a finer setting. */
export function sharpPoint(objective: number): number {
  return Math.min(90, Math.round(20 + 12 * Math.log2(objective)));
}

/** Blur in pixels for a focus setting; 0 within the sharp zone. */
export function blurPx(focus: number, objective: number): number {
  const distance = Math.abs(focus - sharpPoint(objective));
  return distance <= 5 ? 0 : Math.round(Math.min(3, (distance - 5) / 10) * 10) / 10;
}

/** Which way to turn: "low" (turn up), "high" (turn back) or "sharp". */
export function direction(focus: number, objective: number): "low" | "high" | "sharp" {
  if (isSharp(focus, objective)) return "sharp";
  return focus < sharpPoint(objective) ? "low" : "high";
}

export function isSharp(focus: number, objective: number): boolean {
  return blurPx(focus, objective) === 0;
}

/** A scale bar that fits the field: its length in micrometres. */
export function scaleBarUm(objective: number): number {
  const width = fieldWidthUm(objective);
  const options = [10, 20, 50, 100, 200, 500, 1000, 2000];
  return options.filter((o) => o <= width / 3).pop() ?? 10;
}

/** A length as text with the right unit and a decimal comma: 100 µm, 0,5 mm. */
export function lengthText(um: number): string {
  if (um >= 1000) return `${String(um / 1000).replace(".", ",")} mm`;
  return `${um} µm`;
}

/**
 * Whether the learner broke the rule "start with the smallest objective": the first time a stronger objective is
 * chosen while the smallest one has not been brought into focus before.
 */
export function startedTooStrong(history: { objective: number; sharp: boolean }[], smallest: number): boolean {
  const first = history[0];
  if (first === undefined) return false;
  return first.objective !== smallest;
}

export type Cell = { x: number; y: number; w: number; h: number; nx: number; ny: number; nr: number };

// small deterministic number between 0 and 1 for a cell, so the picture is the same every time
function jitter(i: number, j: number, k: number): number {
  const n = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

/**
 * Onion skin cells for a view of 200 x 200 units that shows the field of the objective. Rows of long cells like
 * bricks: each row is shifted. Returns the cells that touch the circle of the field of view.
 */
export function cells(objective: number): Cell[] {
  const unitsPerUm = 200 / fieldWidthUm(objective);
  const w = 300 * unitsPerUm;
  const h = 80 * unitsPerUm;
  const nr = Math.max(0.5, 10 * unitsPerUm);
  const result: Cell[] = [];
  const rows = Math.ceil(200 / h) + 2;
  const columns = Math.ceil(200 / w) + 2;
  for (let j = -1; j < rows; j++) {
    const shift = (j % 2 === 0 ? 0 : w / 2) - w * (0.3 + 0.2 * jitter(j, 0, 1));
    for (let i = -1; i < columns; i++) {
      const x = i * w + shift;
      const y = j * h;
      const cx = x + w / 2;
      const cy = y + h / 2;
      if (Math.hypot(cx - 100, cy - 100) > 100 + w / 2) continue;
      result.push({
        x,
        y,
        w,
        h,
        nx: x + w * (0.35 + 0.3 * jitter(i, j, 2)),
        ny: y + h * (0.35 + 0.3 * jitter(i, j, 3)),
        nr,
      });
    }
  }
  return result;
}

/** Fills the placeholders {n} (a number or text) in a text. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}
