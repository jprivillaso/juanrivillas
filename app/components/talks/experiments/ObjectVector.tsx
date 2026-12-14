"use client";

import { cosineSimilarity } from "@/lib/talks/math/vector";
import { useState } from "react";

import { ExperimentFrame, Slider, formatNumber } from "../ui";

const apple = [0.82, 0.9, 0.55, 0.88];
const brick = [0.45, 0.08, 0.7, 0.02];
const labels = ["Red", "Round", "Large", "Sweet"];

export function ObjectVectorExperiment({ caption }: { caption?: string }) {
  const [features, setFeatures] = useState([0.7, 0.8, 0.4, 0.75]);
  const toApple = cosineSimilarity(features, apple);
  const toBrick = cosineSimilarity(features, brick);
  const setAt = (index: number, value: number) => {
    setFeatures((current) => current.map((item, i) => (i === index ? value : item)));
  };

  return (
    <ExperimentFrame
      title="An object as numbers"
      objective="Four sliders become a vector. Similarity is the cosine with two illustrative prototypes."
      caption={caption}
      onReset={() => setFeatures([0.7, 0.8, 0.4, 0.75])}
      disclosure="The apple and brick prototypes are invented for this figure. They are not learned embeddings."
      readout={
        <>
          <span>Vector [{features.map((value) => formatNumber(value)).join(", ")}]</span>
          <span>Cosine with apple {toApple === null ? "undefined" : formatNumber(toApple, 3)}</span>
          <span>Cosine with brick {toBrick === null ? "undefined" : formatNumber(toBrick, 3)}</span>
        </>
      }
      controls={
        <>
          {labels.map((label, index) => (
            <Slider
              key={label}
              label={label}
              min={0}
              max={1}
              step={0.01}
              value={features[index]}
              onChange={(value) => setAt(index, value)}
              format={formatNumber}
            />
          ))}
        </>
      }
    >
      <svg className="talk-svg" viewBox="0 0 320 92" role="img" aria-label="Four feature bars">
        {features.map((value, index) => (
          <g key={labels[index]}>
            <text x={20 + index * 76} y="16">
              {labels[index]}
            </text>
            <rect x={20 + index * 76} y={78 - value * 52} width="28" height={value * 52} fill={index % 2 ? "#83B8C9" : "#5EEAD4"} />
          </g>
        ))}
      </svg>
    </ExperimentFrame>
  );
}
