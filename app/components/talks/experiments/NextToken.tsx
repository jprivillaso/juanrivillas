"use client";

import { choicesFor, skyExample } from "@/lib/talks/data/next-token";
import { argmax, distributionFromLogits, sampleIndex } from "@/lib/talks/math/sampling";
import { mulberry32 } from "@/lib/talks/math/random";
import { useMemo, useState } from "react";

import { ExperimentFrame, Slider, formatNumber } from "../ui";

export function NextTokenExperiment({ caption }: { caption?: string }) {
  const [temperature, setTemperature] = useState(1);
  const [topK, setTopK] = useState(0);
  const [topP, setTopP] = useState(1);
  const [advanced, setAdvanced] = useState(false);
  const [generated, setGenerated] = useState<string[]>([]);
  const [seed, setSeed] = useState(1);
  const choices = choicesFor(skyExample, generated);
  const logits = choices?.map((choice) => choice.logit) ?? [];
  const probabilities = useMemo(
    () =>
      choices
        ? distributionFromLogits(logits, {
            temperature,
            topK: topK >= 1 ? topK : undefined,
            topP: topP < 1 ? topP : undefined,
          })
        : null,
    [choices, logits, temperature, topK, topP],
  );

  const take = (index: number) => {
    if (!choices || index < 0 || index >= choices.length) return;
    setGenerated((current) => [...current, choices[index].token]);
  };

  return (
    <ExperimentFrame
      title="What comes next"
      objective="These bars are a softmax over example logits. Temperature, top-k, top-p, and sampling are real. The logits are not."
      caption={caption}
      onReset={() => {
        setTemperature(1);
        setTopK(0);
        setTopP(1);
        setGenerated([]);
        setSeed(1);
        setAdvanced(false);
      }}
      disclosure={skyExample.disclosure}
      readout={
        probabilities ? (
          <>
            {choices?.map((choice, index) => (
              <span key={choice.token}>
                {choice.token} {formatNumber((probabilities[index] ?? 0) * 100, 1)}%
              </span>
            ))}
          </>
        ) : (
          <span>{choices ? "The distribution is undefined for these settings." : "This example ends here."}</span>
        )
      }
      actions={
        <>
          <button
            type="button"
            className="talk-button"
            disabled={!probabilities || !choices}
            onClick={() => probabilities && take(argmax(probabilities))}
          >
            Most probable
          </button>
          <button
            type="button"
            className="talk-button"
            disabled={!probabilities}
            onClick={() => {
              if (!probabilities) return;
              const random = mulberry32(seed);
              const index = sampleIndex(probabilities, random);
              setSeed((value) => value + 1);
              if (index !== null) take(index);
            }}
          >
            Sample
          </button>
          <button type="button" className="talk-button" aria-pressed={advanced} onClick={() => setAdvanced((value) => !value)}>
            {advanced ? "Hide advanced" : "Top-k and top-p"}
          </button>
        </>
      }
      controls={
        <>
          <Slider label="Temperature" min={0.2} max={3} step={0.05} value={temperature} onChange={setTemperature} format={formatNumber} />
          {advanced ? (
            <>
              <Slider label="Top-k (0 is off)" min={0} max={choices?.length ?? 5} step={1} value={topK} onChange={setTopK} format={(value) => String(value)} />
              <Slider label="Top-p" min={0.2} max={1} step={0.05} value={topP} onChange={setTopP} format={formatNumber} />
            </>
          ) : null}
        </>
      }
    >
      <div style={{ padding: "1rem 1rem 0.4rem" }}>
        <p style={{ margin: 0, fontFamily: "var(--font-newsreader), Georgia, serif", fontSize: "1.8rem" }}>
          {skyExample.prompt} {generated.join(" ")}
        </p>
      </div>
      <svg className="talk-svg" viewBox="0 0 360 120" role="img" aria-label="Next-token probabilities">
        {choices && probabilities
          ? choices.map((choice, index) => (
              <g key={choice.token} onClick={() => take(index)} style={{ cursor: "pointer" }}>
                <rect x={20 + index * 66} y={90 - probabilities[index] * 70} width="36" height={probabilities[index] * 70} fill="#5EEAD4" />
                <text x={20 + index * 66} y="108">
                  {choice.token}
                </text>
              </g>
            ))
          : (
            <text x="20" y="60">
              End of the example.
            </text>
          )}
      </svg>
    </ExperimentFrame>
  );
}
