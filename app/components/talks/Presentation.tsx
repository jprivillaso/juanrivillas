"use client";

import { deckOf, flattenSlides, revealCount } from "@/lib/talks/publication";
import {
  indexFromHash,
  initialPresentation,
  keyToIntent,
  presentationReducer,
  type PresentationAction,
  type PresentationState,
} from "@/lib/talks/presentation";
import type { Publication } from "@/lib/talks/types";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

import { BlockView } from "./BlockView";

function formatClock(seconds: number): string {
  const whole = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(whole / 60);
  const rest = whole % 60;
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

export function Presentation({
  publication,
  presenter = false,
}: {
  publication: Publication;
  presenter?: boolean;
}) {
  const slides = useMemo(() => flattenSlides(publication), [publication]);
  const deck = useMemo(() => deckOf(publication), [publication]);
  const [state, setState] = useState<PresentationState>(() => initialPresentation(0));
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());
  const [helpOpen, setHelpOpen] = useState(false);
  const helpRef = useRef<HTMLDialogElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  const dispatch = useCallback(
    (action: PresentationAction) => {
      setState((current) => presentationReducer(current, action, deck));
    },
    [deck],
  );

  const command = useCallback(
    (action: PresentationAction) => {
      if (presenter) {
        const channel = new BroadcastChannel(`talk:${publication.slug}`);
        channel.postMessage({
          type: "command",
          action: action.type,
          index: action.type === "goto" ? action.index : undefined,
        });
        channel.close();
      }
      dispatch(action);
    },
    [dispatch, presenter, publication.slug],
  );

  useEffect(() => {
    const index = indexFromHash(window.location.hash, slides.map((item) => item.slide.id));
    if (index > 0) setState(initialPresentation(index));
  }, [slides]);

  useEffect(() => {
    const slide = slides[state.index];
    if (!slide || presenter) return;
    const next = `#${slide.slide.id}`;
    if (window.location.hash !== next) {
      history.replaceState(null, "", next);
    }
  }, [state.index, slides, presenter]);

  useEffect(() => {
    const channel = new BroadcastChannel(`talk:${publication.slug}`);
    if (!presenter) {
      channel.postMessage({ type: "state", index: state.index, reveal: state.reveal, startedAt });
    }
    channel.onmessage = (event: MessageEvent) => {
      const message = event.data as { type: string; index?: number; reveal?: number; startedAt?: number; action?: PresentationAction["type"] };
      if (!presenter && message.type === "command" && message.action) {
        if (message.action === "goto" && typeof message.index === "number") dispatch({ type: "goto", index: message.index });
        else if (message.action !== "goto") dispatch({ type: message.action });
      }
      if (presenter && message.type === "state" && typeof message.index === "number" && typeof message.reveal === "number") {
        setState({ index: message.index, reveal: message.reveal, overview: false });
        if (typeof message.startedAt === "number") setStartedAt(message.startedAt);
      }
    };
    return () => channel.close();
  }, [dispatch, presenter, publication.slug, startedAt, state.index, state.reveal]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      const interactive = target instanceof Element && Boolean(target.closest("input, textarea, select, button, a, [contenteditable='true'], [data-experiment]"));
      const intent = keyToIntent(event.key, { meta: event.metaKey, ctrl: event.ctrlKey, alt: event.altKey }, interactive);
      if (!intent) return;
      if (intent === "help") {
        setHelpOpen(true);
        helpRef.current?.showModal();
        return;
      }
      if (intent === "escape") {
        if (stateRef.current.overview) dispatch({ type: "overview" });
        else if (document.fullscreenElement) void document.exitFullscreen();
        return;
      }
      if (intent === "fullscreen") {
        const node = rootRef.current;
        if (!node) return;
        if (document.fullscreenElement) void document.exitFullscreen();
        else void node.requestFullscreen();
        return;
      }
      if (intent === "presenter") {
        window.open(`/talks/${publication.slug}/present?view=presenter`, "presenter", "width=1200,height=800");
        return;
      }
      event.preventDefault();
      command(intent);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [command, publication.slug]);

  const current = slides[state.index];
  const upcoming = slides[state.index + 1];
  const elapsed = (now - startedAt) / 1000;
  if (!current) return null;

  const visibleBlocks = current.slide.blocks.filter((block) => (block.reveal ?? 0) <= state.reveal);

  const touch = useRef<{ x: number; y: number } | null>(null);

  if (presenter) {
    return (
      <div className="talk-presenter" ref={rootRef} style={themeOf(publication)}>
        <aside>
          <p className="talk-kicker">Presenter</p>
          <p className="talk-timer">{formatClock(elapsed)}</p>
          <p className="font-meta">
            {current.number} / {slides.length}
          </p>
          <div className="talk-button-row">
            <button type="button" className="talk-button" onClick={() => command({ type: "prev" })}>
              Previous
            </button>
            <button type="button" className="talk-button" onClick={() => command({ type: "next" })}>
              Next
            </button>
          </div>
        </aside>
        <section>
          <p className="talk-kicker">{current.slide.kicker}</p>
          <h1 className="font-editorial" style={{ fontSize: "2.4rem", fontWeight: 450, margin: "0.4rem 0 1rem" }}>
            {current.slide.title}
          </h1>
          <div className="talk-notes">{current.slide.notes}</div>
        </section>
        <aside>
          <p className="talk-kicker">Next</p>
          <h2 className="font-editorial" style={{ fontSize: "1.6rem", fontWeight: 450 }}>
            {upcoming ? upcoming.slide.title : "End"}
          </h2>
          <p className="talk-disclosure">Navigation stays in sync with the audience window. Experiment state stays on the projector.</p>
          <Link href={`/talks/${publication.slug}`}>Exit</Link>
        </aside>
      </div>
    );
  }

  return (
    <div
      className="talk-present"
      ref={rootRef}
      style={themeOf(publication)}
      onPointerDown={(event) => {
        if (event.target instanceof Element && event.target.closest("[data-experiment], button, a, input")) return;
        touch.current = { x: event.clientX, y: event.clientY };
      }}
      onPointerUp={(event) => {
        const start = touch.current;
        touch.current = null;
        if (!start) return;
        const dx = event.clientX - start.x;
        if (Math.abs(dx) < 60) return;
        command({ type: dx < 0 ? "next" : "prev" });
      }}
    >
      <div className="talk-present-scroll">
        {state.overview ? (
          <div className="talk-overview">
            {slides.map((item, index) => (
              <button key={item.slide.id} type="button" aria-current={index === state.index ? "true" : undefined} onClick={() => command({ type: "goto", index })}>
                <span className="font-meta">
                  {item.number} {item.slide.kicker}
                </span>
                <strong style={{ display: "block", marginTop: "0.4rem" }}>{item.slide.title}</strong>
              </button>
            ))}
          </div>
        ) : (
          <section className="talk-stage talk-slide" aria-labelledby="slide-title" id={current.slide.id}>
            {current.slide.kicker ? <p className="talk-kicker">{current.slide.kicker}</p> : null}
            <h2 id="slide-title">{current.slide.title}</h2>
            {visibleBlocks.map((block, index) => (
              <BlockView key={`${current.slide.id}-${index}`} block={block} mode="slide" />
            ))}
          </section>
        )}
      </div>
      <footer className="talk-present-bar">
        <span>
          {current.number} / {slides.length}
          {revealCount(current.slide) > 0 ? ` · ${state.reveal}/${revealCount(current.slide)}` : ""}
        </span>
        <span>{formatClock(elapsed)}</span>
        <span className="talk-button-row" style={{ marginTop: 0 }}>
          <button type="button" className="talk-button" onClick={() => command({ type: "prev" })}>
            Prev
          </button>
          <button type="button" className="talk-button" onClick={() => command({ type: "overview" })}>
            Overview
          </button>
          <button type="button" className="talk-button" onClick={() => command({ type: "next" })}>
            Next
          </button>
          <button
            type="button"
            className="talk-button"
            onClick={() => {
              const node = rootRef.current;
              if (!node) return;
              if (document.fullscreenElement) void document.exitFullscreen();
              else void node.requestFullscreen();
            }}
          >
            Full screen
          </button>
          <button
            type="button"
            className="talk-button"
            onClick={() => window.open(`/talks/${publication.slug}/present?view=presenter`, "presenter", "width=1200,height=800")}
          >
            Notes
          </button>
          <Link className="talk-button" href={`/talks/${publication.slug}`}>
            Exit
          </Link>
        </span>
      </footer>
      <dialog className="talk-dialog" ref={helpRef} onClose={() => setHelpOpen(false)}>
        {helpOpen ? (
          <>
            <h2 className="font-editorial" style={{ fontWeight: 450 }}>
              Keys
            </h2>
            <p>Arrows, space, page up and page down move the talk. Home and End jump. O is the overview. F is full screen. P opens notes. Keys do nothing while a control inside an experiment is focused.</p>
            <button
              type="button"
              className="talk-button"
              onClick={() => {
                setStartedAt(Date.now());
                command({ type: "restart" });
                helpRef.current?.close();
              }}
            >
              Restart
            </button>
          </>
        ) : null}
      </dialog>
    </div>
  );
}

function themeOf(publication: Publication): CSSProperties {
  return {
    ["--talk-math" as string]: publication.theme.accent,
    ["--talk-science" as string]: publication.theme.science,
    ["--talk-history" as string]: publication.theme.history,
  };
}
