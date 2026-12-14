export interface DeckSlide {
  id: string;
  /** Number of extra beats after the initial view. 0 means the slide is complete at once. */
  reveals: number;
}

export interface PresentationState {
  index: number;
  reveal: number;
  overview: boolean;
}

export type PresentationAction =
  | { type: "next" }
  | { type: "prev" }
  | { type: "home" }
  | { type: "end" }
  | { type: "goto"; index: number }
  | { type: "overview" }
  | { type: "restart" };

export function initialPresentation(index = 0): PresentationState {
  return { index, reveal: 0, overview: false };
}

export function presentationReducer(
  state: PresentationState,
  action: PresentationAction,
  slides: readonly DeckSlide[],
): PresentationState {
  if (slides.length === 0) return { index: 0, reveal: 0, overview: false };
  const last = slides.length - 1;
  const clamp = (index: number) => Math.min(last, Math.max(0, index));

  switch (action.type) {
    case "overview":
      return { ...state, overview: !state.overview };
    case "restart":
    case "home":
      return initialPresentation(0);
    case "end":
      return { index: last, reveal: slides[last].reveals, overview: false };
    case "goto":
      return { index: clamp(action.index), reveal: 0, overview: false };
    case "next": {
      if (state.overview) return state;
      const max = slides[state.index]?.reveals ?? 0;
      if (state.reveal < max) return { ...state, reveal: state.reveal + 1 };
      if (state.index >= last) return state;
      return { ...state, index: state.index + 1, reveal: 0 };
    }
    case "prev": {
      if (state.overview) return state;
      if (state.reveal > 0) return { ...state, reveal: state.reveal - 1 };
      if (state.index <= 0) return state;
      const index = state.index - 1;
      return { ...state, index, reveal: slides[index].reveals };
    }
  }
}

export type KeyIntent = PresentationAction | "fullscreen" | "presenter" | "help" | "escape";

export function keyToIntent(
  key: string,
  modifiers: { meta?: boolean; ctrl?: boolean; alt?: boolean } = {},
  interactive = false,
): KeyIntent | null {
  if (modifiers.meta || modifiers.ctrl || modifiers.alt) return null;
  if (interactive) return null;
  switch (key) {
    case "ArrowRight":
    case "ArrowDown":
    case "PageDown":
    case " ":
    case "Spacebar":
      return { type: "next" };
    case "ArrowLeft":
    case "ArrowUp":
    case "PageUp":
      return { type: "prev" };
    case "Home":
      return { type: "home" };
    case "End":
      return { type: "end" };
    case "o":
    case "O":
      return { type: "overview" };
    case "f":
    case "F":
      return "fullscreen";
    case "p":
    case "P":
      return "presenter";
    case "?":
      return "help";
    case "Escape":
      return "escape";
    default:
      return null;
  }
}

export function indexFromHash(hash: string, ids: readonly string[]): number {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  const index = ids.indexOf(id);
  return index >= 0 ? index : 0;
}

export function shouldAnimate(input: {
  reducedMotion: boolean;
  inView: boolean;
  documentHidden: boolean;
}): boolean {
  return !input.reducedMotion && input.inView && !input.documentHidden;
}
