export interface OrbitState {
  meanAnomaly: number;
  eccentricAnomaly: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
}

function wrapAngle(angle: number): number {
  const tau = Math.PI * 2;
  let wrapped = angle % tau;
  if (wrapped < 0) wrapped += tau;
  return wrapped;
}

/**
 * Solve Kepler's equation M = E − e sin E.
 * Eccentricity must be in [0, 1). The orbit uses μ = 1, so motion is faster near periapsis.
 */
export function solveKepler(meanAnomaly: number, eccentricity: number): number | null {
  if (!Number.isFinite(meanAnomaly) || !Number.isFinite(eccentricity)) return null;
  if (eccentricity < 0 || eccentricity >= 1) return null;
  const mean = wrapAngle(meanAnomaly);
  let eccentric = eccentricity < 0.8 ? mean : Math.PI;
  for (let i = 0; i < 40; i++) {
    const residual = eccentric - eccentricity * Math.sin(eccentric) - mean;
    const derivative = 1 - eccentricity * Math.cos(eccentric);
    const step = residual / derivative;
    eccentric -= step;
    if (Math.abs(step) < 1e-12) return eccentric;
  }
  return eccentric;
}

export function orbitState(
  meanAnomaly: number,
  eccentricity: number,
  semiMajor = 1,
): OrbitState | null {
  if (!(semiMajor > 0)) return null;
  const eccentricAnomaly = solveKepler(meanAnomaly, eccentricity);
  if (eccentricAnomaly === null) return null;
  const mean = wrapAngle(meanAnomaly);
  const cosE = Math.cos(eccentricAnomaly);
  const sinE = Math.sin(eccentricAnomaly);
  const x = semiMajor * (cosE - eccentricity);
  const y = semiMajor * Math.sqrt(1 - eccentricity * eccentricity) * sinE;
  const meanMotion = semiMajor ** -1.5;
  const dEdt = meanMotion / (1 - eccentricity * cosE);
  const vx = -semiMajor * sinE * dEdt;
  const vy = semiMajor * Math.sqrt(1 - eccentricity * eccentricity) * cosE * dEdt;
  return {
    meanAnomaly: mean,
    eccentricAnomaly,
    x,
    y,
    vx,
    vy,
    speed: Math.hypot(vx, vy),
  };
}

export function sampleOrbit(
  eccentricity: number,
  samples = 180,
  semiMajor = 1,
): { x: number; y: number }[] | null {
  if (!Number.isInteger(samples) || samples < 8) return null;
  const points = [];
  for (let i = 0; i < samples; i++) {
    const state = orbitState((i / samples) * Math.PI * 2, eccentricity, semiMajor);
    if (!state) return null;
    points.push({ x: state.x, y: state.y });
  }
  return points;
}
