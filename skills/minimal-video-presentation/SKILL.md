---
name: minimal-video-presentation
description: Turn supplied data or a short narrative into monochrome dot-and-line motion presentations with kinetic typography using ft-motion. Use for data explainers, animated comparisons, abstract diagram sequences, and revisions to this visual style; not for live-action video or ordinary slide decks.
---

# Minimal Video Presentation

Produce a readable, designed motion presentation in **ft-motion**. Default palette: white canvas, Charcoal Ink `#18181B`, secondary `#71717A`; use Geist, Satoshi or Outfit with deliberate weight and scale contrast. Keep a user's explicit style and format choices. No outside media or generation account is needed for the bundled starter.

## Resolve the story before the effect

Inspect the data and existing project first. Identify the one takeaway, audience, exact values, units, denominators, source and missing data. Mark invented demonstration data as fictional. Read [data-contract.md](references/data-contract.md) before binding numbers. Do not invent a trend or connection because a scene looks attractive.

Maintain one compact planning document: `treatment.md` for a directed film, or the existing storyboard when editing. Include scene message, actual encoding, selected recipe, composition, entry, complete-reading interval, exit, transition reason and sound cue. See [storyboard examples](references/storyboard-examples.md) when the brief needs a different narrative or data model. Work autonomously when intent is sufficient; ask only about facts that materially affect correctness. A routine creative choice is not an approval gate. This skill does not authorize publication or messaging beyond the user's request.

## Direct, select, compose

For a new multi-scene film, read [film-direction.md](references/film-direction.md) before picking recipes. Record who is watching, what the material means to them, the chosen concept, visual rule, energy arc, the opening hook with its matching ending, and the picture/copy exchange in the plan. A list of varied scenes is not yet a film. On a revision, identify the weakest passage and its narrative job before adding techniques.

Read [art-direction.md](references/art-direction.md) for typography, scale, density, rhythm and ending. Search [the scene library](references/catalog.md), or run `node <skill-dir>/scripts/catalog.mjs --query <term>`; read only the 2–5 recipes relevant to the current brief. The **142 recipes are design guidance, not 142 executable templates**.

Select by meaning first, then vary composition and physical behavior. A concise film can pair a generous number, an area-preserving split, a stem chart and a quiet typographic ending. Longer or different briefs need different choices. Do not impose a fixed number of scenes, constant left-copy/right-graphic layout, a compulsory camera tour, morph on every cut, or the same spring on all actors.

For three or more consecutive facts, or a revision described as disconnected, abrupt or repetitive, read [seam-choreography.md](references/seam-choreography.md). It covers dots that travel from one figure into the next, distinct verbs per scene, a ground change through the guide dot, and a finale without a number wall.

Typography animates within its own block. Letters may stagger, separate and reassemble there; important words do not become chart particles. After the final letter settles, hold the complete message long enough to read. Data geometry and text are independent layers.

Default to a counter on the first meaningful reveal of each main measured value. Dates and identifiers stay static; carry resolved values through transitions instead of repeatedly counting them from zero. Bind quantitative motion and its counter to the same value or pose, then hold the complete value and unit. For counters, responsive typography, or a revision that feels like slides, read [counters-and-response.md](references/counters-and-response.md). Reuse the behavior, not the previous film's layout, pressure device or scene order.

Read [motion-engineering.md](references/motion-engineering.md) for time-pure choreography, organic division, contact physics, line segments, morph identity and camera control. Animate actor transforms and opacity. Keep geometry, font properties, path definitions and paint styles fixed; emulate reveals using transforms of static actors or opacity of prepared segments.

## Build with ft-motion

For a new workspace:

```text
node <skill-dir>/scripts/create-project.mjs <new-project-folder>
cd <new-project-folder>
pnpm install
pnpm build
pnpm preview
```

The scaffold is self-contained: ft-motion CLI/runtime, locally bundled Geist fonts, validated fictional data, an editable 20-second example and optional original synthetic sound. It requires Node 20+, pnpm, Chrome/Chromium/Edge and FFmpeg on PATH. `CHROME_PATH` can select a browser executable. Preserve the bundled third-party licenses.

The initial renderer supports **2–6 nonnegative integer categories, total 1–600, one dot per item**. Read [runtime.md](references/runtime.md) before editing. For fractions, negative values, time series, larger totals or a different scene sequence, adapt the model and renderer together; do not silently round, change the unit or claim unsupported input works.

## Review and deliver

Read [render-and-review.md](references/render-and-review.md). Validate the data, run the project checks, render stills at phase boundaries, inspect normal-speed motion and export the MP4. Derive sound events from the image's shared timeline or physics where possible. When the user supplies music, set the beat of the timeline from its tempo and fit it with `scripts/music.mjs`; use only music they may publish. Optional minimal sound accents events; it does not fill every pause. A successful render does not establish design quality. Revise the actual frames before delivery. For an improvement request, compare against the previous render and record a reasoned creative decision separately from automated checks.

Deliver the editable project, data, storyboard, final MP4, representative stills, and a short account of factual scope and checks actually run. Keep render failures and unimplemented recipes explicit. If the user requested only a plan or analysis, deliver that without claiming an unrendered video exists.
