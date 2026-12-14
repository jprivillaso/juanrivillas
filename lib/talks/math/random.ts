/** Deterministic generator in [0, 1). mulberry32, useful for reproducible noise. */
export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Standard normal via Box–Muller. Consumes two draws from `random`. */
export function boxMuller(random: () => number): number {
  let u = 0;
  let v = 0;
  while (u === 0) u = random();
  while (v === 0) v = random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

export interface NoisyLineOptions {
  seed: number;
  count: number;
  slope: number;
  intercept: number;
  noise: number;
}

/** Evenly spaced x in [0, 1], plus seeded Gaussian noise on y. */
export function sampleNoisyLine(options: NoisyLineOptions): { x: number; y: number }[] | null {
  const { seed, count, slope, intercept, noise } = options;
  if (!Number.isInteger(count) || count < 2) return null;
  if (![seed, slope, intercept, noise].every(Number.isFinite) || noise < 0) return null;
  const random = mulberry32(seed);
  const points = [];
  for (let i = 0; i < count; i++) {
    const x = count === 1 ? 0 : i / (count - 1);
    const epsilon = noise === 0 ? 0 : noise * boxMuller(random);
    points.push({ x, y: slope * x + intercept + epsilon });
  }
  return points;
}
