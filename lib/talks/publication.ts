import type { Block, FlatSlide, Publication, Slide } from "./types";

export function revealCount(slide: Slide): number {
  return slide.blocks.reduce((max, block) => Math.max(max, block.reveal ?? 0), 0);
}

export function flattenSlides(publication: Publication): FlatSlide[] {
  const slides: FlatSlide[] = [];
  for (const act of publication.acts) {
    for (const chapter of act.chapters) {
      for (const slide of chapter.slides) {
        slides.push({ slide, chapter, act, number: slides.length + 1 });
      }
    }
  }
  return slides;
}

export function deckOf(publication: Publication): { id: string; reveals: number }[] {
  return flattenSlides(publication).map(({ slide }) => ({
    id: slide.id,
    reveals: revealCount(slide),
  }));
}

function blockWords(block: Block): string {
  switch (block.type) {
    case "prose":
      return block.paragraphs.map((paragraph) => paragraph.text).join(" ");
    case "line":
    case "quote":
      return block.type === "quote" ? `${block.text} ${block.attribution}` : block.text;
    case "equation":
      return block.caption ?? "";
    case "callout":
      return `${block.title} ${block.text}`;
    case "bullets":
      return block.items.join(" ");
    case "comparison":
      return `${block.leftTitle} ${block.left.join(" ")} ${block.rightTitle} ${block.right.join(" ")}`;
    case "details":
      return `${block.title} ${block.paragraphs.join(" ")}`;
    case "experiment":
      return block.caption ?? "";
    default:
      return "";
  }
}

export function essayWordCount(publication: Publication): number {
  const parts = [publication.lede, publication.subtitle];
  for (const act of publication.acts) {
    parts.push(act.title, act.description);
    for (const chapter of act.chapters) {
      parts.push(chapter.title);
      for (const block of chapter.essay) parts.push(blockWords(block));
    }
  }
  return parts.join(" ").split(/\s+/).filter(Boolean).length;
}

export function readingTimeMinutes(publication: Publication): number {
  return Math.max(1, Math.round(essayWordCount(publication) / 230));
}

export function presentationSeconds(publication: Publication): number {
  return flattenSlides(publication).reduce((sum, item) => sum + item.slide.estimatedDurationSeconds, 0);
}
