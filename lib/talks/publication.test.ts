import { describe, expect, it } from "vitest";

import { deckOf, essayWordCount, flattenSlides, presentationSeconds } from "./publication";
import { getPublication, publications } from "./registry";

const experimentIds = new Set([
  "orbit",
  "least-squares",
  "bayes",
  "object-vector",
  "perceptron",
  "xor",
  "gradient-descent",
  "backprop",
  "embeddings",
  "vector-arithmetic",
  "cosine",
  "attention",
  "next-token",
]);

describe("publication", () => {
  const publication = getPublication("on-the-shoulders-of-giants");

  it("is registered once and readable as an essay and a talk", () => {
    expect(publication).toBeDefined();
    expect(publications).toHaveLength(1);
    const slides = flattenSlides(publication!);
    const ids = slides.map((item) => item.slide.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(slides.length).toBeGreaterThanOrEqual(26);
    expect(slides.length).toBeLessThanOrEqual(30);
    expect(slides.every((item) => item.slide.notes.length > 40)).toBe(true);
    expect(essayWordCount(publication!)).toBeGreaterThan(1200);
    const minutes = presentationSeconds(publication!) / 60;
    expect(minutes).toBeGreaterThan(30);
    expect(minutes).toBeLessThan(45);
    expect(deckOf(publication!).length).toBe(slides.length);
  });

  it("only cites references that exist, and only mounts known experiments", () => {
    const known = new Set(publication!.references.map((reference) => reference.id));
    for (const act of publication!.acts) {
      for (const chapter of act.chapters) {
        for (const id of chapter.referenceIds) expect(known.has(id)).toBe(true);
        for (const block of [...chapter.essay, ...chapter.slides.flatMap((slide) => slide.blocks)]) {
          if (block.type === "prose") {
            for (const paragraph of block.paragraphs) {
              for (const cite of paragraph.cites ?? []) expect(known.has(cite)).toBe(true);
            }
          }
          if (block.type === "experiment") expect(experimentIds.has(block.id)).toBe(true);
        }
      }
    }
  });
});
