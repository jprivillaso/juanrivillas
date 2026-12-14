export function softmax(logits: readonly number[]): number[] | null {
  if (logits.length === 0) return null;
  let max = Number.NEGATIVE_INFINITY;
  for (const logit of logits) {
    if (Number.isNaN(logit) || logit === Number.POSITIVE_INFINITY) return null;
    if (logit > max) max = logit;
  }
  if (max === Number.NEGATIVE_INFINITY) return null;
  const exps = logits.map((logit) => (Number.isFinite(logit) ? Math.exp(logit - max) : 0));
  const sum = exps.reduce((total, value) => total + value, 0);
  if (!(sum > 0) || !Number.isFinite(sum)) return null;
  return exps.map((value) => value / sum);
}

export interface AttentionResult {
  /** Raw dot products QKᵀ. */
  scores: number[][];
  /** Scores divided by √dₖ, with future positions set to −∞ when causal. */
  scaled: number[][];
  weights: number[][];
  output: number[][];
}

function rowWidth(matrix: readonly (readonly number[])[]): number | null {
  if (matrix.length === 0) return null;
  const width = matrix[0].length;
  if (width === 0) return null;
  if (matrix.some((row) => row.length !== width)) return null;
  return width;
}

/**
 * Attention(Q, K, V) = softmax(QKᵀ / √dₖ) V
 * Q and K share a feature width. V may use a different width.
 */
export function scaledDotProductAttention(
  query: readonly (readonly number[])[],
  key: readonly (readonly number[])[],
  value: readonly (readonly number[])[],
  causal = false,
): AttentionResult | null {
  const queryWidth = rowWidth(query);
  const keyWidth = rowWidth(key);
  const valueWidth = rowWidth(value);
  if (queryWidth === null || keyWidth === null || valueWidth === null) return null;
  if (queryWidth !== keyWidth) return null;
  if (key.length !== value.length) return null;

  const scale = Math.sqrt(queryWidth);
  const scores = query.map((q) => key.map((k) => {
    let sum = 0;
    for (let i = 0; i < queryWidth; i++) sum += q[i] * k[i];
    return sum;
  }));
  const scaled = scores.map((row, rowIndex) =>
    row.map((score, column) => {
      if (causal && column > rowIndex) return Number.NEGATIVE_INFINITY;
      return score / scale;
    }),
  );
  const weights: number[][] = [];
  for (const row of scaled) {
    const probability = softmax(row);
    if (!probability) return null;
    weights.push(probability);
  }
  const output = weights.map((row) => {
    const mixed = Array(valueWidth).fill(0);
    for (let j = 0; j < row.length; j++) {
      for (let d = 0; d < valueWidth; d++) mixed[d] += row[j] * value[j][d];
    }
    return mixed;
  });
  return { scores, scaled, weights, output };
}
