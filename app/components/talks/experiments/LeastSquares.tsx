"use client";

import { meanSquaredError, ordinaryLeastSquares, predict, type Line, type Point } from "@/lib/talks/math/regression";
import { sampleNoisyLine } from "@/lib/talks/math/random";
import { useEffect, useMemo, useRef, useState } from "react";

import { ExperimentFrame, Slider, formatNumber, usePrefersReducedMotion } from "../ui";

function mapX(x: number): number {
  return 10 + x * 80;
}

function mapY(y: number, min: number, max: number): number {
  const span = max - min || 1;
  return 58 - ((y - min) / span) * 48;
}

export function LeastSquaresExperiment({ caption }: { caption?: string }) {
  const reduced = usePrefersReducedMotion();
  const [seed, setSeed] = useState(4);
  const [noise, setNoise] = useState(0.18);
  const [slope, setSlope] = useState(0.35);
  const [intercept, setIntercept] = useState(0.55);
  const [showSquares, setShowSquares] = useState(true);
  const frame = useRef(0);

  const points = useMemo(
    () => sampleNoisyLine({ seed, count: 16, slope: 1.15, intercept: 0.12, noise }) ?? [],
    [seed, noise],
  );
  const line: Line = { slope, intercept };
  const error = meanSquaredError(points, line);
  const fit = ordinaryLeastSquares(points);
  const yValues = points.flatMap((point) => [point.y, predict(line, point.x)]);
  const yMin = Math.min(...yValues) - 0.15;
  const yMax = Math.max(...yValues) + 0.15;

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const animateTo = (target: Line) => {
    cancelAnimationFrame(frame.current);
    const start = { slope, intercept };
    const began = performance.now();
    const duration = reduced ? 0 : 800;
    const step = (now: number) => {
      const t = duration === 0 ? 1 : Math.min(1, (now - began) / duration);
      const eased = 1 - (1 - t) ** 3;
      setSlope(start.slope + (target.slope - start.slope) * eased);
      setIntercept(start.intercept + (target.intercept - start.intercept) * eased);
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  const reset = () => {
    cancelAnimationFrame(frame.current);
    setSeed(4);
    setNoise(0.18);
    setSlope(0.35);
    setIntercept(0.55);
    setShowSquares(true);
  };

  return (
    <ExperimentFrame
      title="Finding a line"
      objective="Move the line. The loss is the mean of the squared vertical gaps, computed from these points."
      caption={caption}
      onReset={reset}
      disclosure="The observations are a seeded sample around a hidden line, plus Gaussian noise. The optimal line is ordinary least squares on the points you see."
      readout={
        <>
          <span>Slope {formatNumber(slope)}</span>
          <span>Intercept {formatNumber(intercept)}</span>
          <span>Mean squared error {error === null ? "undefined" : formatNumber(error, 3)}</span>
        </>
      }
      actions={
        <>
          <button type="button" className="talk-button" onClick={() => fit && animateTo(fit)} disabled={!fit}>
            Fit the least-squares line
          </button>
          <button type="button" className="talk-button" onClick={() => setSeed((value) => value + 1)}>
            New observations
          </button>
          <button type="button" className="talk-button" aria-pressed={showSquares} onClick={() => setShowSquares((value) => !value)}>
            {showSquares ? "Hide squares" : "Show squares"}
          </button>
        </>
      }
      controls={
        <>
          <Slider label="Slope" min={-1.5} max={2.5} step={0.01} value={slope} onChange={setSlope} format={formatNumber} />
          <Slider label="Intercept" min={-0.4} max={1.4} step={0.01} value={intercept} onChange={setIntercept} format={formatNumber} />
          <Slider label="Noise" min={0} max={0.55} step={0.01} value={noise} onChange={setNoise} format={formatNumber} />
        </>
      }
    >
      <svg className="talk-svg" viewBox="0 0 100 68" role="img" aria-label="Scatter plot with residuals">
        <line x1="10" y1="58" x2="92" y2="58" stroke="rgba(232,237,242,0.28)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <line x1="10" y1="8" x2="10" y2="58" stroke="rgba(232,237,242,0.28)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <line
          x1={mapX(0)}
          y1={mapY(predict(line, 0), yMin, yMax)}
          x2={mapX(1)}
          y2={mapY(predict(line, 1), yMin, yMax)}
          stroke="#5EEAD4"
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
        />
        {points.map((point: Point) => {
          const x = mapX(point.x);
          const y = mapY(point.y, yMin, yMax);
          const yHat = mapY(predict(line, point.x), yMin, yMax);
          const side = Math.abs(y - yHat);
          return (
            <g key={`${point.x}-${point.y}`}>
              {showSquares ? (
                <rect
                  x={x}
                  y={Math.min(y, yHat)}
                  width={side}
                  height={side}
                  fill="rgba(217,160,102,0.16)"
                  stroke="#D9A066"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              ) : (
                <line x1={x} y1={y} x2={x} y2={yHat} stroke="#D9A066" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
              )}
              <circle cx={x} cy={y} r="1.5" fill="#E8EDF2" />
            </g>
          );
        })}
      </svg>
    </ExperimentFrame>
  );
}
