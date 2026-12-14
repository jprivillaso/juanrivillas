import { analogyVector, nearestNeighbor, rankedNeighbors } from "../math/vector";

/**
 * Illustrative feature vectors, built so a few analogies are exact.
 * They are not measurements from a trained model.
 * `x` and `y` are a separate hand-drawn map. Similarity is computed from `vector`.
 */
export interface Concept {
  id: string;
  label: string;
  group: "people" | "places" | "animals" | "sky" | "motion" | "code" | "food";
  vector: number[];
  x: number;
  y: number;
}

const D = 15;

function feat(entries: Record<number, number>): number[] {
  const vector = Array(D).fill(0);
  for (const [index, value] of Object.entries(entries)) vector[Number(index)] = value;
  return vector;
}

// 0 royal, 1 female, 2 person, 3 capital, 4 france, 5 italy,
// 6 pet, 7 canine, 8 feline, 9 young, 10 celestial, 11 vehicle, 12 code, 13 food, 14 appliance
export const concepts: Concept[] = [
  { id: "man", label: "man", group: "people", vector: feat({ 2: 1 }), x: -0.72, y: 0.42 },
  { id: "woman", label: "woman", group: "people", vector: feat({ 1: 1, 2: 1 }), x: -0.48, y: 0.55 },
  { id: "king", label: "king", group: "people", vector: feat({ 0: 1, 2: 1 }), x: -0.7, y: 0.72 },
  { id: "queen", label: "queen", group: "people", vector: feat({ 0: 1, 1: 1, 2: 1 }), x: -0.42, y: 0.78 },
  { id: "paris", label: "paris", group: "places", vector: feat({ 3: 1, 4: 1 }), x: 0.15, y: 0.62 },
  { id: "france", label: "france", group: "places", vector: feat({ 4: 1 }), x: 0.02, y: 0.4 },
  { id: "rome", label: "rome", group: "places", vector: feat({ 3: 1, 5: 1 }), x: 0.42, y: 0.58 },
  { id: "italy", label: "italy", group: "places", vector: feat({ 5: 1 }), x: 0.55, y: 0.36 },
  { id: "dog", label: "dog", group: "animals", vector: feat({ 6: 1, 7: 1 }), x: -0.78, y: -0.22 },
  { id: "puppy", label: "puppy", group: "animals", vector: feat({ 6: 1, 7: 1, 9: 1 }), x: -0.55, y: -0.12 },
  { id: "cat", label: "cat", group: "animals", vector: feat({ 6: 1, 8: 1 }), x: -0.62, y: -0.48 },
  { id: "star", label: "star", group: "sky", vector: feat({ 10: 1 }), x: 0.72, y: 0.78 },
  { id: "galaxy", label: "galaxy", group: "sky", vector: feat({ 10: 0.85 }), x: 0.88, y: 0.62 },
  { id: "planet", label: "planet", group: "sky", vector: feat({ 10: 0.7 }), x: 0.58, y: 0.82 },
  { id: "orbit", label: "orbit", group: "sky", vector: feat({ 10: 0.45 }), x: 0.78, y: 0.42 },
  { id: "car", label: "car", group: "motion", vector: feat({ 11: 1 }), x: 0.2, y: -0.35 },
  { id: "truck", label: "truck", group: "motion", vector: feat({ 11: 0.9 }), x: 0.42, y: -0.5 },
  { id: "function", label: "function", group: "code", vector: feat({ 12: 1 }), x: -0.15, y: -0.72 },
  { id: "variable", label: "variable", group: "code", vector: feat({ 12: 0.8 }), x: 0.05, y: -0.58 },
  { id: "apple", label: "apple", group: "food", vector: feat({ 13: 1 }), x: 0.62, y: -0.18 },
  { id: "bread", label: "bread", group: "food", vector: feat({ 13: 0.75 }), x: 0.78, y: -0.32 },
  { id: "refrigerator", label: "refrigerator", group: "food", vector: feat({ 14: 1 }), x: 0.7, y: -0.68 },
];

export interface Analogy {
  id: string;
  label: string;
  a: string;
  b: string;
  c: string;
}

export const analogies: Analogy[] = [
  { id: "royalty", label: "king − man + woman", a: "king", b: "man", c: "woman" },
  { id: "inverse", label: "queen − woman + man", a: "queen", b: "woman", c: "man" },
  { id: "capitals", label: "paris − france + italy", a: "paris", b: "france", c: "italy" },
];

export function conceptById(id: string): Concept | undefined {
  return concepts.find((concept) => concept.id === id);
}

export function solveAnalogy(analogy: Analogy): { id: string; similarity: number; result: number[] } | null {
  const a = conceptById(analogy.a);
  const b = conceptById(analogy.b);
  const c = conceptById(analogy.c);
  if (!a || !b || !c) return null;
  const result = analogyVector(a.vector, b.vector, c.vector);
  const nearest = nearestNeighbor(result, concepts, [analogy.a, analogy.b, analogy.c]);
  if (!nearest) return null;
  return { ...nearest, result };
}

export function neighborsOf(id: string): { id: string; similarity: number }[] {
  const concept = conceptById(id);
  if (!concept) return [];
  return rankedNeighbors(concept.vector, concepts, [id]);
}
