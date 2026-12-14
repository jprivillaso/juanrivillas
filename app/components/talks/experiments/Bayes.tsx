"use client";

import { bayesPosterior, naturalFrequencies } from "@/lib/talks/math/bayes";
import { useState } from "react";

import { ExperimentFrame, Slider, formatNumber } from "../ui";

const start = { prior: 0.3, likelihood: 0.75, alt: 0.2 };

export function BayesExperiment({ caption }: { caption?: string }) {
  const [prior, setPrior] = useState(start.prior);
  const [likelihood, setLikelihood] = useState(start.likelihood);
  const [alt, setAlt] = useState(start.alt);
  const posterior = bayesPosterior(prior, likelihood, alt);
  const picture = naturalFrequencies(prior, likelihood, alt, 1000);

  return (
    <ExperimentFrame
      title="Updating a belief"
      objective="You thought rain was unlikely. Dark clouds are evidence. Bayes’ rule says how the probability should move."
      caption={caption}
      onReset={() => {
        setPrior(start.prior);
        setLikelihood(start.likelihood);
        setAlt(start.alt);
      }}
      disclosure="A classroom model of rain, not a weather forecast. Counts are expected frequencies out of 1,000 days."
      readout={
        posterior === null || !picture ? (
          <span>This evidence never happens under either hypothesis, so the update is undefined.</span>
        ) : (
          <>
            <span>Posterior {formatNumber(posterior, 3)}</span>
            <span>
              Evidence and rain {formatNumber(picture.evidenceAndHypothesis, 1)} of {formatNumber(picture.evidence, 1)} evidenced days
            </span>
          </>
        )
      }
      controls={
        <>
          <Slider label="Prior, P(rain)" min={0} max={1} step={0.01} value={prior} onChange={setPrior} format={formatNumber} />
          <Slider label="P(clouds | rain)" min={0} max={1} step={0.01} value={likelihood} onChange={setLikelihood} format={formatNumber} />
          <Slider label="P(clouds | no rain)" min={0} max={1} step={0.01} value={alt} onChange={setAlt} format={formatNumber} />
        </>
      }
      details={
        <details className="talk-details">
          <summary>Mathematical details</summary>
          <p>P(rain | clouds) = P(clouds | rain) P(rain) / P(clouds). The denominator adds both ways the clouds can appear.</p>
        </details>
      }
    >
      <svg className="talk-svg" viewBox="0 0 320 120" role="img" aria-label="Natural frequency diagram for a Bayesian update">
        {picture ? (
          <>
            <rect x="16" y="28" width={picture.hypothesis / 1000 * 280} height="28" fill="#5EEAD4" opacity="0.85" />
            <rect
              x={16 + (picture.hypothesis / 1000) * 280}
              y="28"
              width={(picture.alternative / 1000) * 280}
              height="28"
              fill="#83B8C9"
              opacity="0.45"
            />
            <rect x="16" y="72" width={(picture.evidenceAndHypothesis / 1000) * 280} height="28" fill="#5EEAD4" />
            <rect
              x={16 + (picture.evidenceAndHypothesis / 1000) * 280}
              y="72"
              width={(picture.evidenceAndAlternative / 1000) * 280}
              height="28"
              fill="#D9A066"
            />
            <text x="16" y="18">
              1,000 days: rain, then no rain
            </text>
            <text x="16" y="114">
              Only the days with clouds
            </text>
          </>
        ) : (
          <text x="16" y="60">
            Undefined update
          </text>
        )}
      </svg>
    </ExperimentFrame>
  );
}
