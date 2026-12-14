"use client";

import { orbitState, sampleOrbit } from "@/lib/talks/math/orbit";
import { useEffect, useMemo, useRef } from "react";

import { useAnimationGate, usePrefersReducedMotion } from "./ui";

const bodies = [
  { eccentricity: 0.12, radius: 0.92, phase: 0.4, period: 52, color: "#83B8C9" },
  { eccentricity: 0.38, radius: 0.74, period: 36, phase: 1.7, color: "#5EEAD4" },
  { eccentricity: 0.55, radius: 0.56, period: 28, phase: 2.4, color: "#D9A066" },
  { eccentricity: 0.22, radius: 0.4, period: 18, phase: 0.2, color: "#E8EDF2" },
];

export function HeroField() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const running = useAnimationGate(ref, !reduced);
  const group = useRef<SVGGElement>(null);

  const paths = useMemo(
    () =>
      bodies.map((body) => {
        const points = sampleOrbit(body.eccentricity, 120, body.radius) ?? [];
        return points
          .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(3)} ${point.y.toFixed(3)}`)
          .join(" ");
      }),
    [],
  );

  useEffect(() => {
    const node = group.current;
    if (!node) return;
    const circles = [...node.querySelectorAll<SVGCircleElement>("[data-body]")];
    const draw = (time: number) => {
      circles.forEach((circle, index) => {
        const body = bodies[index];
        const mean = body.phase + (running ? time / 1000 / body.period : 0.8) * Math.PI * 2;
        const state = orbitState(mean, body.eccentricity, body.radius);
        if (!state) return;
        circle.setAttribute("cx", state.x.toFixed(3));
        circle.setAttribute("cy", state.y.toFixed(3));
      });
    };
    draw(0);
    if (!running) return;
    let frame = 0;
    const tick = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);

  return (
    <div ref={ref} className="talk-hero-field" aria-hidden="true">
      <svg className="talk-svg" viewBox="-1.15 -1.05 2.3 2.1" style={{ height: "100%" }}>
        <g transform="scale(1,-1)">
          {paths.map((d, index) => (
            <path key={index} d={d} fill="none" stroke={bodies[index].color} strokeWidth="0.006" opacity="0.7" />
          ))}
          <g ref={group}>
            {bodies.map((body, index) => (
              <circle key={index} data-body="" r="0.018" fill={body.color} cx="0" cy="0" />
            ))}
          </g>
          <circle r="0.012" fill="#E8EDF2" />
        </g>
      </svg>
    </div>
  );
}
