"use client";

import { imagenet2012, milestones, threads } from "@/lib/talks/history";
import { useState } from "react";

const ink: Record<string, string> = {
  mathematics: "var(--talk-math)",
  uncertainty: "var(--talk-science)",
  learning: "var(--talk-history)",
  language: "var(--talk-text)",
  machines: "var(--talk-muted)",
};

export function TimelineDiagram() {
  const [thread, setThread] = useState<string>("all");
  const visible = milestones.filter((item) => thread === "all" || item.thread === thread);
  return (
    <div className="talk-diagram" style={{ padding: "1rem" }}>
      <p className="talk-disclosure">Threads overlap. This is not a ladder, and it is not a claim that the ending was inevitable.</p>
      <div className="talk-button-row">
        <button type="button" className="talk-button" aria-pressed={thread === "all"} onClick={() => setThread("all")}>
          All
        </button>
        {threads.map((item) => (
          <button key={item.id} type="button" className="talk-button" aria-pressed={thread === item.id} onClick={() => setThread(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <ol style={{ listStyle: "none", margin: "1rem 0 0", padding: 0 }}>
        {visible.map((item) => (
          <li key={item.id} style={{ display: "grid", gridTemplateColumns: "6.5rem 1fr", gap: "0.8rem", padding: "0.7rem 0", borderTop: "1px solid var(--talk-line)" }}>
            <span className="font-meta" style={{ color: ink[item.thread], fontSize: "0.78rem" }}>
              {item.year}
            </span>
            <span>
              <strong style={{ fontWeight: 500 }}>{item.title}</strong>
              <span style={{ display: "block", color: "var(--talk-muted)", marginTop: "0.2rem" }}>{item.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ParadigmDiagram() {
  return (
    <div className="talk-comparison" style={{ maxWidth: "none" }}>
      <div>
        <h3>Programming</h3>
        <ul>
          <li>Data</li>
          <li>Rules</li>
          <li>Answers</li>
        </ul>
      </div>
      <div>
        <h3>Supervised learning</h3>
        <ul>
          <li>Data</li>
          <li>Expected answers</li>
          <li>A learned model</li>
        </ul>
      </div>
    </div>
  );
}

export function AlexNetDiagram() {
  const max = Math.max(imagenet2012.alexNet, imagenet2012.runnerUp);
  const qualifier = imagenet2012.approximate ? "about " : "";
  return (
    <svg className="talk-svg" viewBox="0 0 360 180" role="img" aria-label="ImageNet 2012 top-5 error comparison">
      {[
        { label: "AlexNet", value: imagenet2012.alexNet, x: 70 },
        { label: "Runner-up", value: imagenet2012.runnerUp, x: 200 },
      ].map((bar) => (
        <g key={bar.label}>
          <rect x={bar.x} y={140 - (bar.value / max) * 100} width="48" height={(bar.value / max) * 100} fill={bar.label === "AlexNet" ? "#5EEAD4" : "#83B8C9"} />
          <text x={bar.x} y="158">
            {bar.label}
          </text>
          <text x={bar.x} y={132 - (bar.value / max) * 100}>
            {qualifier}
            {bar.value}%
          </text>
        </g>
      ))}
      <text x="16" y="18">
        ILSVRC 2012 top-5 error. Lower is better.
      </text>
    </svg>
  );
}

const disciplines = [
  "Calculus",
  "Linear algebra",
  "Probability",
  "Statistics",
  "Optimization",
  "Neuroscience",
  "Information",
  "Computer science",
  "Linguistics",
  "Hardware",
  "Distributed systems",
];

export function ConvergenceDiagram() {
  const radius = 90;
  return (
    <svg className="talk-svg" viewBox="0 0 280 280" role="img" aria-label="Disciplines connected to language models">
      {disciplines.map((label, index) => {
        const angle = (index / disciplines.length) * Math.PI * 2 - Math.PI / 2;
        const x = 140 + Math.cos(angle) * radius;
        const y = 140 + Math.sin(angle) * radius;
        return (
          <g key={label}>
            <line x1="140" y1="140" x2={x} y2={y} stroke="rgba(232,237,242,0.25)" />
            <circle cx={x} cy={y} r="3" fill={index % 2 ? "#5EEAD4" : "#D9A066"} />
            <text x={x + (x > 140 ? 6 : -6)} y={y + 3} textAnchor={x > 140 ? "start" : "end"}>
              {label}
            </text>
          </g>
        );
      })}
      <circle cx="140" cy="140" r="28" fill="#101820" stroke="#E8EDF2" />
      <text x="140" y="144" textAnchor="middle">
        Models
      </text>
    </svg>
  );
}
