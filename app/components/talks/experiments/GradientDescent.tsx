"use client";

import {
  quadraticGradient,
  quadraticLoss,
  quadraticRegime,
  quadraticStep,
  twoValleyGradient,
  twoValleyLoss,
  twoValleyStep,
} from "@/lib/talks/math/gradient";
import { useEffect, useRef, useState } from "react";

import { ExperimentFrame, Slider, formatNumber, useAnimationGate, usePrefersReducedMotion } from "../ui";

export function GradientExperiment({ caption }: { caption?: string }) {
  const frameRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [learningRate, setLearningRate] = useState(0.15);
  const [position, setPosition] = useState(1.8);
  const [valley, setValley] = useState(false);
  const [trail, setTrail] = useState<number[]>([1.8]);
  const [steps, setSteps] = useState(0);
  const running = useAnimationGate(frameRef, playing && !reduced);
  const positionRef = useRef(position);
  positionRef.current = position;

  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let acc = 0;
    let last = performance.now();
    const tick = (now: number) => {
      acc += now - last;
      last = now;
      if (acc > 280) {
        acc = 0;
        setPosition((value) => {
          const next = valley ? twoValleyStep(value, learningRate) : quadraticStep(value, learningRate);
          setTrail((path) => [...path.slice(-40), next]);
          setSteps((count) => count + 1);
          return next;
        });
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, learningRate, valley]);

  const loss = valley ? twoValleyLoss(position) : quadraticLoss(position);
  const gradient = valley ? twoValleyGradient(position) : quadraticGradient(position);
  const regime = valley ? null : quadraticRegime(learningRate);
  const domain = Math.max(2.4, Math.abs(position) * 1.3, ...trail.map(Math.abs));

  const xOf = (w: number) => 160 + (w / domain) * 130;
  const yOf = (value: number) => {
    const samples = [];
    for (let i = -20; i <= 20; i++) {
      const w = (i / 20) * domain;
      samples.push(valley ? twoValleyLoss(w) : quadraticLoss(w));
    }
    const min = Math.min(...samples);
    const max = Math.max(...samples);
    return 20 + (1 - (value - min) / (max - min || 1)) * 100;
  };

  const curve = Array.from({ length: 81 }, (_, i) => {
    const w = ((i / 80) * 2 - 1) * domain;
    const value = valley ? twoValleyLoss(w) : quadraticLoss(w);
    return `${i === 0 ? "M" : "L"} ${xOf(w).toFixed(2)} ${yOf(value).toFixed(2)}`;
  }).join(" ");

  const reset = () => {
    setPlaying(false);
    setLearningRate(0.15);
    setPosition(1.8);
    setValley(false);
    setTrail([1.8]);
    setSteps(0);
  };

  const stepOnce = () => {
    setPosition((value) => {
      const next = valley ? twoValleyStep(value, learningRate) : quadraticStep(value, learningRate);
      setTrail((path) => [...path.slice(-40), next]);
      setSteps((count) => count + 1);
      return next;
    });
  };

  return (
    <ExperimentFrame
      frameRef={frameRef}
      title="The mountain in the fog"
      objective="Each step subtracts the learning rate times the slope. The bowl is w squared. The other landscape has two valleys."
      caption={caption}
      onReset={reset}
      disclosure={
        valley
          ? "Two valleys are still a toy. A network loss lives in billions of dimensions."
          : "For w squared, rates between 0 and 1 converge, 1 oscillates, and anything larger diverges."
      }
      readout={
        <>
          <span>w {formatNumber(position, 3)}</span>
          <span>Loss {formatNumber(loss, 3)}</span>
          <span>Gradient {formatNumber(gradient, 3)}</span>
          <span>Steps {steps}</span>
          {regime ? <span>{regime}</span> : <span>two valleys</span>}
        </>
      }
      actions={
        <>
          <button type="button" className="talk-button" onClick={stepOnce}>
            One step
          </button>
          <button type="button" className="talk-button" aria-pressed={playing} onClick={() => setPlaying((value) => !value)}>
            {playing ? "Pause" : "Play"}
          </button>
          <button type="button" className="talk-button" aria-pressed={valley} onClick={() => setValley((value) => !value)}>
            {valley ? "Simple bowl" : "Two valleys"}
          </button>
        </>
      }
      controls={
        <>
          <Slider label="Learning rate" min={0} max={1.4} step={0.01} value={learningRate} onChange={setLearningRate} format={formatNumber} />
          <Slider
            label="Start"
            min={-2.2}
            max={2.2}
            step={0.01}
            value={Math.max(-2.2, Math.min(2.2, position))}
            onChange={(value) => {
              setPosition(value);
              setTrail([value]);
              setSteps(0);
            }}
            format={formatNumber}
          />
        </>
      }
    >
      <svg className="talk-svg" viewBox="0 0 320 150" role="img" aria-label="Loss curve and optimization position">
        <path d={curve} fill="none" stroke="#83B8C9" strokeWidth="1.4" />
        {trail.map((w, index) => (
          <circle key={`${w}-${index}`} cx={xOf(w)} cy={yOf(valley ? twoValleyLoss(w) : quadraticLoss(w))} r="1.6" fill="#D9A066" />
        ))}
        <circle cx={xOf(position)} cy={yOf(loss)} r="4.5" fill="#5EEAD4" />
      </svg>
    </ExperimentFrame>
  );
}
