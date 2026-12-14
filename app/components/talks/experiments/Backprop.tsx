"use client";

import {
  applyGrads,
  backward,
  forward,
  meanLoss,
  trainSteps,
  type Sample,
  type TinyNet,
} from "@/lib/talks/math/network";
import { useState } from "react";

import { ExperimentFrame, Slider, formatNumber } from "../ui";

const samples: Sample[] = [
  { x: [0, 0], y: 0 },
  { x: [1, 0], y: 0.8 },
  { x: [0, 1], y: -0.2 },
  { x: [1, 1], y: 0.5 },
];

const initial: TinyNet = {
  w1: [
    [0.45, -0.2],
    [0.15, 0.35],
  ],
  b1: [0, 0],
  w2: [0.4, -0.25],
  b2: 0.1,
};

function copy(net: TinyNet): TinyNet {
  return {
    w1: [
      [net.w1[0][0], net.w1[0][1]],
      [net.w1[1][0], net.w1[1][1]],
    ],
    b1: [net.b1[0], net.b1[1]],
    w2: [net.w2[0], net.w2[1]],
    b2: net.b2,
  };
}

export function BackpropExperiment({ caption }: { caption?: string }) {
  const [net, setNet] = useState<TinyNet>(initial);
  const [index, setIndex] = useState(0);
  const [rate, setRate] = useState(0.2);
  const [phase, setPhase] = useState<"ready" | "forward" | "backward" | "updated">("ready");
  const sample = samples[index];
  const trace = forward(net, sample.x, sample.y);
  const { grads } = backward(net, sample.x, sample.y);
  const loss = meanLoss(net, samples);

  const reset = () => {
    setNet(copy(initial));
    setIndex(0);
    setRate(0.2);
    setPhase("ready");
  };

  return (
    <ExperimentFrame
      title="Following the error"
      objective="Forward, then backward, then a weight update. The loss is half the squared error, averaged over four examples."
      caption={caption}
      onReset={reset}
      disclosure="A two-input, two-hidden, one-output network with tanh hidden units and a linear output. The derivatives are analytical."
      readout={
        <>
          <span>Prediction {formatNumber(trace.y, 3)}</span>
          <span>Target {formatNumber(sample.y, 2)}</span>
          <span>Mean loss {formatNumber(loss, 4)}</span>
          <span>Phase {phase}</span>
        </>
      }
      actions={
        <>
          <button type="button" className="talk-button" onClick={() => setPhase("forward")}>
            Forward
          </button>
          <button type="button" className="talk-button" onClick={() => setPhase("backward")}>
            Backward
          </button>
          <button
            type="button"
            className="talk-button"
            onClick={() => {
              setNet((current) => applyGrads(current, backward(current, sample.x, sample.y).grads, rate));
              setPhase("updated");
            }}
          >
            Update weights
          </button>
          <button
            type="button"
            className="talk-button"
            onClick={() => {
              setNet((current) => trainSteps(current, samples, rate, 1));
              setIndex((value) => (value + 1) % samples.length);
              setPhase("updated");
            }}
          >
            Train one pass
          </button>
          <button
            type="button"
            className="talk-button"
            onClick={() => {
              setNet((current) => trainSteps(current, samples, rate, 20));
              setPhase("updated");
            }}
          >
            Train 20 passes
          </button>
        </>
      }
      controls={<Slider label="Learning rate" min={0.01} max={0.8} step={0.01} value={rate} onChange={setRate} format={formatNumber} />}
      details={
        <details className="talk-details">
          <summary>Chain rule on this example</summary>
          <p>
            Hidden activations {formatNumber(trace.h[0], 3)} and {formatNumber(trace.h[1], 3)}. Output gradient {formatNumber(grads.b2, 3)}. Hidden gradients {formatNumber(grads.b1[0], 3)} and {formatNumber(grads.b1[1], 3)}.
          </p>
        </details>
      }
    >
      <svg className="talk-svg" viewBox="0 0 360 160" role="img" aria-label="Tiny network with forward values">
        {sample.x.map((value, i) => (
          <g key={i}>
            <circle cx="40" cy={50 + i * 60} r="16" fill="#101820" stroke="#83B8C9" />
            <text x="28" y={54 + i * 60}>
              {formatNumber(value, 1)}
            </text>
          </g>
        ))}
        {trace.h.map((value, i) => (
          <g key={i}>
            <circle cx="170" cy={50 + i * 60} r="18" fill="#101820" stroke={phase === "backward" ? "#D9A066" : "#5EEAD4"} />
            <text x="152" y={54 + i * 60}>
              {phase === "ready" ? "" : formatNumber(value, 2)}
            </text>
          </g>
        ))}
        <circle cx="300" cy="80" r="20" fill="#101820" stroke="#E8EDF2" />
        <text x="282" y="84">
          {phase === "ready" ? "" : formatNumber(trace.y, 2)}
        </text>
        <text x="40" y="146">
          Example {index + 1} of {samples.length}. Target {formatNumber(sample.y, 2)}.
        </text>
      </svg>
    </ExperimentFrame>
  );
}
