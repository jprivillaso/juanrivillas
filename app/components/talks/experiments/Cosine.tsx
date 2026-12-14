"use client";

import { cosineSimilarity, dot, norm } from "@/lib/talks/math/vector";
import { useState } from "react";

import { ExperimentFrame, Slider, formatNumber } from "../ui";

export function CosineExperiment({ caption }: { caption?: string }) {
  const [angle, setAngle] = useState(0.6);
  const [magnitudeA, setMagnitudeA] = useState(1);
  const [magnitudeB, setMagnitudeB] = useState(1.4);
  const a = [magnitudeA, 0];
  const b = [Math.cos(angle) * magnitudeB, Math.sin(angle) * magnitudeB];
  const similarity = cosineSimilarity(a, b);

  return (
    <ExperimentFrame
      title="Same direction, any length"
      objective="Cosine similarity uses the angle. Stretching a nonzero vector does not change it."
      caption={caption}
      onReset={() => {
        setAngle(0.6);
        setMagnitudeA(1);
        setMagnitudeB(1.4);
      }}
      readout={
        <>
          <span>Angle {Math.round((angle * 180) / Math.PI)}°</span>
          <span>Dot {formatNumber(dot(a, b), 3)}</span>
          <span>
            Lengths {formatNumber(norm(a), 2)} and {formatNumber(norm(b), 2)}
          </span>
          <span>Cosine {similarity === null ? "undefined" : formatNumber(similarity, 3)}</span>
        </>
      }
      controls={
        <>
          <Slider label="Angle" min={0} max={Math.PI} step={0.01} value={angle} onChange={setAngle} format={(value) => `${Math.round((value * 180) / Math.PI)}°`} />
          <Slider label="Length of A" min={0} max={2.4} step={0.01} value={magnitudeA} onChange={setMagnitudeA} format={formatNumber} />
          <Slider label="Length of B" min={0} max={2.4} step={0.01} value={magnitudeB} onChange={setMagnitudeB} format={formatNumber} />
        </>
      }
      details={
        <details className="talk-details">
          <summary>Mathematical details</summary>
          <p>cosine = (a · b) / (|a| |b|). If either length is zero, the quantity is undefined.</p>
        </details>
      }
    >
      <svg className="talk-svg" viewBox="-20 -130 260 160" role="img" aria-label="Two vectors from the origin">
        <line x1="20" y1="0" x2="220" y2="0" stroke="rgba(232,237,242,0.25)" />
        <line x1="20" y1="10" x2="20" y2="-110" stroke="rgba(232,237,242,0.25)" />
        <line x1="20" y1="0" x2={20 + a[0] * 70} y2={-a[1] * 70} stroke="#5EEAD4" strokeWidth="2" />
        <line x1="20" y1="0" x2={20 + b[0] * 70} y2={-b[1] * 70} stroke="#D9A066" strokeWidth="2" />
        <text x="28" y="-8">
          A
        </text>
        <text x={24 + b[0] * 70} y={-8 - b[1] * 70}>
          B
        </text>
      </svg>
    </ExperimentFrame>
  );
}
