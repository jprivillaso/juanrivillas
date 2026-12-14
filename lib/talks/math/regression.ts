export interface Point {
  x: number;
  y: number;
}

export interface Line {
  slope: number;
  intercept: number;
}

function finitePoints(points: readonly Point[]): boolean {
  return points.every((point) => Number.isFinite(point.x) && Number.isFinite(point.y));
}

/** Closed-form ordinary least squares for a straight line. Null when no unique line exists. */
export function ordinaryLeastSquares(points: readonly Point[]): Line | null {
  const n = points.length;
  if (n < 2 || !finitePoints(points)) return null;
  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumXX = 0;
  for (const point of points) {
    sumX += point.x;
    sumY += point.y;
    sumXY += point.x * point.y;
    sumXX += point.x * point.x;
  }
  const denominator = n * sumXX - sumX * sumX;
  if (Math.abs(denominator) < 1e-12) return null;
  const slope = (n * sumXY - sumX * sumY) / denominator;
  const intercept = (sumY - slope * sumX) / n;
  return { slope, intercept };
}

export function residuals(points: readonly Point[], line: Line): number[] | null {
  if (!finitePoints(points) || !Number.isFinite(line.slope) || !Number.isFinite(line.intercept)) {
    return null;
  }
  return points.map((point) => point.y - (line.slope * point.x + line.intercept));
}

export function meanSquaredError(points: readonly Point[], line: Line): number | null {
  const errors = residuals(points, line);
  if (!errors || errors.length === 0) return null;
  let sum = 0;
  for (const error of errors) sum += error * error;
  return sum / errors.length;
}

export function predict(line: Line, x: number): number {
  return line.slope * x + line.intercept;
}
