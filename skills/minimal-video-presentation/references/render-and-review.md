# Render and review

## Establish content correctness

Run `pnpm build`, `pnpm lint`, `pnpm typecheck` and `pnpm test`. Confirm that source values, totals, labels, zero categories and units survive the build. For changed encodings, add checks for the actual invariant: area sums, endpoint position, scale equality, missing values or flow conservation. A test comparing a label to the same hardcoded label proves little.

## Inspect time, not only a contact sheet

Choose frames at entry start, contact or split, the last actor's arrival, mid-read, exit start, and the frame before/after a cut. A 12-frame sheet is useful for composition but cannot prove that motion feels good. Also view at normal speed and briefly at half speed. Use these passes separately:

| Pass | Questions |
| --- | --- |
| Readability | Can a first-time viewer read the complete line and exact values before movement resumes? |
| Typography | Are weight contrast, size and line breaks deliberate? Are the longest real labels safe? |
| Density | Is there one clear focal point with enough presence at small preview size? |
| Rhythm | Do activity and rest differ? Are repeated delays making the movement mechanical? |
| Mechanics | Do collisions contact, splits preserve their meaning, and line/dot timing agree? |
| Transition | Does this change need a morph, camera, dissolve or a simple cut? |
| Ending | Is the final thought understandable and held long enough? |
| Sound | Do sparse accents support events and leave reading windows quiet? |

For deterministic scenes, request frame A, then B, then A again through `renderFrame`. Compare the two A images. Repeat with motion blur enabled. An order-dependent result usually means scene state is leaking across frames or a simulation is running in draw. Check browser console/page errors; a valid MP4 container does not prove the canvas painted correctly.

Test the supported boundary cases: two and six categories, one zero category, the longest label, smallest nonzero total, larger supported total and all-zero rejection. Check invalid inputs fail with useful messages. For a reflowed portrait project, inspect actual safe zones rather than trusting the wide master.

## Render and verify

For counter scenes, inspect a digit carry, the final sign/decimal/unit and the last digit's stop. Start reading holds after that stop. Test increasing and decreasing values, precision and invalid inputs; verify any counter-to-area or counter-to-length coupling. Review [counters-and-response.md](counters-and-response.md) before reusing the AI example. Render jobs must have distinct output paths or run sequentially; never let concurrent encoders write the same MP4.

Render with `pnpm render`; optional sound is made with `pnpm sound` first. Run FFprobe on the MP4 and verify width, height, frame rate, duration and audio presence. If audio is unexpectedly shorter, regenerate it; automatic muxing uses the shorter stream. Inspect a final frame and play the output. Do not describe a test as passed unless it actually ran.

## Deliverables and evidence

Include editable source, source data and interpretation notes, storyboard with full-reading intervals, MP4, representative frames and optional cue sheet. State unsupported inputs or unfinished motion honestly. Keep outputs outside tracked source unless the user requests a showcase. A client-provided reference is not automatically licensed for redistribution; publish only project output and cleared assets, preserving runtime/font licenses.

## Comparative direction review

For a revision described as flat or lacking impact, follow [film-direction.md](film-direction.md). Keep the previous MP4. Compare the same data and state whether shorter duration, stronger concept, clearer reading and better continuity actually improved the film. Separate author judgment from script results. The optional `scripts/audit-video.py` measures near-still runs; declare purposeful read/end holds, inspect the encoded frames and do not optimize the film for a pixel-change score.
