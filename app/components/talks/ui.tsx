"use client";

import { shouldAnimate } from "@/lib/talks/presentation";
import {
  useEffect,
  useId,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}

export function useAnimationGate(ref: RefObject<HTMLElement | null>, enabled: boolean): boolean {
  const [inView, setInView] = useState(false);
  const [hidden, setHidden] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const onHide = () => setHidden(document.hidden);
    onHide();
    document.addEventListener("visibilitychange", onHide);
    const node = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "160px" },
    );
    if (node) observer.observe(node);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      observer.disconnect();
    };
  }, [ref]);

  return shouldAnimate({ reducedMotion: reduced, inView, documentHidden: hidden }) && enabled;
}

export function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  format?: (value: number) => string;
}) {
  const id = useId();
  return (
    <label className="talk-slider" htmlFor={id}>
      <span>{label}</span>
      <span>{format ? format(value) : value}</span>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

export function ExperimentFrame({
  frameRef,
  kicker = "Experiment",
  title,
  objective,
  children,
  controls,
  actions,
  readout,
  caption,
  disclosure,
  details,
  onReset,
}: {
  frameRef?: RefObject<HTMLElement | null>;
  kicker?: string;
  title: string;
  objective: string;
  children: ReactNode;
  controls?: ReactNode;
  actions?: ReactNode;
  readout?: ReactNode;
  caption?: string;
  disclosure?: string;
  details?: ReactNode;
  onReset: () => void;
}) {
  return (
    <figure ref={frameRef} className="talk-experiment" data-experiment="">
      <p className="talk-kicker">{kicker}</p>
      <h3>{title}</h3>
      <p className="talk-objective">{objective}</p>
      <div className="talk-stage-plot">{children}</div>
      {readout ? (
        <div className="talk-readout" aria-live="polite">
          {readout}
        </div>
      ) : null}
      {controls ? <div className="talk-controls">{controls}</div> : null}
      {actions ? <div className="talk-button-row">{actions}</div> : null}
      <div className="talk-button-row">
        <button type="button" className="talk-button" onClick={onReset}>
          Reset
        </button>
      </div>
      {disclosure ? <p className="talk-disclosure">{disclosure}</p> : null}
      {caption ? <p className="talk-caption">{caption}</p> : null}
      {details}
    </figure>
  );
}

export function formatNumber(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return "undefined";
  return value.toFixed(digits);
}
