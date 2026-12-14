import { softmax } from "./attention";

/** logits / temperature. Null when temperature is not strictly positive. */
export function applyTemperature(logits: readonly number[], temperature: number): number[] | null {
  if (!(temperature > 0) || !Number.isFinite(temperature)) return null;
  if (logits.length === 0 || logits.some((logit) => !Number.isFinite(logit))) return null;
  return logits.map((logit) => logit / temperature);
}

/** Keep the k largest logits. Other positions become −∞ before softmax. */
export function topKLogits(logits: readonly number[], k: number): number[] | null {
  if (!Number.isInteger(k) || k < 1 || k > logits.length) return null;
  if (logits.some((logit) => !Number.isFinite(logit))) return null;
  const ranked = logits.map((value, index) => ({ value, index }));
  ranked.sort((a, b) => b.value - a.value || a.index - b.index);
  const keep = new Set(ranked.slice(0, k).map((item) => item.index));
  return logits.map((value, index) => (keep.has(index) ? value : Number.NEGATIVE_INFINITY));
}

/**
 * Nucleus filter. `probabilities` must already sum to one.
 * The smallest high-probability set whose mass reaches p is kept, then renormalized.
 */
export function nucleus(probabilities: readonly number[], p: number): number[] | null {
  if (!(p > 0) || p > 1 || probabilities.length === 0) return null;
  const total = probabilities.reduce((sum, value) => sum + value, 0);
  if (Math.abs(total - 1) > 1e-6) return null;
  if (probabilities.some((value) => !Number.isFinite(value) || value < 0)) return null;
  const ranked = probabilities.map((value, index) => ({ value, index }));
  ranked.sort((a, b) => b.value - a.value || a.index - b.index);
  const keep = new Set<number>();
  let mass = 0;
  for (const item of ranked) {
    keep.add(item.index);
    mass += item.value;
    if (mass >= p - 1e-12) break;
  }
  const masked = probabilities.map((value, index) => (keep.has(index) ? value : 0));
  const kept = masked.reduce((sum, value) => sum + value, 0);
  if (!(kept > 0)) return null;
  return masked.map((value) => value / kept);
}

export interface SamplingOptions {
  temperature: number;
  topK?: number;
  topP?: number;
}

/**
 * Temperature, then top-k on the scaled logits, then softmax, then top-p.
 * This is the order used by the next-token experiment.
 */
export function distributionFromLogits(
  logits: readonly number[],
  options: SamplingOptions,
): number[] | null {
  const scaled = applyTemperature(logits, options.temperature);
  if (!scaled) return null;
  const masked = options.topK === undefined ? scaled : topKLogits(scaled, options.topK);
  if (!masked) return null;
  const probabilities = softmax(masked);
  if (!probabilities) return null;
  if (options.topP === undefined) return probabilities;
  return nucleus(probabilities, options.topP);
}

/** Inverse-transform sample. `random` must return a value in [0, 1). */
export function sampleIndex(probabilities: readonly number[], random: () => number): number | null {
  if (probabilities.length === 0) return null;
  const total = probabilities.reduce((sum, value) => sum + value, 0);
  if (!(total > 0)) return null;
  const draw = random();
  if (!Number.isFinite(draw) || draw < 0 || draw > 1) return null;
  let cumulative = 0;
  for (let i = 0; i < probabilities.length; i++) {
    cumulative += probabilities[i] / total;
    if (draw < cumulative) return i;
  }
  return probabilities.length - 1;
}

export function argmax(values: readonly number[]): number {
  let best = 0;
  for (let i = 1; i < values.length; i++) {
    if (values[i] > values[best]) best = i;
  }
  return best;
}

export function entropy(probabilities: readonly number[]): number {
  let total = 0;
  for (const probability of probabilities) {
    if (probability > 0) total -= probability * Math.log(probability);
  }
  return total;
}
