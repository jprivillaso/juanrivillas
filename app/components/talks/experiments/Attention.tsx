"use client";

import { scaledDotProductAttention } from "@/lib/talks/math/attention";
import { useMemo, useState } from "react";

import { ExperimentFrame, formatNumber } from "../ui";

const tokens = [
  { id: "sat", q: [0.2, 0.1], k: [0.2, 0.0], v: [0.1, 0.0] },
  { id: "by", q: [0.1, 0.3], k: [0.1, 0.2], v: [0.0, 0.2] },
  { id: "the", q: [0.2, 0.2], k: [0.15, 0.25], v: [0.2, 0.1] },
  { id: "river", q: [0.5, 0.8], k: [0.95, 0.15], v: [0.1, 1] },
  { id: "bank", q: [1, 0.05], k: [0.25, 0.4], v: [0.7, 0.3] },
];

const sentences = [
  {
    text: "I deposited the money at the bank",
    focus: "bank",
    hints: ["deposited", "money"],
    note: "Illustrative emphasis, not a model attention map.",
  },
  {
    text: "We walked along the river bank",
    focus: "bank",
    hints: ["river"],
    note: "Illustrative emphasis, not a model attention map.",
  },
];

export function AttentionExperiment({ caption, variant = "sentences" }: { caption?: string; variant?: string }) {
  const [mode, setMode] = useState(variant === "math" ? "math" : "sentences");
  const [query, setQuery] = useState(tokens.length - 1);
  const [causal, setCausal] = useState(true);
  const result = useMemo(
    () =>
      scaledDotProductAttention(
        tokens.map((token) => token.q),
        tokens.map((token) => token.k),
        tokens.map((token) => token.v),
        causal,
      ),
    [causal],
  );
  const row = result?.weights[query] ?? [];

  return (
    <ExperimentFrame
      title={mode === "sentences" ? "Which bank?" : "Scaled dot-product attention"}
      objective={
        mode === "sentences"
          ? "The same word leans on different context. The highlights below are drawn by hand."
          : "Pick a query token. The matrix is softmax of QK transpose, divided by the square root of the key width."
      }
      caption={caption}
      onReset={() => {
        setMode(variant === "math" ? "math" : "sentences");
        setQuery(tokens.length - 1);
        setCausal(true);
      }}
      disclosure="Query, key, and value vectors on the calculation tab were chosen for this lesson. They are not extracted from a trained Transformer."
      readout={
        mode === "math" && result ? (
          <>
            <span>Query {tokens[query].id}</span>
            {tokens.map((token, index) => (
              <span key={token.id}>
                {token.id} {formatNumber(row[index] ?? 0, 2)}
              </span>
            ))}
          </>
        ) : (
          <span>Sentence view uses designed highlights. Switch to the calculation for real softmax weights.</span>
        )
      }
      actions={
        <>
          <button type="button" className="talk-button" onClick={() => setMode((value) => (value === "sentences" ? "math" : "sentences"))}>
            {mode === "sentences" ? "Show the calculation" : "Show the sentences"}
          </button>
          {mode === "math" ? (
            <button type="button" className="talk-button" aria-pressed={causal} onClick={() => setCausal((value) => !value)}>
              Causal mask {causal ? "on" : "off"}
            </button>
          ) : null}
        </>
      }
      controls={
        mode === "math" ? (
          <div className="talk-button-row">
            {tokens.map((token, index) => (
              <button key={token.id} type="button" className="talk-button" aria-pressed={index === query} onClick={() => setQuery(index)}>
                {token.id}
              </button>
            ))}
          </div>
        ) : null
      }
    >
      {mode === "sentences" ? (
        <div style={{ padding: "1.2rem 1rem 1.4rem" }}>
          {sentences.map((sentence) => (
            <p key={sentence.text} style={{ margin: "0 0 0.8rem", fontSize: "1.15rem", lineHeight: 1.5 }}>
              {sentence.text.split(" ").map((word) => {
                const clean = word.toLowerCase();
                const hint = sentence.hints.includes(clean);
                const focus = clean === sentence.focus;
                return (
                  <span
                    key={word}
                    style={{
                      marginRight: "0.35rem",
                      borderBottom: hint || focus ? "2px solid" : undefined,
                      borderColor: focus ? "#D9A066" : "#5EEAD4",
                      color: hint || focus ? "#E8EDF2" : "#C5D0DB",
                    }}
                  >
                    {word}
                  </span>
                );
              })}
            </p>
          ))}
          <p className="talk-disclosure">Underlines are a teaching sketch. They are not attention weights.</p>
        </div>
      ) : (
        <svg className="talk-svg" viewBox="0 0 360 180" role="img" aria-label="Attention weight matrix">
          {result
            ? tokens.map((token, rowIndex) =>
                tokens.map((column, columnIndex) => {
                  const weight = result.weights[rowIndex][columnIndex];
                  return (
                    <g key={`${token.id}-${column.id}`}>
                      <rect
                        x={70 + columnIndex * 52}
                        y={24 + rowIndex * 28}
                        width="46"
                        height="22"
                        fill="#5EEAD4"
                        opacity={0.15 + weight * 0.85}
                      />
                      <text x={74 + columnIndex * 52} y={40 + rowIndex * 28}>
                        {formatNumber(weight, 2)}
                      </text>
                    </g>
                  );
                }),
              )
            : null}
          {tokens.map((token, index) => (
            <text key={token.id} x="8" y={40 + index * 28}>
              {token.id}
            </text>
          ))}
        </svg>
      )}
    </ExperimentFrame>
  );
}
