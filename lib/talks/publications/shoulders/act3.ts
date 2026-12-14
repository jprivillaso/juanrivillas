import type { Chapter } from "../../types";

export const actThree: Chapter[] = [
  {
    id: "composition",
    title: "Intelligence through composition",
    kicker: "More than one unit",
    referenceIds: ["minsky-1969"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "A transistor is a small switch. A computer is an arrangement of them. The same hope applies here: units that cannot solve XOR alone might solve it together, if the combination is allowed to bend. Without a nonlinearity, stacking linear units is still one linear unit. Composition needs a bend.",
          },
        ],
      },
      { type: "experiment", id: "xor", variant: "network", caption: "AND and OR, then a third threshold. The labels are computed." },
    ],
    slides: [
      {
        id: "composition",
        title: "One unit was the wrong size",
        kicker: "Composition",
        estimatedDurationSeconds: 80,
        notes: `Composition is an idea I love in software engineering. A transistor is relatively simple, but billions working together create extraordinary computers. Similarly, connect artificial neurons into layers. With appropriate nonlinear activations, these layers can represent relationships a single perceptron cannot. But imagine a network with a thousand weights that makes a mistake. Which weights should change? By how much? In which direction? Now imagine a billion weights. To answer that question we return to where our story began.`,
        blocks: [
          { type: "line", text: "Nonlinear units, stacked, can represent what one line cannot." },
          { type: "experiment", id: "xor", variant: "network" },
        ],
      },
    ],
  },
  {
    id: "gradient",
    title: "The mountain in the fog",
    kicker: "1847 · Augustin-Louis Cauchy",
    referenceIds: ["cauchy-1847"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "Cauchy, in 1847, described a way to descend a system of equations by walking against the slope. It is an ancestor of gradient descent, not a hidden neural network. The picture is still the right one: you cannot see the valley, but you can feel the tilt under your feet.",
            cites: ["cauchy-1847"],
          },
          {
            text: "For the bowl L(w) = w², the slope is 2w. Step by subtracting the learning rate times that slope. Rates between zero and one walk toward the bottom. A rate of one flips from side to side at the same height. Anything larger runs away. The figure uses that function, and it will show you all three.",
          },
        ],
      },
      { type: "experiment", id: "gradient-descent" },
    ],
    slides: [
      {
        id: "gradient",
        title: "Step downhill",
        kicker: "1847 · Cauchy",
        estimatedDurationSeconds: 110,
        notes: `Imagine standing on a mountain at night surrounded by fog. You cannot see the bottom, but you can feel the slope beneath your feet. Take a small step downhill, check the slope again and repeat. This is the intuition behind gradient descent. In 1847 Cauchy described an early steepest-descent method. Imagine altitude represents the error of our neural network. Every configuration of weights corresponds to a position on the landscape. Calculus gives us a way to determine how the error changes as we move. Instead of randomly adjusting weights, we use gradients to choose a direction. Real networks have billions of dimensions and much more complicated landscapes, but the intuition remains: become less wrong, one step at a time.`,
        blocks: [
          { type: "equation", latex: "w \\leftarrow w - \\eta \\, 2w", caption: "The update for L(w) = w²." },
          { type: "experiment", id: "gradient-descent" },
        ],
      },
    ],
  },
  {
    id: "backprop",
    title: "Who is responsible for the mistake?",
    kicker: "1974 and 1986",
    referenceIds: ["werbos-1974", "rumelhart-1986"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "Gradient descent needs the slope of every weight. In a stack of functions, the chain rule is how a change at the input of one function becomes a change at the output of the next. Paul Werbos developed this for networks in his 1974 thesis. Rumelhart, Hinton, and Williams made the procedure famous in Nature in 1986.",
            cites: ["werbos-1974", "rumelhart-1986"],
          },
          {
            text: "The order is easy to say. Send the example forward. Measure the error. Send the blame backward, one layer at a time. Then an optimizer takes a step. Calculating a gradient and applying it are different jobs. The network in the figure is small enough that both jobs are visible, and the derivatives are the analytical ones.",
          },
        ],
      },
      { type: "experiment", id: "backprop" },
    ],
    slides: [
      {
        id: "backprop",
        title: "Send the blame backward",
        kicker: "1974–1986 · Werbos, then Nature",
        estimatedDurationSeconds: 110,
        notes: `Gradient descent tells us what to do if we know the gradient. How do we calculate it across all the layers? The chain rule connects how changes in one operation affect the next and ultimately the prediction. Paul Werbos explored backpropagation for neural networks in the 1970s. Rumelhart, Hinton and Williams helped popularize it in 1986. First send information through the network. Measure the error. Work backward to calculate how the error changes with each weight. Then an optimizer updates the weights. Repeat. Notice what happened: neuroscience, linear algebra, statistics and calculus are working together inside one computational system. But even this was not enough.`,
        blocks: [
          { type: "line", text: "Forward. Loss. Backward. Then, separately, a step." },
          { type: "experiment", id: "backprop" },
        ],
      },
    ],
  },
  {
    id: "limits",
    title: "The right idea at the wrong time",
    kicker: "1980s–2000s",
    referenceIds: ["lecun-1989", "rumelhart-1986"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "The algorithm was ahead of the machines. Training deep networks was awkward, memory was expensive, and large labeled sets were rare. Other methods, including decision trees and support vector machines, were easier to defend in that decade. A few people kept going anyway.",
          },
          {
            text: "LeCun and colleagues showed backpropagation reading handwritten zip codes in 1989, and related systems later read bank checks. Hinton, LeCun, and Bengio are the names most often attached to the persistence. The timeline below is a set of threads, not a countdown.",
            cites: ["lecun-1989"],
          },
        ],
      },
      { type: "diagram", id: "timeline" },
    ],
    slides: [
      {
        id: "limits",
        title: "Ahead of the hardware",
        kicker: "1980s–2000s",
        estimatedDurationSeconds: 80,
        notes: `Sometimes the world is not ready for a good idea. Computers were slow, memory expensive, large datasets difficult to obtain, and deep networks difficult to train. Other approaches such as decision trees and support vector machines became popular. Researchers including Hinton, LeCun and Bengio continued exploring neural networks. LeCun and colleagues demonstrated practical handwritten digit recognition, including applications in reading bank checks. Meanwhile something seemingly unrelated was happening in an industry interested in rendering increasingly realistic video games.`,
        blocks: [
          { type: "bullets", items: ["Slow machines", "Expensive memory", "Scarce data", "A few people kept the thread"] },
        ],
      },
    ],
  },
  {
    id: "alexnet",
    title: "When video games helped change AI",
    kicker: "2012 · AlexNet and ImageNet",
    referenceIds: ["imagenet-2009", "alexnet-2012"],
    essay: [
      {
        type: "prose",
        paragraphs: [
          {
            text: "A graphics processor is a machine for doing many small numerical jobs at once. A layer of neurons, once you write the weighted sums together, is a matrix multiplication. The hardware built for games turned out to be good at that multiplication. ImageNet, introduced in a 2009 paper led by Fei-Fei Li and collaborators, supplied a contest large enough for the difference to show.",
            cites: ["imagenet-2009"],
          },
          {
            text: "In 2012 Alex Krizhevsky, Ilya Sutskever, and Geoffrey Hinton entered a convolutional network that cut the top-5 error to about 15.3 percent. The next entry sat near 26.2 percent. Those figures are the contest’s top-5 error rates, where lower is better. AlexNet did not invent deep learning. It is the year the data, the algorithm, and the parallel hardware arrived in the same room.",
            cites: ["alexnet-2012"],
          },
        ],
      },
      { type: "diagram", id: "alexnet" },
    ],
    slides: [
      {
        id: "alexnet",
        title: "Data, algorithms, and GPUs",
        kicker: "2012 · AlexNet",
        estimatedDurationSeconds: 100,
        notes: `GPUs were developed to perform many numerical operations in parallel for graphics. Neural networks also require many parallel operations. Remember our perceptron’s dot product? Across layers, many computations become matrix multiplication. GPUs are very good at this. Meanwhile the internet made unprecedented data available. Fei-Fei Li and collaborators developed ImageNet. In 2012 Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton introduced AlexNet, dramatically improving the ImageNet competition result. This was not the invention of deep learning. It was the convergence of better algorithms, more data and more computation. But what about something more abstract than images? What about language?`,
        blocks: [
          { type: "line", text: "Top-5 error, ILSVRC 2012. Lower is better." },
          { type: "diagram", id: "alexnet" },
        ],
      },
    ],
  },
];
