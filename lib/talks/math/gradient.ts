/**
 * L(w) = w², so dL/dw = 2w and w ← w − η · 2w = w(1 − 2η).
 * For this exact function: 0 < η < 1 converges, η = 1 oscillates, η > 1 diverges.
 */
export function quadraticLoss(w: number): number {
  return w * w;
}

export function quadraticGradient(w: number): number {
  return 2 * w;
}

export function quadraticStep(w: number, learningRate: number): number {
  return w - learningRate * quadraticGradient(w);
}

export type QuadraticRegime = "invalid" | "stationary" | "converge" | "oscillate" | "diverge";

export function quadraticRegime(learningRate: number): QuadraticRegime {
  if (!Number.isFinite(learningRate) || learningRate < 0) return "invalid";
  if (learningRate === 0) return "stationary";
  if (learningRate < 1) return "converge";
  if (learningRate === 1) return "oscillate";
  return "diverge";
}

/** L(w) = w⁴ − w². Two valleys, and a flat hilltop at zero where the gradient vanishes. */
export function twoValleyLoss(w: number): number {
  return w ** 4 - w ** 2;
}

export function twoValleyGradient(w: number): number {
  return 4 * w ** 3 - 2 * w;
}

export function twoValleyStep(w: number, learningRate: number): number {
  return w - learningRate * twoValleyGradient(w);
}

export function twoValleyMinima(): [number, number] {
  const magnitude = Math.SQRT1_2;
  return [-magnitude, magnitude];
}
