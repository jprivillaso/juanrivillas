"use client";

import { concepts, neighborsOf, type Concept } from "@/lib/talks/data/embeddings";
import { useState } from "react";

import { ExperimentFrame, formatNumber } from "../ui";

const groups: Record<Concept["group"], string> = {
  people: "#D9A066",
  places: "#83B8C9",
  animals: "#5EEAD4",
  sky: "#E8EDF2",
  motion: "#C5D0DB",
  code: "#8FA0B3",
  food: "#D9A066",
};

export function EmbeddingsExperiment({ caption }: { caption?: string }) {
  const [selected, setSelected] = useState("dog");
  const [view, setView] = useState({ x: 0, y: 0, scale: 1 });
  const neighbors = neighborsOf(selected).slice(0, 4);
  const drag = useState<{ x: number; y: number } | null>(null);

  return (
    <ExperimentFrame
      title="A map of made-up meaning"
      objective="Select a word. Nearness in the list is cosine similarity of the feature vectors, not distance on this drawing."
      caption={caption}
      onReset={() => {
        setSelected("dog");
        setView({ x: 0, y: 0, scale: 1 });
      }}
      disclosure="Feature vectors are constructed illustrations. The picture is a separate layout, so two words can look close here and still be dissimilar in the vector used for the score."
      readout={
        <>
          <span>Selected {selected}</span>
          {neighbors.map((neighbor) => (
            <span key={neighbor.id}>
              {neighbor.id} {formatNumber(neighbor.similarity, 2)}
            </span>
          ))}
        </>
      }
      actions={
        <>
          <button type="button" className="talk-button" onClick={() => setView((v) => ({ ...v, scale: Math.min(2.4, v.scale * 1.2) }))}>
            Zoom in
          </button>
          <button type="button" className="talk-button" onClick={() => setView((v) => ({ ...v, scale: Math.max(0.7, v.scale / 1.2) }))}>
            Zoom out
          </button>
        </>
      }
    >
      <svg
        className="talk-svg"
        viewBox={`${-1.2 / view.scale + view.x} ${-1.2 / view.scale + view.y} ${2.4 / view.scale} ${2.4 / view.scale}`}
        role="img"
        aria-label="Hand-placed word map"
        onPointerDown={(event) => {
          drag[1]({ x: event.clientX, y: event.clientY });
        }}
        onPointerUp={() => drag[1](null)}
        onPointerLeave={() => drag[1](null)}
        onPointerMove={(event) => {
          const origin = drag[0];
          if (!origin) return;
          const dx = (event.clientX - origin.x) / 180;
          const dy = (event.clientY - origin.y) / 180;
          drag[1]({ x: event.clientX, y: event.clientY });
          setView((v) => ({ ...v, x: v.x - dx / v.scale, y: v.y - dy / v.scale }));
        }}
      >
        {concepts.map((concept) => (
          <g key={concept.id} onClick={() => setSelected(concept.id)} style={{ cursor: "pointer" }}>
            <circle
              cx={concept.x}
              cy={-concept.y}
              r={selected === concept.id ? 0.045 : 0.03}
              fill={groups[concept.group]}
              stroke={selected === concept.id ? "#E8EDF2" : "none"}
              strokeWidth="0.01"
            />
            <text x={concept.x + 0.04} y={-concept.y} fontSize={0.045}>
              {concept.label}
            </text>
          </g>
        ))}
      </svg>
    </ExperimentFrame>
  );
}
