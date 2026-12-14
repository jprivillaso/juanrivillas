import { shoulders } from "./publications/shoulders";
import type { Publication } from "./types";

export const publications: Publication[] = [shoulders];

export function getPublication(slug: string): Publication | undefined {
  return publications.find((publication) => publication.slug === slug);
}
