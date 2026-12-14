export type Binary = 0 | 1;

export interface PerceptronSample {
  x: readonly number[];
  y: Binary;
}

export function sigmoid(z: number): number {
  if (!Number.isFinite(z)) return z > 0 ? 1 : 0;
  if (z >= 0) return 1 / (1 + Math.exp(-z));
  const ez = Math.exp(z);
  return ez / (1 + ez);
}

export function stepActivation(z: number): Binary {
  return z >= 0 ? 1 : 0;
}

export function perceptronPreActivation(
  weights: readonly number[],
  bias: number,
  inputs: readonly number[],
): number | null {
  if (weights.length !== inputs.length) return null;
  if (!Number.isFinite(bias)) return null;
  let z = bias;
  for (let i = 0; i < weights.length; i++) {
    if (!Number.isFinite(weights[i]) || !Number.isFinite(inputs[i])) return null;
    z += weights[i] * inputs[i];
  }
  return z;
}

export function perceptronPredict(
  weights: readonly number[],
  bias: number,
  inputs: readonly number[],
  activation: "step" | "sigmoid" = "step",
): { z: number; output: number } | null {
  const z = perceptronPreActivation(weights, bias, inputs);
  if (z === null) return null;
  return { z, output: activation === "sigmoid" ? sigmoid(z) : stepActivation(z) };
}

/** Classical perceptron update. Correct predictions leave the weights unchanged. */
export function perceptronUpdate(
  weights: readonly number[],
  bias: number,
  inputs: readonly number[],
  target: Binary,
  learningRate: number,
): { weights: number[]; bias: number; output: Binary; changed: boolean } | null {
  if (!(learningRate > 0) || !Number.isFinite(learningRate)) return null;
  const prediction = perceptronPredict(weights, bias, inputs, "step");
  if (!prediction) return null;
  const output = prediction.output as Binary;
  const error = target - output;
  if (error === 0) return { weights: [...weights], bias, output, changed: false };
  return {
    weights: weights.map((weight, i) => weight + learningRate * error * inputs[i]),
    bias: bias + learningRate * error,
    output,
    changed: true,
  };
}

export function perceptronAccuracy(
  weights: readonly number[],
  bias: number,
  samples: readonly PerceptronSample[],
): number | null {
  if (samples.length === 0) return null;
  let correct = 0;
  for (const sample of samples) {
    const prediction = perceptronPredict(weights, bias, sample.x, "step");
    if (!prediction) return null;
    if (prediction.output === sample.y) correct += 1;
  }
  return correct / samples.length;
}

export function trainPerceptron(
  samples: readonly PerceptronSample[],
  learningRate: number,
  maxEpochs: number,
  initialWeights?: readonly number[],
  initialBias = 0,
): { weights: number[]; bias: number; epochs: number; accuracy: number } | null {
  if (samples.length === 0 || maxEpochs < 1) return null;
  const width = samples[0].x.length;
  let weights = initialWeights ? [...initialWeights] : Array(width).fill(0);
  let bias = initialBias;
  let epochs = 0;
  for (let epoch = 0; epoch < maxEpochs; epoch++) {
    epochs = epoch + 1;
    let mistakes = 0;
    for (const sample of samples) {
      const updated = perceptronUpdate(weights, bias, sample.x, sample.y, learningRate);
      if (!updated) return null;
      weights = updated.weights;
      bias = updated.bias;
      if (updated.changed) mistakes += 1;
    }
    if (mistakes === 0) break;
  }
  const accuracy = perceptronAccuracy(weights, bias, samples);
  if (accuracy === null) return null;
  return { weights, bias, epochs, accuracy };
}

/** A small linearly separable set used by the perceptron experiment. */
export const SEPARABLE_SAMPLES: PerceptronSample[] = [
  { x: [0.2, 0.9], y: 1 },
  { x: [0.15, 0.75], y: 1 },
  { x: [0.35, 0.85], y: 1 },
  { x: [0.8, 0.2], y: 0 },
  { x: [0.9, 0.35], y: 0 },
  { x: [0.7, 0.15], y: 0 },
];
