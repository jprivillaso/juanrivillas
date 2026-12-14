export interface ClassPoint {
  x: number;
  y: number;
  label: 0 | 1;
}

export const XOR_POINTS: ClassPoint[] = [
  { x: 0, y: 0, label: 0 },
  { x: 1, y: 0, label: 1 },
  { x: 0, y: 1, label: 1 },
  { x: 1, y: 1, label: 0 },
];

/** 1 when the point lies on the positive side of x cos θ + y sin θ = offset. */
export function linearLabel(point: ClassPoint, theta: number, offset: number): 0 | 1 {
  const projection = point.x * Math.cos(theta) + point.y * Math.sin(theta);
  return projection >= offset ? 1 : 0;
}

export function linearAccuracy(points: readonly ClassPoint[], theta: number, offset: number): number {
  if (points.length === 0) return 0;
  let correct = 0;
  for (const point of points) {
    if (linearLabel(point, theta, offset) === point.label) correct += 1;
  }
  return correct / points.length;
}

function orient(ax: number, ay: number, bx: number, by: number, cx: number, cy: number): number {
  return (by - ay) * (cx - bx) - (bx - ax) * (cy - by);
}

/** Proper intersection, excluding mere endpoint contact. */
export function segmentsIntersect(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
  dx: number,
  dy: number,
): boolean {
  const o1 = orient(ax, ay, bx, by, cx, cy);
  const o2 = orient(ax, ay, bx, by, dx, dy);
  const o3 = orient(cx, cy, dx, dy, ax, ay);
  const o4 = orient(cx, cy, dx, dy, bx, by);
  return o1 * o2 < 0 && o3 * o4 < 0;
}

/**
 * The positive XOR points and the negative XOR points have crossing convex hulls,
 * so no straight cut can classify all four.
 */
export function xorIsNotLinearlySeparable(): boolean {
  const positive = XOR_POINTS.filter((point) => point.label === 1);
  const negative = XOR_POINTS.filter((point) => point.label === 0);
  return segmentsIntersect(
    positive[0].x,
    positive[0].y,
    positive[1].x,
    positive[1].y,
    negative[0].x,
    negative[0].y,
    negative[1].x,
    negative[1].y,
  );
}

export interface XorUnits {
  and: 0 | 1;
  or: 0 | 1;
  output: 0 | 1;
}

function step(z: number): 0 | 1 {
  return z >= 0 ? 1 : 0;
}

/**
 * Two threshold units — AND and OR — composed into XOR.
 * hAnd = step(x + y − 1.5), hOr = step(x + y − 0.5), y = step(hOr − hAnd − 0.5).
 */
export function xorNetwork(x: number, y: number): XorUnits {
  const and = step(x + y - 1.5);
  const or = step(x + y - 0.5);
  return { and, or, output: step(or - and - 0.5) };
}
