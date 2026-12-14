import { describe, expect, it } from "vitest";

import { analogies, concepts, neighborsOf, solveAnalogy } from "./data/embeddings";
import { choicesFor, skyExample } from "./data/next-token";
import { scaledDotProductAttention, softmax } from "./math/attention";
import { bayesPosterior, naturalFrequencies } from "./math/bayes";
import {
  quadraticRegime,
  quadraticStep,
  twoValleyGradient,
  twoValleyLoss,
  twoValleyMinima,
  twoValleyStep,
} from "./math/gradient";
import { applyGrads, backward, cloneNet, meanLoss, numericalGradient, trainSteps, type TinyNet } from "./math/network";
import { orbitState, solveKepler } from "./math/orbit";
import { perceptronPredict, perceptronUpdate, trainPerceptron, SEPARABLE_SAMPLES } from "./math/perceptron";
import { boxMuller, mulberry32, sampleNoisyLine } from "./math/random";
import { meanSquaredError, ordinaryLeastSquares } from "./math/regression";
import { distributionFromLogits, entropy, nucleus, sampleIndex, topKLogits } from "./math/sampling";
import { linearAccuracy, segmentsIntersect, xorIsNotLinearlySeparable, xorNetwork, XOR_POINTS } from "./math/separability";
import { analogyVector, cosineSimilarity, dot, nearestNeighbor, norm } from "./math/vector";
import { indexFromHash, keyToIntent, presentationReducer, shouldAnimate, type DeckSlide } from "./presentation";

const net: TinyNet = {
  w1: [
    [0.4, -0.2],
    [0.1, 0.3],
  ],
  b1: [0.05, -0.1],
  w2: [0.5, -0.4],
  b2: 0.2,
};

describe("vectors", () => {
  it("dots, rejects mismatched lengths, and refuses zero-vector cosine", () => {
    expect(dot([1, 2, 3], [4, 5, 6])).toBe(32);
    expect(() => dot([1], [1, 2])).toThrow(/length/);
    expect(cosineSimilarity([0, 0], [1, 0])).toBeNull();
    expect(cosineSimilarity([3, 0], [0, 5])).toBe(0);
    expect(cosineSimilarity([2, 0], [5, 0])).toBeCloseTo(1);
    expect(norm([3, 4])).toBe(5);
  });

  it("computes analogy neighbors instead of assuming them", () => {
    for (const analogy of analogies) {
      const solved = solveAnalogy(analogy);
      expect(solved).not.toBeNull();
      const expected = analogy.id === "royalty" ? "queen" : analogy.id === "inverse" ? "king" : "rome";
      expect(solved?.id).toBe(expected);
      expect(solved?.similarity).toBeCloseTo(1);
    }
    const dog = neighborsOf("dog")[0];
    expect(dog.id).toBe("puppy");
    expect(dog.similarity).toBeGreaterThan(neighborsOf("dog")[1].similarity);
  });

  it("does not pretend the map coordinates are the feature space", () => {
    const king = concepts.find((concept) => concept.id === "king")!;
    const queen = concepts.find((concept) => concept.id === "queen")!;
    const fromFeatures = cosineSimilarity(king.vector, queen.vector);
    const fromMap = cosineSimilarity([king.x, king.y], [queen.x, queen.y]);
    expect(fromFeatures).not.toBeCloseTo(fromMap ?? 0, 5);
  });
});

describe("least squares", () => {
  it("recovers an exact line and minimizes squared error", () => {
    expect(ordinaryLeastSquares([
      { x: 0, y: 1 },
      { x: 1, y: 2 },
      { x: 2, y: 3 },
    ])).toEqual({ slope: 1, intercept: 1 });
    expect(ordinaryLeastSquares([
      { x: 1, y: 1 },
      { x: 1, y: 4 },
    ])).toBeNull();

    const points = sampleNoisyLine({ seed: 7, count: 24, slope: -1.5, intercept: 0.4, noise: 0.35 })!;
    const fit = ordinaryLeastSquares(points)!;
    const fitted = meanSquaredError(points, fit)!;
    const truth = meanSquaredError(points, { slope: -1.5, intercept: 0.4 })!;
    expect(fitted).toBeLessThanOrEqual(truth + 1e-12);
  });

  it("is reproducible for a seed and exact when noise is zero", () => {
    const a = sampleNoisyLine({ seed: 3, count: 5, slope: 2, intercept: -1, noise: 0.2 });
    const b = sampleNoisyLine({ seed: 3, count: 5, slope: 2, intercept: -1, noise: 0.2 });
    expect(a).toEqual(b);
    const clean = sampleNoisyLine({ seed: 3, count: 4, slope: 2, intercept: -1, noise: 0 })!;
    expect(clean.every((point) => point.y === 2 * point.x - 1)).toBe(true);
    const random = mulberry32(1);
    expect(boxMuller(random)).toBeTypeOf("number");
  });
});

describe("bayes", () => {
  it("updates a prior and rejects an impossible observation", () => {
    expect(bayesPosterior(0.2, 0.9, 0.3)).toBeCloseTo(0.18 / 0.42);
    expect(bayesPosterior(0.2, 0, 0)).toBeNull();
    expect(bayesPosterior(1.2, 0.5, 0.5)).toBeNull();
    const picture = naturalFrequencies(0.2, 0.9, 0.3, 1000)!;
    expect(picture.evidenceAndHypothesis).toBeCloseTo(180);
    expect(picture.evidenceAndAlternative).toBeCloseTo(240);
    expect(picture.posterior).toBeCloseTo(picture.evidenceAndHypothesis / picture.evidence);
  });
});

describe("perceptron", () => {
  it("predicts with a step and learns a separable set", () => {
    const prediction = perceptronPredict([1, -1], -0.25, [1, 0])!;
    expect(prediction.z).toBeCloseTo(0.75);
    expect(prediction.output).toBe(1);
    const updated = perceptronUpdate([0, 0], -1, [1, 0], 1, 0.5)!;
    expect(updated.changed).toBe(true);
    expect(updated.weights).toEqual([0.5, 0]);
    expect(updated.bias).toBe(-0.5);
    const same = perceptronUpdate(updated.weights, updated.bias, [1, 0], 1, 0.5)!;
    expect(same.changed).toBe(false);
    const trained = trainPerceptron(SEPARABLE_SAMPLES, 0.2, 40)!;
    expect(trained.accuracy).toBe(1);
  });
});

describe("gradient descent on w²", () => {
  it("converges below 1, oscillates at 1, and diverges above 1", () => {
    expect(quadraticRegime(0)).toBe("stationary");
    expect(quadraticRegime(0.25)).toBe("converge");
    expect(quadraticRegime(1)).toBe("oscillate");
    expect(quadraticRegime(1.1)).toBe("diverge");

    let converging = 8;
    for (let i = 0; i < 50; i++) converging = quadraticStep(converging, 0.1);
    expect(Math.abs(converging)).toBeLessThan(1e-3);

    let oscillating = 4;
    for (let i = 0; i < 6; i++) oscillating = quadraticStep(oscillating, 1);
    expect(oscillating).toBe(4);

    let diverging = 1;
    diverging = quadraticStep(diverging, 1.5);
    expect(Math.abs(diverging)).toBeCloseTo(2);
  });

  it("knows the two valleys and the stationary hilltop", () => {
    const [left, right] = twoValleyMinima();
    expect(twoValleyGradient(0)).toBe(0);
    expect(twoValleyGradient(right)).toBeCloseTo(0);
    expect(twoValleyLoss(right)).toBeCloseTo(-0.25);
    expect(twoValleyLoss(left)).toBeCloseTo(-0.25);
    let w = 0.2;
    const before = twoValleyLoss(w);
    w = twoValleyStep(w, 0.1);
    expect(twoValleyLoss(w)).toBeLessThan(before);
  });
});

describe("backpropagation", () => {
  it("matches finite differences and reduces loss", () => {
    const sample: [number, number] = [0.6, -0.3];
    const analytical = backward(net, sample, 0.4).grads;
    const numeric = numericalGradient(net, sample, 0.4);
    const pairs = [
      [analytical.w1[0][0], numeric.w1[0][0]],
      [analytical.w1[0][1], numeric.w1[0][1]],
      [analytical.w1[1][0], numeric.w1[1][0]],
      [analytical.w1[1][1], numeric.w1[1][1]],
      [analytical.b1[0], numeric.b1[0]],
      [analytical.b1[1], numeric.b1[1]],
      [analytical.w2[0], numeric.w2[0]],
      [analytical.w2[1], numeric.w2[1]],
      [analytical.b2, numeric.b2],
    ];
    for (const [left, right] of pairs) expect(left).toBeCloseTo(right, 5);

    const samples = [
      { x: [0, 0] as [number, number], y: 0 },
      { x: [1, 0] as [number, number], y: 0.8 },
      { x: [0, 1] as [number, number], y: -0.4 },
      { x: [1, 1] as [number, number], y: 0.3 },
    ];
    const start = cloneNet(net);
    const before = meanLoss(start, samples);
    const after = meanLoss(trainSteps(start, samples, 0.15, 30), samples);
    expect(after).toBeLessThan(before);
    const stepped = applyGrads(start, analytical, 0.01);
    expect(stepped).not.toEqual(start);
  });
});

describe("attention and sampling", () => {
  it("uses a stable softmax and causal masking", () => {
    const probabilities = softmax([1000, 1001, 999])!;
    expect(probabilities.reduce((sum, value) => sum + value, 0)).toBeCloseTo(1);
    expect(probabilities[1]).toBeGreaterThan(probabilities[0]);
    expect(probabilities.every(Number.isFinite)).toBe(true);
    expect(softmax([Number.POSITIVE_INFINITY, 0])).toBeNull();

    const value = [
      [4, 7],
      [1, 2],
    ];
    const result = scaledDotProductAttention(
      [
        [1, 0],
        [0, 1],
      ],
      [
        [1, 0],
        [0, 1],
      ],
      value,
      true,
    )!;
    expect(result.weights[0][1]).toBe(0);
    expect(result.weights[0][0]).toBeCloseTo(1);
    expect(result.output[0]).toEqual(value[0]);
    expect(result.weights[1].reduce((sum, weight) => sum + weight, 0)).toBeCloseTo(1);
    expect(scaledDotProductAttention([[1, 0]], [[1]], [[1]])).toBeNull();
  });

  it("scales temperature, samples, and applies top-k and top-p", () => {
    const logits = skyExample.choices.map((choice) => choice.logit);
    const cool = distributionFromLogits(logits, { temperature: 0.2 })!;
    const hot = distributionFromLogits(logits, { temperature: 4 })!;
    expect(entropy(hot)).toBeGreaterThan(entropy(cool));
    expect(distributionFromLogits(logits, { temperature: 0 })).toBeNull();

    const peaked = distributionFromLogits(logits, { temperature: 1, topK: 1 })!;
    expect(peaked.filter((value) => value > 0)).toHaveLength(1);
    expect(topKLogits([1, 3, 2], 2)).toEqual([Number.NEGATIVE_INFINITY, 3, 2]);

    const nucleusCut = nucleus([0.7, 0.2, 0.1], 0.75)!;
    expect(nucleusCut[0]).toBeCloseTo(0.7 / 0.9);
    expect(nucleusCut[2]).toBe(0);

    expect(sampleIndex([0.1, 0.2, 0.7], () => 0)).toBe(0);
    expect(sampleIndex([0.1, 0.2, 0.7], () => 0.99)).toBe(2);
    const sequence = choicesFor(skyExample, ["blue"]);
    expect(sequence?.[0].token).toBe("today");
    expect(choicesFor(skyExample, [])).toHaveLength(5);
  });
});

describe("orbits", () => {
  it("solves Kepler and moves faster at periapsis", () => {
    const circular = solveKepler(1.2, 0)!;
    expect(circular).toBeCloseTo(1.2);
    const apo = solveKepler(Math.PI, 0.6)!;
    expect(apo - 0.6 * Math.sin(apo)).toBeCloseTo(Math.PI);

    const round = orbitState(0.4, 0)!;
    const elsewhere = orbitState(2, 0)!;
    expect(round.speed).toBeCloseTo(elsewhere.speed);

    const peri = orbitState(0, 0.6)!;
    const far = orbitState(Math.PI, 0.6)!;
    expect(peri.speed).toBeGreaterThan(far.speed);
    expect(orbitState(0, 1)).toBeNull();
  });
});

describe("xor", () => {
  it("cannot be cut by one line, and can be composed from two", () => {
    expect(xorIsNotLinearlySeparable()).toBe(true);
    expect(segmentsIntersect(0, 0, 1, 1, 1, 0, 0, 1)).toBe(true);
    let best = 0;
    for (let step = 0; step < 72; step++) {
      const theta = (step / 72) * Math.PI;
      for (let offset = -1; offset <= 2; offset += 0.05) {
        best = Math.max(best, linearAccuracy(XOR_POINTS, theta, offset));
      }
    }
    expect(best).toBe(0.75);
    const table = [
      [0, 0, 0],
      [1, 0, 1],
      [0, 1, 1],
      [1, 1, 0],
    ] as const;
    for (const [x, y, label] of table) expect(xorNetwork(x, y).output).toBe(label);
  });
});

describe("presentation", () => {
  const slides: DeckSlide[] = [
    { id: "open", reveals: 2 },
    { id: "next", reveals: 0 },
  ];

  it("walks reveal beats before changing slides", () => {
    let state = { index: 0, reveal: 0, overview: false };
    state = presentationReducer(state, { type: "next" }, slides);
    expect(state).toMatchObject({ index: 0, reveal: 1 });
    state = presentationReducer(state, { type: "next" }, slides);
    state = presentationReducer(state, { type: "next" }, slides);
    expect(state).toMatchObject({ index: 1, reveal: 0 });
    state = presentationReducer(state, { type: "next" }, slides);
    expect(state.index).toBe(1);
    state = presentationReducer(state, { type: "prev" }, slides);
    expect(state).toMatchObject({ index: 0, reveal: 2 });
    state = presentationReducer(state, { type: "end" }, slides);
    expect(state).toMatchObject({ index: 1, reveal: 0, overview: false });
    state = presentationReducer(state, { type: "home" }, slides);
    expect(state.index).toBe(0);
  });

  it("ignores navigation keys while an experiment has focus", () => {
    expect(keyToIntent("ArrowRight", {}, true)).toBeNull();
    expect(keyToIntent(" ", {}, false)).toEqual({ type: "next" });
    expect(keyToIntent("ArrowLeft", { meta: true }, false)).toBeNull();
    expect(keyToIntent("f", {}, false)).toBe("fullscreen");
    expect(indexFromHash("#next", ["open", "next"])).toBe(1);
    expect(indexFromHash("#missing", ["open"])).toBe(0);
  });

  it("pauses animation unless the figure is visible and motion is allowed", () => {
    expect(shouldAnimate({ reducedMotion: false, inView: true, documentHidden: false })).toBe(true);
    expect(shouldAnimate({ reducedMotion: true, inView: true, documentHidden: false })).toBe(false);
    expect(shouldAnimate({ reducedMotion: false, inView: false, documentHidden: false })).toBe(false);
    expect(shouldAnimate({ reducedMotion: false, inView: true, documentHidden: true })).toBe(false);
  });
});

describe("analogy arithmetic", () => {
  it("is the vector expression, not a lookup", () => {
    expect(analogyVector([1, 0, 1], [0, 0, 1], [0, 1, 1])).toEqual([1, 1, 1]);
    const nearest = nearestNeighbor([1, 1, 1], [
      { id: "king", vector: [1, 0, 1] },
      { id: "queen", vector: [1, 1, 1] },
    ], ["king"]);
    expect(nearest?.id).toBe("queen");
  });
});
