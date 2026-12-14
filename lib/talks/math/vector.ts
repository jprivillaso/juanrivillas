function sameLength(a: readonly number[], b: readonly number[]): void {
  if (a.length !== b.length) {
    throw new Error(`Vector length mismatch: ${a.length} and ${b.length}`);
  }
}

export function dot(a: readonly number[], b: readonly number[]): number {
  sameLength(a, b);
  let sum = 0;
  for (let i = 0; i < a.length; i++) sum += a[i] * b[i];
  return sum;
}

export function add(a: readonly number[], b: readonly number[]): number[] {
  sameLength(a, b);
  return a.map((value, i) => value + b[i]);
}

export function sub(a: readonly number[], b: readonly number[]): number[] {
  sameLength(a, b);
  return a.map((value, i) => value - b[i]);
}

export function scale(a: readonly number[], factor: number): number[] {
  return a.map((value) => value * factor);
}

export function norm(a: readonly number[]): number {
  return Math.sqrt(dot(a, a));
}

/** Unit vector, or null when the input has length zero. */
export function normalize(a: readonly number[]): number[] | null {
  const length = norm(a);
  if (length === 0) return null;
  return scale(a, 1 / length);
}

/**
 * Cosine of the angle between two vectors.
 * Null when either vector is zero, or when the lengths differ.
 */
export function cosineSimilarity(a: readonly number[], b: readonly number[]): number | null {
  sameLength(a, b);
  const denom = norm(a) * norm(b);
  if (denom === 0) return null;
  return dot(a, b) / denom;
}

export interface NamedVector {
  id: string;
  vector: readonly number[];
}

export interface Neighbor {
  id: string;
  similarity: number;
}

/** Highest cosine similarity, skipping excluded ids. Ties break on id, ascending. */
export function nearestNeighbor(
  query: readonly number[],
  items: readonly NamedVector[],
  exclude: readonly string[] = [],
): Neighbor | null {
  const skipped = new Set(exclude);
  let best: Neighbor | null = null;
  for (const item of items) {
    if (skipped.has(item.id)) continue;
    const similarity = cosineSimilarity(query, item.vector);
    if (similarity === null) continue;
    if (
      !best ||
      similarity > best.similarity + 1e-12 ||
      (Math.abs(similarity - best.similarity) <= 1e-12 && item.id < best.id)
    ) {
      best = { id: item.id, similarity };
    }
  }
  return best;
}

export function rankedNeighbors(
  query: readonly number[],
  items: readonly NamedVector[],
  exclude: readonly string[] = [],
): Neighbor[] {
  const skipped = new Set(exclude);
  const ranked: Neighbor[] = [];
  for (const item of items) {
    if (skipped.has(item.id)) continue;
    const similarity = cosineSimilarity(query, item.vector);
    if (similarity === null) continue;
    ranked.push({ id: item.id, similarity });
  }
  ranked.sort((a, b) => b.similarity - a.similarity || a.id.localeCompare(b.id));
  return ranked;
}

/** a − b + c, the vector-arithmetic form used by word analogies. */
export function analogyVector(
  a: readonly number[],
  b: readonly number[],
  c: readonly number[],
): number[] {
  return add(sub(a, b), c);
}
