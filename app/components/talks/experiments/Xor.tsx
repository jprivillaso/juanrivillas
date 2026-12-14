"use client";

import { XOR_POINTS, linearAccuracy, linearLabel, xorNetwork } from "@/lib/talks/math/separability";
import { useState } from "react";

import { ExperimentFrame, Slider, formatNumber } from "../ui";

function px(value: number): number {
  return 40 + value * 200;
}

export function XorExperiment({ caption, variant = "line" }: { caption?: string; variant?: string }) {
  const [theta, setTheta] = useState(0.8);
  const [offset, setOffset] = useState(0.7);
  const [mode, setMode] = useState(variant === "network" ? "network" : "line");
  const accuracy = linearAccuracy(XOR_POINTS, theta, offset);

  const normalX = Math.cos(theta);
  const normalY = Math.sin(theta);
  const through = { x: normalX * offset, y: normalY * offset };
  const dx = -normalY;
  const dy = normalX;

  return (
    <ExperimentFrame
      title={mode === "line" ? "The impossible boundary" : "XOR from two units"}
      objective={
        mode === "line"
          ? "Try to separate the two classes with one straight cut. Accuracy is counted on the four points."
          : "AND and OR are each a threshold. XOR is their composition, computed below."
      }
      caption={caption}
      onReset={() => {
        setTheta(0.8);
        setOffset(0.7);
        setMode(variant === "network" ? "network" : "line");
      }}
      readout={
        mode === "line" ? (
          <>
            <span>Accuracy {Math.round(accuracy * 100)}%</span>
            <span>{accuracy === 1 ? "Separated" : "Still not all four"}</span>
          </>
        ) : (
          <span>All four points match XOR when the two units are composed.</span>
        )
      }
      actions={
        <button type="button" className="talk-button" onClick={() => setMode((value) => (value === "line" ? "network" : "line"))}>
          {mode === "line" ? "Show two units" : "Show one line"}
        </button>
      }
      controls={
        mode === "line" ? (
          <>
            <Slider label="Angle" min={0} max={Math.PI} step={0.01} value={theta} onChange={setTheta} format={(value) => `${Math.round((value * 180) / Math.PI)}°`} />
            <Slider label="Offset" min={-0.2} max={1.6} step={0.01} value={offset} onChange={setOffset} format={formatNumber} />
          </>
        ) : null
      }
      details={
        <details className="talk-details">
          <summary>Why one line fails</summary>
          <p>
            The segment joining the two positive points crosses the segment joining the two negative points. Classes whose convex hulls cross cannot be separated by a straight cut. The two-unit version is hAND = step(x + y − 1.5), hOR = step(x + y − 0.5), output = step(hOR − hAND − 0.5).
          </p>
        </details>
      }
    >
      <svg className="talk-svg" viewBox="0 0 300 250" role="img" aria-label="XOR points and a decision boundary">
        <rect x="40" y="20" width="200" height="200" fill="none" stroke="rgba(232,237,242,0.2)" />
        {mode === "line" ? (
          <line
            x1={px(through.x - dx * 2)}
            y1={220 - (through.y - dy * 2) * 200}
            x2={px(through.x + dx * 2)}
            y2={220 - (through.y + dy * 2) * 200}
            stroke="#5EEAD4"
            strokeWidth="1.5"
          />
        ) : null}
        {XOR_POINTS.map((point) => {
          const predicted = mode === "line" ? linearLabel(point, theta, offset) : xorNetwork(point.x, point.y).output;
          const correct = predicted === point.label;
          return (
            <g key={`${point.x}${point.y}`}>
              <circle
                cx={px(point.x)}
                cy={220 - point.y * 200}
                r="9"
                fill={point.label === 1 ? "#5EEAD4" : "#101820"}
                stroke={correct ? "#E8EDF2" : "#D9A066"}
                strokeWidth="2"
              />
              <text x={px(point.x) + 12} y={228 - point.y * 200}>
                {point.label === 1 ? "1" : "0"} {correct ? "" : "miss"}
              </text>
            </g>
          );
        })}
      </svg>
    </ExperimentFrame>
  );
}
