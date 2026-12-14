import type { Chapter } from "../../types";

export const actSix: Chapter[] = [
  {
    id: "objective",
    title: "A surprisingly simple objective",
    kicker: "Predict the next token",
    referenceIds: ["brown-2020"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "Finish the sentence: the sky is. Most of a room will say blue. Give a model a sequence and ask it to put probability on the next token. Training moves the parameters so the tokens that actually occurred become more likely. Do that across a vast amount of text and the model is under pressure to pick up grammar, names, habits of argument, even pieces of programs, because those regularities make the next token easier.",
          },
          {
            text: "That objective is pretraining. It is not the whole product. Instruction tuning, feedback, and tools come after, and they change how a system behaves in a conversation. The foundation many of them stand on is still: predict what comes next. The bars in the figure are a classroom distribution. Temperature and sampling run on those logits. There is no model call.",
            cites: ["brown-2020"],
          },
        ],
      },
      { type: "experiment", id: "next-token" },
    ],
    slides: [
      {
        id: "objective",
        title: "The sky is …",
        kicker: "Next-token prediction",
        estimatedDurationSeconds: 80,
        notes: `Complete this sentence. [Pause.] Most of you probably said blue. Give a computer a sequence of tokens and ask it to predict the next token. Training adjusts parameters to make observed tokens more probable. Repeat across enormous amounts of text. To become better at predicting language, a model benefits from learning grammar, relationships, facts, mathematical structures, programming languages and patterns of arguments. As models, data and computation grew, researchers observed capabilities beyond simple sentence completion. Modern assistants also use post-training, instruction tuning, feedback and sometimes external tools. But at the foundation of many of them is a deceptively simple objective: predict what comes next.`,
        blocks: [
          { type: "line", text: "Illustrative logits. Real temperature, real sampling." },
          { type: "experiment", id: "next-token" },
        ],
      },
    ],
  },
  {
    id: "engineering",
    title: "The engineering of intelligence",
    kicker: "Scale is a distributed system",
    referenceIds: ["brown-2020"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "A correct gradient on a laptop is not a language model. Training at this scale means splitting the work, moving tensors without waiting on the slowest link, keeping memory from thrashing, noticing when a machine disappears, and paying for the electricity. Serving the result to millions of people is a second system, with its own latency, batching, and failure modes.",
          },
          {
            text: "This is the part of the story that belongs to software engineering as much as to mathematics. Distributed systems, hardware, networks, energy. I care about those limits professionally. They are not a footnote under the equation. They are why the equation can be run.",
          },
        ],
      },
      {
        type: "bullets",
        items: [
          "Split the computation, then synchronize it.",
          "Memory bandwidth often hurts before the arithmetic does.",
          "A failed machine should not end the run.",
          "Inference is its own system, with its own cost.",
        ],
      },
    ],
    slides: [
      {
        id: "engineering",
        title: "Making it run",
        kicker: "Distributed systems",
        estimatedDurationSeconds: 70,
        notes: `As a software engineer, I cannot ignore this final part. Having mathematical foundations is one thing; making them work at extraordinary scale is another. Training requires distributing work, moving data efficiently, managing memory, synchronizing computations, handling failures and optimizing energy consumption. Serving models to millions of people introduces additional challenges. These are distributed systems, hardware, networking, energy and software engineering problems. No single discipline could have achieved what we have today. Each generation contributed something, often without knowing what it would eventually make possible.`,
        blocks: [
          { type: "bullets", items: ["Data movement", "Memory", "Failure", "Energy", "Serving"] },
        ],
      },
    ],
  },
  {
    id: "closing",
    title: "Standing on their shoulders",
    kicker: "The convergence",
    referenceIds: ["newton-hooke"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "Newton wanted the motion of the heavens. Bayes wanted a fair way to change his mind. Legendre and Gauss wanted a line that could live with bad observations. Cauchy wanted a downhill step. Rosenblatt wanted a machine that could learn a rule from examples. None of them built a language model. The model is a later arrangement of their questions.",
          },
          {
            text: "I thought Why Machines Learn would be a book about AI. It sent me back to mathematics, and to the feeling that a subject can wait a long time for the problem that needs it. We stand on that waiting. The last slide asks what will be visible to the people who stand on us.",
          },
        ],
      },
      { type: "diagram", id: "convergence" },
      {
        type: "quote",
        text: "What will future generations be able to see by standing on our shoulders?",
        attribution: "The question, by itself",
      },
    ],
    slides: [
      {
        id: "convergence",
        title: "None of them were building this",
        kicker: "A convergence, not a plan",
        estimatedDurationSeconds: 80,
        notes: `Newton was trying to understand the universe. Bayes explored uncertainty. Gauss and Legendre fitted imperfect observations. Cauchy explored optimization. Rosenblatt explored learning. None individually invented modern AI, yet their contributions helped make it possible. Ideas can survive centuries, travel across disciplines and solve problems their creators could never imagine. Not every discovery needs an immediate application. Not every failed experiment is a waste of time. Sometimes we create a piece of knowledge that someone generations later will use to accomplish something extraordinary.`,
        blocks: [{ type: "diagram", id: "convergence" }],
      },
      {
        id: "question",
        title: "What will they see?",
        kicker: " ",
        estimatedDurationSeconds: 50,
        notes: `When I started reading Why Machines Learn, I thought I would learn more about AI. Instead I rediscovered the beauty of mathematics and the interconnected nature of human knowledge. Today we stand on the shoulders of those giants. [Pause.] What will future generations be able to see by standing on our shoulders? Thank you.`,
        blocks: [
          {
            type: "quote",
            text: "What will future generations be able to see by standing on our shoulders?",
            attribution: " ",
          },
        ],
      },
    ],
  },
];
