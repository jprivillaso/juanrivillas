import type { Chapter } from "../../types";

export const actTwo: Chapter[] = [
  {
    id: "nature",
    title: "What if we could imitate nature?",
    kicker: "1943–1949 · McCulloch, Pitts, Hebb",
    referenceIds: ["mcculloch-1943", "hebb-1949"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "In 1943 McCulloch and Pitts asked a blunt question: can the behavior of a neuron be written as logic? Their answer was a severe abstraction. Inputs combine. A threshold decides. Almost everything biological is missing, and the paper does not pretend otherwise.",
            cites: ["mcculloch-1943"],
          },
          {
            text: "Hebb’s 1949 book suggested that the interesting change might be in the connections, not in a stored rule. The classroom phrase “fire together, wire together” is a later compression of that idea, not a line he wrote. Artificial networks inherited the compression. They did not inherit a brain.",
            cites: ["hebb-1949"],
          },
        ],
      },
      {
        type: "callout",
        title: "A boundary",
        text: "Nothing in this essay claims that a neural network reproduces a biological brain. The historical move was to borrow a mechanism, then simplify it until it could be computed.",
      },
    ],
    slides: [
      {
        id: "nature",
        title: "A neuron, severely simplified",
        kicker: "1943–1949 · McCulloch, Pitts, Hebb",
        estimatedDurationSeconds: 80,
        notes: `In 1943 Warren McCulloch and Walter Pitts asked whether a neuron could be described mathematically. Their simplified artificial neuron received inputs, combined them and produced an output when conditions were met. It was a huge abstraction of biology, but it suggested that complex behavior could emerge from many simple computational units. In 1949 Donald Hebb proposed an influential theory of how connections between biological neurons might strengthen through activity. The intuition is often summarized as neurons that fire together, wire together. Perhaps learning is about changing the strength of connections rather than explicitly storing rules. This idea inspired generations of researchers, including Frank Rosenblatt.`,
        blocks: [
          { type: "line", text: "Learning might mean changing a connection, not storing a rule." },
          { type: "bullets", items: ["McCulloch and Pitts, 1943: a threshold unit", "Hebb, 1949: connections that change", "A summary, not a quotation: fire together, wire together"] },
        ],
      },
    ],
  },
  {
    id: "rosenblatt",
    title: "A machine that could learn",
    kicker: "1957–1958 · Frank Rosenblatt",
    referenceIds: ["rosenblatt-1958"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "Frank Rosenblatt’s perceptron, written up in 1958 and built in hardware around the same years, changed the order of the work. Instead of writing the rule that recognizes the thing, show examples and let a procedure adjust weights until the rule appears.",
            cites: ["rosenblatt-1958"],
          },
          {
            text: "Try to specify a cat by hand. Four legs, until it sits. Whiskers, until the photo is from above. The exception list becomes the program. Rosenblatt’s bet was that the exceptions could be absorbed by a weight update. The bet was only partly right, which is the next chapter but one.",
          },
        ],
      },
    ],
    slides: [
      {
        id: "rosenblatt",
        title: "Show examples, not rules",
        kicker: "1957–1958 · Frank Rosenblatt",
        estimatedDurationSeconds: 70,
        notes: `Rosenblatt developed the perceptron in the late 1950s. Traditional programs follow instructions written by humans. But imagine trying to write rules to recognize a cat. Four legs, two ears, whiskers and a tail? What if the cat is sitting, a leg is hidden, or the photograph is taken from an unusual angle? What if it is actually a dog? The complexity of the rules becomes enormous. Rosenblatt explored a different paradigm: show a machine examples and allow it to learn a decision rule. This was a fundamental change in how we think about computing.`,
        blocks: [{ type: "line", text: "A cat is a bad program and a reasonable training set." }],
      },
    ],
  },
  {
    id: "paradigm",
    title: "Programming versus learning",
    kicker: "A change in direction",
    referenceIds: ["rosenblatt-1958"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "In ordinary programming I bring data and rules, and I expect answers. In supervised learning I bring data and examples of the answers, and a procedure returns a model. The arrows reverse. I am no longer writing each decision. I am writing a mechanism that can acquire decisions.",
          },
        ],
      },
      { type: "diagram", id: "paradigm" },
    ],
    slides: [
      {
        id: "paradigm",
        title: "The arrows reverse",
        kicker: "A new computational habit",
        estimatedDurationSeconds: 70,
        notes: `As a software engineer, this distinction fascinates me. In traditional programming we provide data and rules and receive answers. In supervised learning we provide data and examples of expected answers, and a learning algorithm produces a model. In a sense we reverse the process. We are no longer explicitly programming every decision. We are programming a mechanism capable of discovering how to make decisions. How does the perceptron accomplish this? Its fundamental operation is surprisingly simple.`,
        blocks: [{ type: "diagram", id: "paradigm" }],
      },
    ],
  },
  {
    id: "perceptron",
    title: "The simplicity of a neuron",
    kicker: "Weights, a sum, a threshold",
    referenceIds: ["rosenblatt-1958"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "Return to the apple. Each feature is a number. Each feature also has a weight, because roundness may matter more than size. Multiply, add, add a bias, and compare with zero. If you have sat through a linear algebra course, you have already met the dot product. The perceptron adds a rule for changing the weights when the decision is wrong.",
          },
        ],
      },
      {
        type: "equation",
        latex: "z = w \\cdot x + b",
        caption: "The step function used in training outputs 1 when z is at least 0.",
      },
      { type: "experiment", id: "perceptron" },
    ],
    slides: [
      {
        id: "perceptron",
        title: "A dot product and a decision",
        kicker: "The perceptron",
        estimatedDurationSeconds: 100,
        notes: `Return to our apple. We have represented its characteristics as a vector. But not every characteristic is equally important. Perhaps roundness matters more than size. We introduce another vector, a vector of weights. Multiply each input by its corresponding weight, add the results and compare against a threshold. For those who studied linear algebra, this is a dot product followed by a decision function. The interesting part is that weights need not be manually defined. The perceptron adjusts them when it misclassifies an example. Repeat with more examples and a collection of numbers begins to exhibit learning behavior. It seemed we had found a building block of intelligence. Unfortunately there was a problem.`,
        blocks: [
          { type: "equation", latex: "z = w \\cdot x + b" },
          { type: "experiment", id: "perceptron" },
        ],
      },
    ],
  },
  {
    id: "xor",
    title: "The problem that broke the dream",
    kicker: "1969 · Minsky and Papert",
    referenceIds: ["minsky-1969"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "Four points. Two classes. No straight cut gets all of them, because the segment between the positive points crosses the segment between the negative ones. XOR is the small example. Minsky and Papert’s Perceptrons, 1969, was the serious map of what this class of model cannot represent.",
            cites: ["minsky-1969"],
          },
          {
            text: "The book is often told as the thing that ended neural-network research. That telling is too clean. Compute was scarce, data was scarce, and expectations had been loud. A limit can be useful. It asks the next question: what if one unit is not the whole machine?",
          },
        ],
      },
      { type: "experiment", id: "xor", variant: "line" },
    ],
    slides: [
      {
        id: "xor",
        title: "No such line",
        kicker: "1969 · Minsky and Papert",
        estimatedDurationSeconds: 100,
        notes: `Look at these four points. Can anyone tell me where to draw a straight line separating the colors? [Pause for audience.] There is no such line. This is XOR, a fundamental limitation of a single-layer perceptron. In 1969 Minsky and Papert published Perceptrons, rigorously exploring limitations of this class of models. Imagine the disappointment. Computational limitations, data and unrealistic expectations also contributed to declining enthusiasm. Scientific progress is not a straight line. Discovering what something cannot do can be as important as discovering what it can. What if one neuron was not enough? What if we needed a network?`,
        blocks: [
          { type: "line", text: "Try it. One straight boundary never classifies all four." },
          { type: "experiment", id: "xor", variant: "line" },
        ],
      },
    ],
  },
];
