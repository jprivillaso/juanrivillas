export interface TokenChoice {
  token: string;
  logit: number;
}

export interface ExampleLanguage {
  /** Shown to readers so these numbers are never mistaken for a model dump. */
  disclosure: string;
  prompt: string;
  choices: TokenChoice[];
  continuations: Record<string, TokenChoice[]>;
}

export const skyExample: ExampleLanguage = {
  disclosure:
    "Illustrative logits for a classroom example. Temperature, top-k, top-p, and sampling run on these numbers. This is not a language model.",
  prompt: "the sky is",
  choices: [
    { token: "blue", logit: 2.4 },
    { token: "gray", logit: 1.35 },
    { token: "clear", logit: 0.55 },
    { token: "falling", logit: -0.35 },
    { token: "green", logit: -1.4 },
  ],
  continuations: {
    blue: [
      { token: "today", logit: 1.6 },
      { token: "and", logit: 0.85 },
      { token: ".", logit: 0.35 },
    ],
    gray: [
      { token: "with", logit: 1.2 },
      { token: "today", logit: 0.7 },
      { token: ".", logit: 0.4 },
    ],
    clear: [
      { token: "tonight", logit: 1.1 },
      { token: "and", logit: 0.6 },
      { token: ".", logit: 0.45 },
    ],
    falling: [
      { token: "down", logit: 1.4 },
      { token: ",", logit: 0.2 },
      { token: ".", logit: 0.15 },
    ],
    green: [
      { token: "before", logit: 0.8 },
      { token: "with", logit: 0.4 },
      { token: ".", logit: 0.2 },
    ],
  },
};

export function choicesFor(example: ExampleLanguage, generated: readonly string[]): TokenChoice[] | null {
  if (generated.length === 0) return example.choices;
  const last = generated[generated.length - 1];
  return example.continuations[last] ?? null;
}
