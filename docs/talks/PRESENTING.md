# Giving the talk

From the repository:

```bash
npm test
npm run dev
```

Open `http://127.0.0.1:3000/talks/on-the-shoulders-of-giants/present`.

## Keys

- Right, down, space, or page down: next beat, then next slide.
- Left, up, or page up: previous beat, then previous slide.
- Home and End: first and last slide.
- O: slide overview.
- F: full screen.
- P: presenter window, with notes, the next title, and the timer.
- ?: key help. Restart lives there, so it is harder to hit by accident.

Arrow keys do nothing while focus is on a slider, button, or anything inside an experiment. Click the slide background, or press the footer controls, to move the deck again. Swipe horizontally on the slide background. A swipe that starts on a control is ignored.

## At a venue

Load the presentation once while you still have a network, or run `npm run build` and `npm start` on the laptop you will present from. The experiments do not call an external model. Unreliable wifi can still block the first load of the Next.js page, so prefer a local production server if the venue network is doubtful.

Do not deploy this from a pull request or a script without an explicit go-ahead.

## A new publication

1. Add `lib/talks/publications/<slug>/` with acts, references, and an exported `Publication`.
2. Register it in `lib/talks/registry.ts`.
3. Reuse an experiment id when the mathematics already exists. Add a new id only with a pure function, a test, and one component under `app/components/talks/experiments`.
4. Keep slide text short. Put the spoken narrative in `notes`.
