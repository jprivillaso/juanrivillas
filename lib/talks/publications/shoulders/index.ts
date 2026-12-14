import type { Act, Publication } from "../../types";
import { actFive } from "./act5";
import { actFour } from "./act4";
import { actOne } from "./act1";
import { actSix } from "./act6";
import { actThree } from "./act3";
import { actTwo } from "./act2";
import { references } from "./references";

const acts: Act[] = [
  {
    id: "before-machines",
    numeral: "Act I",
    title: "Before machines could learn",
    description: "Change, error, uncertainty, and the decision to write the world as numbers.",
    chapters: actOne,
  },
  {
    id: "artificial-brain",
    numeral: "Act II",
    title: "The dream of an artificial brain",
    description: "A simplified neuron, a learning rule, and the wall it hits.",
    chapters: actTwo,
  },
  {
    id: "mistakes",
    numeral: "Act III",
    title: "Learning from mistakes",
    description: "Composition, descent, the chain rule, and the hardware that finally kept up.",
    chapters: actThree,
  },
  {
    id: "geometry",
    numeral: "Act IV",
    title: "When meaning became geometry",
    description: "Context, vectors, and a way to measure an angle between ideas.",
    chapters: actFour,
  },
  {
    id: "attention",
    numeral: "Act V",
    title: "Learning to pay attention",
    description: "Sequences, a look at the relevant past, and one short equation.",
    chapters: actFive,
  },
  {
    id: "convergence",
    numeral: "Act VI",
    title: "The convergence",
    description: "A simple objective, the systems that run it, and the question that remains.",
    chapters: actSix,
  },
];

export const shoulders: Publication = {
  slug: "on-the-shoulders-of-giants",
  number: "001",
  title: "On the Shoulders of Giants",
  subtitle: "The extraordinary journey from Newton to large language models.",
  description:
    "An interactive essay and conference talk on the mathematics, failures, and engineering that made language models possible.",
  lede: "350 years of discoveries. One interconnected story.",
  author: "Juan Rivillas",
  role: "Staff Software Engineer",
  publishedAt: "2026-12-10",
  tags: ["Mathematics", "Machine learning", "History", "Distributed systems"],
  theme: {
    accent: "#5EEAD4",
    science: "#83B8C9",
    history: "#D9A066",
  },
  acts,
  references,
};
