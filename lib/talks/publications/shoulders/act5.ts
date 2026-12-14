import type { Chapter } from "../../types";

export const actFive: Chapter[] = [
  {
    id: "sequence",
    title: "Language is a sequence",
    kicker: "1913, 1948, 1997",
    referenceIds: ["markov-1913", "shannon-1948", "lstm-1997"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "Order matters, and it mattered before GPUs. In 1913 Markov counted how letters follow letters in Eugene Onegin. Shannon, in 1948, treated English as something with measurable predictability. A recurrent network is a much later machine with a related hunger: read one step, keep a state, read the next.",
            cites: ["markov-1913", "shannon-1948"],
          },
          {
            text: "The state is a bottleneck. A relevant word can sit far behind the one you are reading, and the early signal thins out. Hochreiter and Schmidhuber’s LSTM, 1997, was built to carry some of that signal farther. It worked, and it still had to compute the sentence mostly in order, which makes a large training run wait its turn.",
            cites: ["lstm-1997"],
          },
        ],
      },
    ],
    slides: [
      {
        id: "sequence",
        title: "Order, and a long memory",
        kicker: "1997 · LSTM",
        estimatedDurationSeconds: 75,
        notes: `Language depends on order and relationships. Recurrent neural networks process information one step at a time, maintaining a representation of what has already been processed. But relevant information might appear much earlier in a long sentence. Preserving it is difficult. In 1997 Hochreiter and Schmidhuber introduced LSTM to address important long-range learning difficulties. These architectures were influential in speech recognition, translation and language modeling. Yet sequential dependencies make parallel training difficult. What if a model could directly focus on relevant parts of a sequence?

[Essay only: Markov’s 1913 counts of Eugene Onegin, and Shannon in 1948. Do not add them unless you have the minute.]`,
        blocks: [
          { type: "line", text: "A recurrent net reads in order. That order is also why training is hard to parallelize." },
          { type: "bullets", items: ["Markov, 1913: letters in Pushkin", "Shannon, 1948: how predictable English is", "LSTM, 1997: a longer memory"], reveal: 1 },
        ],
      },
    ],
  },
  {
    id: "attention",
    title: "Attention",
    kicker: "2014–2015 · Bahdanau, Cho, Bengio",
    referenceIds: ["bahdanau-2014"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "Bank in “deposited the money” and bank in “along the river” are not the same use. Attention is a learned way to let some positions weigh more than others when a representation is built. Bahdanau, Cho, and Bengio made that idea do real work in translation: the model could look back at the source words that mattered for the word it was writing.",
            cites: ["bahdanau-2014"],
          },
          {
            text: "The sentence highlights in the figure are drawn by hand, and they are labeled as such. The calculation tab is different. Those query, key, and value vectors were chosen for the lesson, and the matrix is a real scaled dot-product with an optional causal mask. A causal mask is the autoregressive rule: a token may look at what came before it, not at the future.",
          },
        ],
      },
      { type: "experiment", id: "attention", variant: "sentences" },
    ],
    slides: [
      {
        id: "attention",
        title: "Look at what matters",
        kicker: "2014–2015 · Attention",
        estimatedDurationSeconds: 70,
        notes: `The word bank appears in both sentences. Money and deposited are informative in one; river is informative in the other. Attention allows a model to learn how strongly different pieces of information should influence its representations. Attention became influential in neural machine translation through work including Bahdanau, Cho and Bengio. Then in 2017 researchers published a paper with one of the most memorable titles in computer science.`,
        blocks: [
          { type: "line", text: "The underlines are a sketch. The matrix, on the other tab, is computed." },
          { type: "experiment", id: "attention", variant: "sentences" },
        ],
      },
    ],
  },
  {
    id: "transformer",
    title: "Attention Is All You Need",
    kicker: "2017 · Vaswani and colleagues",
    referenceIds: ["transformer-2017"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "The 2017 Transformer paper put attention in the middle of the architecture instead of using it as an extra around a recurrent net. Positions can be related directly. A large part of the training step can run in parallel, because the model is not forced to finish token 12 before it touches token 40.",
            cites: ["transformer-2017"],
          },
          {
            text: "Under the new diagram, the old objects are still there. Vectors, matrices, dot products, a softmax, a nonlinear layer, a loss, a gradient, an update. The Transformer is an arrangement. That is a compliment. Arrangements are how engineering makes an old idea newly useful.",
          },
        ],
      },
    ],
    slides: [
      {
        id: "transformer",
        title: "Attention Is All You Need",
        kicker: "2017 · Vaswani et al.",
        estimatedDurationSeconds: 70,
        notes: `The Transformer used attention as a central mechanism instead of recurrent processing. It could directly relate information from different positions, and many computations could be parallelized during training. Underneath the architecture we find vectors, matrices, dot products, probability distributions, nonlinear transformations, backpropagation and gradient-based optimization. The Transformer is not disconnected from what came before. It is a new arrangement of the mathematical and computational ideas we have discussed.`,
        blocks: [
          { type: "bullets", items: ["Vectors and matrices", "Dot products", "A probability distribution", "A gradient step"] },
        ],
      },
    ],
  },
  {
    id: "equation",
    title: "Centuries of mathematics in one equation",
    kicker: "Scaled dot-product attention",
    referenceIds: ["transformer-2017"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "The equation is short. Queries and keys meet in a product, which is the same compatibility test as a dot product, done for many pairs at once. Divide by the square root of the key width so the scores do not get wildly large as the vectors get longer. Softmax turns the row into weights that sum to one. Those weights mix the values.",
          },
          {
            text: "You do not need to derive it to recognize it. Matrices, products, a normalized distribution, a weighted sum: each one had a chapter. The parameters of a real Transformer are found by the loop from earlier in the essay. Predict, measure, differentiate, step, repeat, on a scale that is an engineering problem of its own.",
          },
        ],
      },
      {
        type: "equation",
        latex: "\\mathrm{Attention}(Q,K,V) = \\mathrm{softmax}\\!\\left(\\frac{QK^{\\top}}{\\sqrt{d_k}}\\right)V",
      },
      { type: "experiment", id: "attention", variant: "math" },
    ],
    slides: [
      {
        id: "equation",
        title: "You have already met the pieces",
        kicker: "Scaled dot-product attention",
        estimatedDurationSeconds: 85,
        notes: `Do not worry, I will not ask anyone to solve this equation. Look at the familiar ideas: matrices representing information, matrix multiplication calculating compatibility, softmax converting scores into normalized weights, and weighted combinations building contextual representations. There are many additional components in a Transformer, but this captures a central mechanism. Its parameters are learned through the process we discussed: predict, measure error, calculate gradients, update and repeat. Imagine doing that across enormous amounts of text, billions of parameters and powerful processors.`,
        blocks: [
          { type: "equation", latex: "\\mathrm{Attention}(Q,K,V) = \\mathrm{softmax}\\!\\left(\\frac{QK^{\\top}}{\\sqrt{d_k}}\\right)V" },
          { type: "experiment", id: "attention", variant: "math" },
        ],
      },
    ],
  },
];
