"use client";

import { orbitState, sampleOrbit } from "@/lib/talks/math/orbit";
import { useEffect, useMemo, useRef, useState } from "react";

import { ExperimentFrame, Slider, formatNumber, useAnimationGate, usePrefersReducedMotion } from "../ui";

const TAU = Math.PI * 2;

export function OrbitExperiment({ caption }: { caption?: string }) {
  const frameRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const [playing, setPlaying] = useState(true);
  const [anomaly, setAnomaly] = useState(0.9);
  const [eccentricity, setEccentricity] = useState(0.55);
  const [speed, setSpeed] = useState(1);
  const running = useAnimationGate(frameRef, playing && !reduced);
  const anomalyRef = useRef(anomaly);
  anomalyRef.current = anomaly;

  useEffect(() => {
    if (reduced) setPlaying(false);
  }, [reduced]);

  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setAnomaly((value) => (value + dt * speed * 0.65) % TAU);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, speed]);

  const path = useMemo(() => sampleOrbit(eccentricity, 160) ?? [], [eccentricity]);
  const state = orbitState(anomaly, eccentricity);
  const d = path.length
    ? `${path.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(4)} ${point.y.toFixed(4)}`).join(" ")} Z`
    : "";

  const reset = () => {
    setPlaying(false);
    setAnomaly(0.9);
    setEccentricity(0.55);
    setSpeed(1);
  };

  const velocity = state
    ? (() => {
        const length = Math.hypot(state.vx, state.vy) || 1;
        return { x: state.x + (state.vx / length) * 0.32, y: state.y + (state.vy / length) * 0.32 };
      })()
    : null;

  return (
    <ExperimentFrame
      frameRef={frameRef}
      title="A moving planet"
      objective="Calculus describes the motion at one instant. On an ellipse, that velocity is not constant."
      caption={caption}
      onReset={reset}
      readout={
        state ? (
          <>
            <span>Mean anomaly {formatNumber(state.meanAnomaly, 2)}</span>
            <span>Speed {formatNumber(state.speed, 2)}</span>
            <span>
              Position ({formatNumber(state.x)}, {formatNumber(state.y)})
            </span>
          </>
        ) : (
          <span>Choose an eccentricity below 1.</span>
        )
      }
      actions={
        <button type="button" className="talk-button" onClick={() => setPlaying((value) => !value)} aria-pressed={playing}>
          {playing ? "Pause" : "Play"}
        </button>
      }
      controls={
        <>
          <Slider label="Time" min={0} max={TAU} step={0.01} value={anomaly} onChange={setAnomaly} format={(value) => formatNumber(value, 2)} />
          <Slider label="Eccentricity" min={0} max={0.8} step={0.01} value={eccentricity} onChange={setEccentricity} format={(value) => formatNumber(value, 2)} />
          <Slider label="Animation speed" min={0.2} max={3} step={0.1} value={speed} onChange={setSpeed} format={(value) => `${formatNumber(value, 1)}×`} />
        </>
      }
      details={
        <details className="talk-details">
          <summary>Mathematical details</summary>
          <p>
            The curve solves Kepler’s equation, M = E − e sin E, with gravitational parameter 1. Speed follows from differentiating position with respect to time. Equal areas in equal times: the body is fastest at the near end.
          </p>
        </details>
      }
    >
      <svg className="talk-svg" viewBox="-1.9 -1.45 3.8 2.9" role="img" aria-label="Elliptical orbit with a velocity arrow">
        <g transform="scale(1,-1)">
          <path d={d} fill="none" stroke="#83B8C9" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          <circle cx={-eccentricity} cy="0" r="0.028" fill="#D9A066" />
          {state && velocity ? (
            <>
              <line
                x1={state.x - ((velocity.x - state.x) / 0.32) * 0.42}
                y1={state.y - ((velocity.y - state.y) / 0.32) * 0.42}
                x2={state.x + ((velocity.x - state.x) / 0.32) * 0.42}
                y2={state.y + ((velocity.y - state.y) / 0.32) * 0.42}
                stroke="rgba(232,237,242,0.45)"
                strokeWidth="1.25"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1={state.x}
                y1={state.y}
                x2={velocity.x}
                y2={velocity.y}
                stroke="#5EEAD4"
                strokeWidth="1.75"
                vectorEffect="non-scaling-stroke"
              />
              <circle cx={state.x} cy={state.y} r="0.04" fill="#E8EDF2" />
            </>
          ) : null}
        </g>
      </svg>
    </ExperimentFrame>
  );
}
