import type { Chapter } from "../../types";

const notes = {
  shoulders: `In 1675, Isaac Newton wrote to Robert Hooke a phrase that would become one of the most famous quotes in science. Today, technology seems to advance every week. Machines write software, explain mathematics and communicate with us. Recently I started reading Why Machines Learn by Anil Ananthaswamy. I recognized calculus, linear algebra, vectors and matrices from college, and statistics from a graduate course. Suddenly those independent subjects became pieces of a bigger picture. Today I do not want to talk about the latest AI model. I want to tell the story of the discoveries, questions and mistakes that made it possible. Our story begins more than 350 years ago.

[The letter is dated 5 February 1675/6, Old Style.]`,
  calculus: `Imagine living in the seventeenth century. Humanity is trying to understand planetary motion and falling objects. The universe is constantly changing. How do you describe that mathematically? Newton and Leibniz independently developed calculus. Its central intuition is that we can understand how a change in one quantity affects another. If I change my speed, how does that affect distance? If I change a number inside a computer program, how does that affect its prediction? The same mathematical language can address both questions. They were not trying to build intelligent machines, but their mathematics would eventually teach machines how to learn. Keep that idea in mind.`,
  squares: `Astronomers trying to calculate celestial orbits had imperfect observations. How do you choose the best mathematical description? Legendre and Gauss helped establish least squares. Imagine points on a graph and infinitely many possible lines. Rather than asking whether a line is absolutely correct, we ask how wrong it is. We square the differences between predictions and observations, add them together and find a line that minimizes the total. Does that sound familiar? Modern machine learning uses many different loss functions, but the philosophy remains: make a prediction, measure the error, and try to become less wrong. Some of its foundations emerged from humanity’s desire to understand the stars.`,
  bayes: `The real world is not always predictable from our perspective. Thomas Bayes explored how evidence changes probabilities; his work was published after his death. Imagine waking up and seeing dark clouds. Before looking outside you might have believed there was a small chance of rain. Now you update your expectations. You are not certain, but your probability has changed. Modern language models are not simply giant implementations of Bayes’ theorem, but probability is fundamental to understanding them. At each generation step, they produce a distribution over possible next tokens. We now have ways to understand change, measure errors and reason about uncertainty. How do we represent the world inside a machine?`,
  vectors: `Imagine I give you an apple. You describe it as red, round, small and sweet. We can assign a number to each characteristic and represent the apple as a vector. Nineteenth-century mathematicians such as Grassmann and Cayley contributed to the theory of vectors and matrices. They explored abstract structures that would eventually give computers a language for representing information. A photograph, sound or sentence can become a collection of numbers. Even relationships between concepts can be represented numerically. We can take something complex from the real world and translate it into a space where we can perform mathematical operations. But we still do not have a machine that learns. For that, researchers looked at the brain.`,
};

export const actOne: Chapter[] = [
  {
    id: "shoulders",
    title: "On the shoulders of giants",
    kicker: "1675/76 · Isaac Newton",
    referenceIds: ["newton-hooke", "ananthaswamy"],
    essay: [
      {
        type: "quote",
        text: "If I have seen further it is by standing on the shoulders of giants.",
        attribution: "Isaac Newton to Robert Hooke, 5 February 1675/6",
      },
      {
        type: "prose",
        paragraphs: [
          {
            text: "Newton was not announcing a theory of intelligence. He was answering Hooke, in a letter whose date sits on the old calendar and the new one at once. The sentence survived because it says something true about knowledge: a person can see farther by using work they did not do.",
            cites: ["newton-hooke"],
          },
          {
            text: "I started reading Why Machines Learn and recognized pieces from school. Calculus. Linear algebra. A graduate course in statistics. They had been stored as separate subjects. On the page they were one argument. This essay is that argument, told as a history rather than as a tour of the latest model.",
            cites: ["ananthaswamy"],
          },
        ],
      },
      {
        type: "callout",
        title: "Three questions",
        text: "Representation: how does the world become mathematics? Learning: how do we get less wrong? Scale: how do those ideas survive contact with real machines?",
      },
    ],
    slides: [
      {
        id: "shoulders",
        title: "On the shoulders of giants",
        kicker: "1675/76 · Isaac Newton",
        estimatedDurationSeconds: 110,
        notes: notes.shoulders,
        blocks: [
          {
            type: "quote",
            text: "If I have seen further it is by standing on the shoulders of giants.",
            attribution: "Newton to Hooke, 5 February 1675/6",
          },
          { type: "line", text: "Not the latest model. The questions that made it possible.", reveal: 1 },
        ],
      },
    ],
  },
  {
    id: "calculus",
    title: "Understanding a universe that changes",
    kicker: "1660s · Newton and Leibniz",
    referenceIds: ["leibniz-1684"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "The practical problem was motion. Planets, falling bodies, quantities that refuse to sit still. Newton and Leibniz, working separately, built a way to talk about how one quantity changes when another does. Leibniz published first. Newton’s earlier work stayed private longer. They were not collaborators, and neither of them was trying to train a network.",
            cites: ["leibniz-1684"],
          },
          {
            text: "A derivative is a local description. At this moment, if time moves a little, where does the body go? Centuries later the same question is asked of a model: if this weight moves a little, what happens to the error? The experiment below is the older question, with the velocity drawn as the derivative it is.",
          },
        ],
      },
      { type: "experiment", id: "orbit", caption: "Keplerian motion. Speed is higher at the near end of the ellipse." },
    ],
    slides: [
      {
        id: "calculus",
        title: "A universe that changes",
        kicker: "1660s · Newton and Leibniz",
        estimatedDurationSeconds: 100,
        notes: notes.calculus,
        blocks: [
          { type: "line", text: "A derivative says how one quantity answers a small change in another." },
          { type: "experiment", id: "orbit" },
        ],
      },
    ],
  },
  {
    id: "least-squares",
    title: "Finding the best possible answer",
    kicker: "1805–1809 · Legendre and Gauss",
    referenceIds: ["legendre-1805", "gauss-1809"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "Orbits were not observed cleanly. Legendre published least squares in 1805. Gauss published his account in 1809 and said he had been using the idea earlier. The priority fight is real, and it is not the part that matters for this story.",
            cites: ["legendre-1805", "gauss-1809"],
          },
          {
            text: "You stop asking whether a line is the true law, and you ask how wrong it is. Square the misses so that overshoot and undershoot both count, add them, and choose the line that makes the total as small as it can be. Training a model is a descendant of that attitude, even when the loss is no longer a sum of squares.",
          },
        ],
      },
      { type: "experiment", id: "least-squares", caption: "The error is computed from the points on the plot." },
    ],
    slides: [
      {
        id: "least-squares",
        title: "How wrong is this line?",
        kicker: "1805–1809 · Legendre and Gauss",
        estimatedDurationSeconds: 100,
        notes: notes.squares,
        blocks: [
          { type: "line", text: "Predict. Measure the miss. Prefer the description that is less wrong." },
          { type: "experiment", id: "least-squares" },
        ],
      },
    ],
  },
  {
    id: "bayes",
    title: "Learning to live with uncertainty",
    kicker: "1763 · Thomas Bayes",
    referenceIds: ["bayes-1763"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "Thomas Bayes died in 1761. Richard Price sent the essay to the Royal Society, and it appeared in 1763. The idea that reached us is simple to say and easy to overclaim: a probability is not a fixed confession. Evidence is allowed to move it.",
            cites: ["bayes-1763"],
          },
          {
            text: "Dark clouds do not prove rain. They change the odds you should have carried in from yesterday. A language model is not “just Bayes.” It does, at each step, hand you a distribution over what might come next. Probability is the language of that handoff, not a claim that the training procedure is Bayesian inference.",
          },
        ],
      },
      { type: "experiment", id: "bayes" },
    ],
    slides: [
      {
        id: "bayes",
        title: "Evidence moves the odds",
        kicker: "1763 · Thomas Bayes",
        estimatedDurationSeconds: 90,
        notes: notes.bayes,
        blocks: [
          { type: "line", text: "Not certainty. A probability that has been allowed to change." },
          { type: "experiment", id: "bayes" },
        ],
      },
    ],
  },
  {
    id: "vectors",
    title: "Turning the world into numbers",
    kicker: "1844–1858 · Grassmann and Cayley",
    referenceIds: ["grassmann-1844", "cayley-1858"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "An apple can be a list: red, round, small, sweet. That list is a vector, a single object you can compare with other lists. Grassmann’s Ausdehnungslehre of 1844 and Cayley’s 1858 memoir are two of the places where this kind of object became mathematics rather than a bookkeeping trick.",
            cites: ["grassmann-1844", "cayley-1858"],
          },
          {
            text: "A photograph, a sound, a sentence: each can be forced into numbers. The forcing is a choice, and different choices keep different things. Once the choice is made, addition and multiplication are available. That is the whole bridge. There is still no learning in it.",
          },
        ],
      },
      { type: "experiment", id: "object-vector", caption: "Illustrative prototypes, not a trained embedding." },
    ],
    slides: [
      {
        id: "vectors",
        title: "The world, as a list of numbers",
        kicker: "1844–1858 · Grassmann and Cayley",
        estimatedDurationSeconds: 80,
        notes: notes.vectors,
        blocks: [
          { type: "line", text: "A vector is a way to carry several facts as one object." },
          { type: "experiment", id: "object-vector" },
        ],
      },
    ],
  },
];
