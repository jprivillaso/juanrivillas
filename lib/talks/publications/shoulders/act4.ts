import type { Chapter } from "../../types";

export const actFour: Chapter[] = [
  {
    id: "firth",
    title: "How do you teach a computer what a word means?",
    kicker: "1957 · J. R. Firth",
    referenceIds: ["firth-1957"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "Which is closer to dog: cat, or refrigerator? You know, and an arbitrary id number does not. Firth’s 1957 line is the distributional hypothesis in one sentence: you shall know a word by the company it keeps. Dog and cat share company. Refrigerator keeps different company.",
            cites: ["firth-1957"],
          },
          {
            text: "If a machine sees enough of that company, it can place words so that shared context becomes nearby position. Nothing in the placement requires a person to define “pet” by hand. The definition, such as it is, is statistical.",
          },
        ],
      },
    ],
    slides: [
      {
        id: "firth",
        title: "Company it keeps",
        kicker: "1957 · J. R. Firth",
        estimatedDurationSeconds: 70,
        notes: `Which is more similar to dog: cat or refrigerator? You immediately know the answer. But arbitrary numerical identifiers do not capture those relationships. Linguists explored the idea that meaning can be inferred from context. J. R. Firth expressed it in the phrase on the screen. In thousands of sentences containing dog, you might see pet, puppy, food, walk and owner. Cat appears in many similar contexts. Refrigerator appears in different ones. Perhaps we can allow a computer to discover useful relationships by observing how language is used, rather than explicitly defining every word.

[The phrase is from 1957, not loosely from the 1950s.]`,
        blocks: [
          { type: "quote", text: "You shall know a word by the company it keeps.", attribution: "J. R. Firth, 1957" },
          { type: "line", text: "Dog, cat, refrigerator. Only two of them share a life.", reveal: 1 },
        ],
      },
    ],
  },
  {
    id: "embeddings",
    title: "Meaning becomes geometry",
    kicker: "2003–2013",
    referenceIds: ["bengio-2003", "word2vec-2013"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "Bengio, Ducharme, Vincent, and Jauvin, in 2003, trained a neural language model whose words were vectors learned for the sake of predicting text. A decade later Mikolov and colleagues made that style of representation cheap and famous under the name Word2Vec. A word is no longer a single arbitrary integer. It is a list of learned numbers.",
            cites: ["bengio-2003", "word2vec-2013"],
          },
          {
            text: "Words that keep similar company can end up in similar regions: dogs and cats, stars and galaxies, cars and trucks. The map in the experiment is not one of those models. The scores beside it are cosine similarities of constructed feature vectors, and the drawing is a separate layout. The point of the figure is the operation, which you can inspect.",
          },
        ],
      },
      { type: "experiment", id: "embeddings" },
    ],
    slides: [
      {
        id: "embeddings",
        title: "Words as places",
        kicker: "2003–2013 · Bengio, then Word2Vec",
        estimatedDurationSeconds: 80,
        notes: `Bengio and collaborators developed influential neural language models that learned distributed word representations. In 2013 Mikolov and colleagues introduced Word2Vec, helping popularize these representations. Instead of assigning a word a single arbitrary number, represent it with a vector whose values are learned from language. Words appearing in similar contexts can occupy nearby regions. Dogs and cats, stars and galaxies, cars and trucks. We have transformed aspects of language into geometry. Once something exists in a mathematical space, we can perform mathematical operations on it.`,
        blocks: [
          { type: "line", text: "A learned vector, not an id number. The map here is illustrative." },
          { type: "experiment", id: "embeddings" },
        ],
      },
    ],
  },
  {
    id: "arithmetic",
    title: "Can we calculate meaning?",
    kicker: "Directions, not definitions",
    referenceIds: ["word2vec-2013"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "The demonstration everyone repeats is king − man + woman, landing near queen. It is strange because the arithmetic is on the vectors, not on the words, and because nobody wrote a rule that said royalty and gender should be directions. In published embedding spaces the landing is approximate. It fails in plenty of cases, and the space also encodes the biases of the text it learned from.",
            cites: ["word2vec-2013"],
          },
          {
            text: "The experiment does not pretend to be that measurement. The vectors were built so the arithmetic is exact, and the neighbor you see is the one the cosine search actually returns. If I had hardcoded the label, the figure would be a poster. It is a calculation on a declared toy.",
          },
        ],
      },
      { type: "experiment", id: "vector-arithmetic" },
    ],
    slides: [
      {
        id: "arithmetic",
        title: "King − man + woman",
        kicker: "An approximate pattern",
        estimatedDurationSeconds: 75,
        notes: `One famous example associated with Word2Vec is king minus man plus woman approximately equals queen. Think about how strange that sounds. We are not adding or subtracting words themselves, but their numerical representations. In some learned spaces, semantic relationships correspond approximately to directions. This is not universal; embeddings contain biases and inconsistencies. But the fact that such patterns emerge at all is remarkable. Nobody necessarily programmed that relationship explicitly. The representation was learned from language. Nineteenth-century vector mathematics is now helping us explore human concepts.`,
        blocks: [
          { type: "line", text: "Approximate in real embeddings. Exact in this constructed illustration, and computed." },
          { type: "experiment", id: "vector-arithmetic" },
        ],
      },
    ],
  },
  {
    id: "cosine",
    title: "Measuring how similar two ideas are",
    kicker: "Angle, not length",
    referenceIds: ["word2vec-2013"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "Once two ideas are vectors, “similar” has to become a number. Cosine similarity uses the angle. Stretch either vector, as long as you do not collapse it to zero, and the cosine stays put. Perpendicular is zero. Opposite directions go negative.",
          },
          {
            text: "Search and retrieval systems use this constantly. In momento.baby, the product I have been building, a memory is useful when it can be found by meaning rather than by the exact words someone typed. The geometry from this chapter is ordinary software once it is sitting behind a query.",
          },
        ],
      },
      { type: "experiment", id: "cosine" },
    ],
    slides: [
      {
        id: "cosine",
        title: "The angle is the meaning",
        kicker: "Cosine similarity",
        estimatedDurationSeconds: 75,
        notes: `Once concepts are vectors, how do we compare them? Cosine similarity focuses on the angle rather than magnitude. Similar directions give high similarity; perpendicular vectors give zero; opposite directions give negative similarity. Modern semantic search and retrieval-augmented generation systems often use embeddings and vector similarity. In an AI product I have been building, momento.baby, these concepts have practical applications. Mathematics I studied years ago is now solving problems at the forefront of software engineering. But representing a word alone is not the same as understanding a sentence. Bank can mean a financial institution or the side of a river. How do we solve that?`,
        blocks: [
          { type: "equation", latex: "\\cos\\theta = \\frac{a \\cdot b}{\\|a\\|\\,\\|b\\|}" },
          { type: "experiment", id: "cosine" },
        ],
      },
    ],
  },
];
