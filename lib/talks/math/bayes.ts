function unitInterval(value: number): boolean {
  return Number.isFinite(value) && value >= 0 && value <= 1;
}

/**
 * P(H|E) = P(E|H) P(H) / P(E), with P(E) expanded over H and its complement.
 * Null when an input is outside [0, 1] or the evidence probability is zero.
 */
export function bayesPosterior(prior: number, likelihood: number, likelihoodAlt: number): number | null {
  if (!unitInterval(prior) || !unitInterval(likelihood) || !unitInterval(likelihoodAlt)) return null;
  const evidence = likelihood * prior + likelihoodAlt * (1 - prior);
  if (evidence === 0) return null;
  return (likelihood * prior) / evidence;
}

export interface FrequencyPicture {
  population: number;
  hypothesis: number;
  alternative: number;
  evidenceAndHypothesis: number;
  evidenceAndAlternative: number;
  evidence: number;
  posterior: number;
}

/** Expected counts, not rounded people. The posterior matches `bayesPosterior`. */
export function naturalFrequencies(
  prior: number,
  likelihood: number,
  likelihoodAlt: number,
  population = 1000,
): FrequencyPicture | null {
  if (!(population > 0) || !Number.isFinite(population)) return null;
  const posterior = bayesPosterior(prior, likelihood, likelihoodAlt);
  if (posterior === null) return null;
  const hypothesis = prior * population;
  const alternative = (1 - prior) * population;
  const evidenceAndHypothesis = likelihood * hypothesis;
  const evidenceAndAlternative = likelihoodAlt * alternative;
  return {
    population,
    hypothesis,
    alternative,
    evidenceAndHypothesis,
    evidenceAndAlternative,
    evidence: evidenceAndHypothesis + evidenceAndAlternative,
    posterior,
  };
}
