export type ExperimentId =
  | "orbit"
  | "least-squares"
  | "bayes"
  | "object-vector"
  | "perceptron"
  | "xor"
  | "gradient-descent"
  | "backprop"
  | "embeddings"
  | "vector-arithmetic"
  | "cosine"
  | "attention"
  | "next-token";

export interface Paragraph {
  text: string;
  cites?: string[];
}

export type Block =
  | { type: "prose"; paragraphs: Paragraph[] }
  | { type: "line"; text: string }
  | { type: "quote"; text: string; attribution: string }
  | { type: "equation"; latex: string; caption?: string }
  | { type: "callout"; title: string; text: string }
  | { type: "bullets"; items: string[] }
  | {
      type: "comparison";
      leftTitle: string;
      left: string[];
      rightTitle: string;
      right: string[];
    }
  | { type: "experiment"; id: ExperimentId; caption?: string; variant?: string }
  | { type: "diagram"; id: "paradigm" | "alexnet" | "timeline" | "convergence" }
  | { type: "details"; title: string; paragraphs: string[] };

export type SlideBlock = Block & { reveal?: number };

export interface Slide {
  id: string;
  title: string;
  kicker?: string;
  blocks: SlideBlock[];
  notes: string;
  estimatedDurationSeconds: number;
}

export interface Chapter {
  id: string;
  title: string;
  kicker?: string;
  essay: Block[];
  slides: Slide[];
  referenceIds: string[];
}

export interface Act {
  id: string;
  numeral: string;
  title: string;
  description: string;
  chapters: Chapter[];
}

export interface Reference {
  id: string;
  authors: string;
  year: string;
  title: string;
  detail?: string;
  url?: string;
}

export interface PublicationTheme {
  accent: string;
  science: string;
  history: string;
}

export interface Publication {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  lede: string;
  author: string;
  role: string;
  publishedAt: string;
  tags: string[];
  theme: PublicationTheme;
  acts: Act[];
  references: Reference[];
}

export interface FlatSlide {
  slide: Slide;
  chapter: Chapter;
  act: Act;
  number: number;
}
