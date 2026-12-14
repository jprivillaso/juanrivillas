"use client";

import { analogies, conceptById, solveAnalogy } from "@/lib/talks/data/embeddings";
import { useState } from "react";

import { ExperimentFrame, formatNumber } from "../ui";

export function VectorArithmeticExperiment({ caption }: { caption?: string }) {
  const [id, setId] = useState(analogies[0].id);
  const analogy = analogies.find((item) => item.id === id) ?? analogies[0];
  const solved = solveAnalogy(analogy);
  const a = conceptById(analogy.a);
  const b = conceptById(analogy.b);
  const c = conceptById(analogy.c);

  return (
    <ExperimentFrame
      title="Arithmetic on a direction"
      objective="The result vector is a − b + c. The neighbor is whichever remaining concept has the highest cosine with that result."
      caption={caption}
      onReset={() => setId(analogies[0].id)}
      disclosure="These vectors were built so the famous analogies land exactly. That is a demonstration of the geometry, not a measurement from Word2Vec."
      readout={
        solved ? (
          <>
            <span>
              Nearest {solved.id} at cosine {formatNumber(solved.similarity, 3)}
            </span>
            <span>Result [{solved.result.slice(0, 3).map((value) => formatNumber(value, 0)).join(", ")} …]</span>
          </>
        ) : (
          <span>Could not compute the analogy.</span>
        )
      }
      actions={
        <>
          {analogies.map((item) => (
            <button key={item.id} type="button" className="talk-button" aria-pressed={item.id === id} onClick={() => setId(item.id)}>
              {item.label}
            </button>
          ))}
        </>
      }
    >
      <svg className="talk-svg" viewBox="0 0 360 120" role="img" aria-label="Vector analogy equation">
        <text x="16" y="40" fontSize="16">
          {a?.label} − {b?.label} + {c?.label}
        </text>
        <text x="16" y="78" fontSize="16">
          nearest: {solved?.id ?? "none"}
        </text>
        <text x="16" y="104">
          cosine {solved ? formatNumber(solved.similarity, 3) : "undefined"}
        </text>
      </svg>
    </ExperimentFrame>
  );
}
