"use client";

import type { Block } from "@/lib/talks/types";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ComponentType } from "react";

import { AlexNetDiagram, ConvergenceDiagram, ParadigmDiagram, TimelineDiagram } from "./diagrams";
import { Equation } from "./Equation";

const loading = () => <p className="talk-disclosure">Loading the experiment…</p>;

const experiments: Record<string, ComponentType<{ caption?: string; variant?: string }>> = {
  orbit: dynamic(() => import("./experiments/Orbit").then((module) => module.OrbitExperiment), { ssr: false, loading }),
  "least-squares": dynamic(() => import("./experiments/LeastSquares").then((module) => module.LeastSquaresExperiment), { ssr: false, loading }),
  bayes: dynamic(() => import("./experiments/Bayes").then((module) => module.BayesExperiment), { ssr: false, loading }),
  "object-vector": dynamic(() => import("./experiments/ObjectVector").then((module) => module.ObjectVectorExperiment), { ssr: false, loading }),
  perceptron: dynamic(() => import("./experiments/Perceptron").then((module) => module.PerceptronExperiment), { ssr: false, loading }),
  xor: dynamic(() => import("./experiments/Xor").then((module) => module.XorExperiment), { ssr: false, loading }),
  "gradient-descent": dynamic(() => import("./experiments/GradientDescent").then((module) => module.GradientExperiment), { ssr: false, loading }),
  backprop: dynamic(() => import("./experiments/Backprop").then((module) => module.BackpropExperiment), { ssr: false, loading }),
  embeddings: dynamic(() => import("./experiments/Embeddings").then((module) => module.EmbeddingsExperiment), { ssr: false, loading }),
  "vector-arithmetic": dynamic(() => import("./experiments/VectorArithmetic").then((module) => module.VectorArithmeticExperiment), { ssr: false, loading }),
  cosine: dynamic(() => import("./experiments/Cosine").then((module) => module.CosineExperiment), { ssr: false, loading }),
  attention: dynamic(() => import("./experiments/Attention").then((module) => module.AttentionExperiment), { ssr: false, loading }),
  "next-token": dynamic(() => import("./experiments/NextToken").then((module) => module.NextTokenExperiment), { ssr: false, loading }),
};

function LazyExperiment({ id, caption, variant, mode }: { id: string; caption?: string; variant?: string; mode: "essay" | "slide" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(mode === "slide");
  useEffect(() => {
    if (mode === "slide") return;
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setReady(true);
      },
      { rootMargin: "480px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [mode]);
  const Experiment = experiments[id];
  return (
    <div ref={ref}>
      {ready && Experiment ? <Experiment caption={caption} variant={variant} /> : <p className="talk-disclosure">The experiment loads as you reach it. It runs locally.</p>}
    </div>
  );
}

export function BlockView({
  block,
  mode,
  cites,
}: {
  block: Block;
  mode: "essay" | "slide";
  cites?: Record<string, number>;
}) {
  if (mode === "slide" && (block.type === "prose" || block.type === "details")) return null;
  switch (block.type) {
    case "prose":
      return (
        <div className="talk-prose">
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph.text}>
              {paragraph.text}{" "}
              {paragraph.cites?.map((cite, index) => (
                <a key={cite} className="talk-cite" href={`#ref-${cite}`}>
                  {index > 0 ? "," : ""}
                  {cites?.[cite] ?? ""}
                </a>
              ))}
            </p>
          ))}
        </div>
      );
    case "line":
      return <p className={mode === "slide" ? "talk-line" : "talk-prose"}>{block.text}</p>;
    case "quote":
      return (
        <blockquote className="talk-quote">
          {block.text}
          <footer>{block.attribution}</footer>
        </blockquote>
      );
    case "equation":
      return <Equation latex={block.latex} caption={block.caption} />;
    case "callout":
      return (
        <aside className="talk-callout">
          <strong>{block.title}</strong>
          <p>{block.text}</p>
        </aside>
      );
    case "bullets":
      return (
        <ul className="talk-prose">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "comparison":
      return (
        <div className="talk-comparison">
          <div>
            <h3>{block.leftTitle}</h3>
            <ul>
              {block.left.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{block.rightTitle}</h3>
            <ul>
              {block.right.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      );
    case "experiment":
      return <LazyExperiment id={block.id} caption={block.caption} variant={block.variant} mode={mode} />;
    case "diagram":
      if (block.id === "paradigm") return <ParadigmDiagram />;
      if (block.id === "alexnet") return <div className="talk-diagram"><AlexNetDiagram /></div>;
      if (block.id === "timeline") return <TimelineDiagram />;
      return <div className="talk-diagram"><ConvergenceDiagram /></div>;
    case "details":
      return (
        <details className="talk-details">
          <summary>{block.title}</summary>
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </details>
      );
    default:
      return null;
  }
}
