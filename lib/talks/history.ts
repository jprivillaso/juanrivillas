export const imagenet2012 = {
  metric: "top-5 error",
  alexNet: 15.3,
  runnerUp: 26.2,
  /** Exact leaderboard figures are confirmed before dropping the word "about". */
  approximate: true,
};

export interface Milestone {
  id: string;
  year: string;
  sort: number;
  title: string;
  thread: "mathematics" | "uncertainty" | "learning" | "language" | "machines";
  text: string;
}

export const milestones: Milestone[] = [
  { id: "calculus", year: "1660s", sort: 1665, title: "Calculus", thread: "mathematics", text: "Newton and Leibniz, independently, build a language for change." },
  { id: "newton-letter", year: "1675/76", sort: 1676, title: "Newton to Hooke", thread: "mathematics", text: "The shoulders sentence, in a letter dated 5 February 1675/6 Old Style." },
  { id: "bayes", year: "1763", sort: 1763, title: "Bayes, published", thread: "uncertainty", text: "Price communicates Bayes’s essay two years after Bayes’s death." },
  { id: "legendre", year: "1805", sort: 1805, title: "Least squares", thread: "uncertainty", text: "Legendre publishes a way to live with imperfect observations." },
  { id: "gauss", year: "1809", sort: 1809, title: "Gauss", thread: "uncertainty", text: "Gauss publishes his version and says he had used it earlier." },
  { id: "grassmann", year: "1844", sort: 1844, title: "Grassmann", thread: "mathematics", text: "An early systematic theory of extension, a root of vector spaces." },
  { id: "cauchy", year: "1847", sort: 1847, title: "Steepest descent", thread: "mathematics", text: "Cauchy describes a method of descending along the slope." },
  { id: "cayley", year: "1858", sort: 1858, title: "Matrices", thread: "mathematics", text: "Cayley’s memoir treats matrices as objects you can multiply." },
  { id: "markov", year: "1913", sort: 1913, title: "Markov", thread: "language", text: "Letter sequences in Eugene Onegin, counted rather than interpreted." },
  { id: "mcculloch", year: "1943", sort: 1943, title: "McCulloch & Pitts", thread: "learning", text: "A stark mathematical cartoon of a neuron." },
  { id: "shannon", year: "1948", sort: 1948, title: "Shannon", thread: "language", text: "Information, and how predictable English actually is." },
  { id: "hebb", year: "1949", sort: 1949, title: "Hebb", thread: "learning", text: "Learning as a change in the strength of connections." },
  { id: "firth", year: "1957", sort: 1957, title: "Firth", thread: "language", text: "A word known by the company it keeps." },
  { id: "rosenblatt", year: "1958", sort: 1958, title: "Perceptron", thread: "learning", text: "Rosenblatt argues a machine can learn a decision rule from examples." },
  { id: "minsky", year: "1969", sort: 1969, title: "Perceptrons", thread: "learning", text: "Minsky and Papert map what a single layer cannot do." },
  { id: "werbos", year: "1974", sort: 1974, title: "Werbos", thread: "learning", text: "Backpropagation appears in Werbos’s Harvard thesis." },
  { id: "rumelhart", year: "1986", sort: 1986, title: "Nature, 1986", thread: "learning", text: "Rumelhart, Hinton, and Williams make the method widely known." },
  { id: "lstm", year: "1997", sort: 1997, title: "LSTM", thread: "language", text: "Hochreiter and Schmidhuber address long-range sequence learning." },
  { id: "bengio", year: "2003", sort: 2003, title: "Neural language model", thread: "language", text: "Bengio and colleagues learn distributed word representations." },
  { id: "imagenet", year: "2009", sort: 2009, title: "ImageNet", thread: "machines", text: "A huge labeled image dataset, led by Fei-Fei Li and collaborators." },
  { id: "alexnet", year: "2012", sort: 2012, title: "AlexNet", thread: "machines", text: "A convolutional network, GPUs, and ImageNet meet in the same contest." },
  { id: "word2vec", year: "2013", sort: 2013, title: "Word2Vec", thread: "language", text: "Mikolov and colleagues make learned word vectors widely usable." },
  { id: "bahdanau", year: "2014", sort: 2014, title: "Attention", thread: "language", text: "Alignment in neural translation, published at ICLR the next year." },
  { id: "transformer", year: "2017", sort: 2017, title: "Transformer", thread: "machines", text: "Vaswani and colleagues put attention at the center, and training can run in parallel." },
  { id: "gpt3", year: "2020", sort: 2020, title: "GPT-3", thread: "machines", text: "Brown and colleagues show few-shot behavior at large scale." },
  { id: "chatgpt", year: "2022", sort: 2022, title: "ChatGPT", thread: "machines", text: "A research thread becomes a public interface." },
];

export const threads = [
  { id: "mathematics", label: "Mathematics" },
  { id: "uncertainty", label: "Uncertainty" },
  { id: "learning", label: "Learning" },
  { id: "language", label: "Language" },
  { id: "machines", label: "Machines" },
] as const;
