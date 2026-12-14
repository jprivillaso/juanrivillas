"use client";

import {
  SEPARABLE_SAMPLES,
  perceptronAccuracy,
  perceptronPredict,
  perceptronUpdate,
  sigmoid,
} from "@/lib/talks/math/perceptron";
import { useState } from "react";

import { ExperimentFrame, Slider, formatNumber } from "../ui";

const initial = { weights: [0.4, 0.1, -0.2], bias: -0.1, inputs: [0.8, 0.7, 0.3] };

export function PerceptronExperiment({ caption }: { caption?: string }) {
  const [weights, setWeights] = useState(initial.weights);
  const [bias, setBias] = useState(initial.bias);
  const [inputs, setInputs] = useState(initial.inputs);
  const [activation, setActivation] = useState<"step" | "sigmoid">("step");
  const [trainWeights, setTrainWeights] = useState([0, 0]);
  const [trainBias, setTrainBias] = useState(0);
  const [cursor, setCursor] = useState(0);
  const prediction = perceptronPredict(weights, bias, inputs, activation);
  const accuracy = perceptronAccuracy(trainWeights, trainBias, SEPARABLE_SAMPLES);

  const setWeight = (index: number, value: number) => {
    setWeights((current) => current.map((item, i) => (i === index ? value : item)));
  };
  const setInput = (index: number, value: number) => {
    setInputs((current) => current.map((item, i) => (i === index ? value : item)));
  };

  const trainStep = () => {
    const sample = SEPARABLE_SAMPLES[cursor % SEPARABLE_SAMPLES.length];
    const updated = perceptronUpdate(trainWeights, trainBias, sample.x, sample.y, 0.2);
    if (!updated) return;
    setTrainWeights(updated.weights);
    setTrainBias(updated.bias);
    setCursor((value) => value + 1);
  };

  return (
    <ExperimentFrame
      title="One neuron"
      objective="A weighted sum, then a threshold. Training mode uses the perceptron rule on a separable set."
      caption={caption}
      onReset={() => {
        setWeights(initial.weights);
        setBias(initial.bias);
        setInputs(initial.inputs);
        setActivation("step");
        setTrainWeights([0, 0]);
        setTrainBias(0);
        setCursor(0);
      }}
      disclosure="Solid links are positive weights. Dashed links are negative. The training set is linearly separable by construction."
      readout={
        prediction ? (
          <>
            <span>z {formatNumber(prediction.z, 3)}</span>
            <span>Output {formatNumber(prediction.output, activation === "step" ? 0 : 3)}</span>
            <span>Training accuracy {accuracy === null ? "undefined" : `${Math.round(accuracy * 100)}%`}</span>
          </>
        ) : (
          <span>Check the inputs.</span>
        )
      }
      actions={
        <>
          <button type="button" className="talk-button" onClick={() => setActivation((value) => (value === "step" ? "sigmoid" : "step"))}>
            Activation: {activation}
          </button>
          <button type="button" className="talk-button" onClick={trainStep}>
            Train on next example
          </button>
        </>
      }
      controls={
        <>
          {["Red", "Round", "Sweet"].map((label, index) => (
            <Slider key={label} label={`${label} input`} min={0} max={1} step={0.01} value={inputs[index]} onChange={(value) => setInput(index, value)} format={formatNumber} />
          ))}
          {weights.map((weight, index) => (
            <Slider key={index} label={`Weight ${index + 1}`} min={-2} max={2} step={0.01} value={weight} onChange={(value) => setWeight(index, value)} format={formatNumber} />
          ))}
          <Slider label="Bias" min={-2} max={2} step={0.01} value={bias} onChange={setBias} format={formatNumber} />
        </>
      }
      details={
        <details className="talk-details">
          <summary>Mathematical details</summary>
          <p>
            z = w · x + b. The step outputs 1 when z is at least 0. A sigmoid display is 1 / (1 + e^(−z)), and it is not used by the training button. The update is w ← w + η (target − output) x.
          </p>
          <p>
            Sigmoid of the current z, for comparison: {prediction ? formatNumber(sigmoid(prediction.z), 3) : "undefined"}.
          </p>
        </details>
      }
    >
      <svg className="talk-svg" viewBox="0 0 360 150" role="img" aria-label="Neuron with three weighted inputs">
        {inputs.map((input, index) => {
          const y = 30 + index * 40;
          const weight = weights[index];
          const positive = weight >= 0;
          return (
            <g key={index}>
              <text x="8" y={y + 4}>
                {formatNumber(input)}
              </text>
              <line
                x1="70"
                y1={y}
                x2="210"
                y2="78"
                stroke={positive ? "#5EEAD4" : "#D9A066"}
                strokeWidth={1 + Math.min(5, Math.abs(weight) * 2)}
                strokeDasharray={positive ? undefined : "5 4"}
              />
              <text x="120" y={y - 6}>
                w {formatNumber(weight)}
              </text>
            </g>
          );
        })}
        <circle cx="230" cy="78" r="26" fill="#101820" stroke="#E8EDF2" />
        <text x="214" y="82">
          {prediction ? formatNumber(prediction.output, activation === "step" ? 0 : 2) : ""}
        </text>
        <text x="270" y="82">
          bias {formatNumber(bias)}
        </text>
      </svg>
    </ExperimentFrame>
  );
}
