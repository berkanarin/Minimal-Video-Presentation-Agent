# Motion engineering

## Time is the only clock

ft-motion renders Canvas 2D through a browser and exports with FFmpeg. The scene contract is `export default { setup?(api), draw(ctx, t, api), post?(ctx, t, api) }`. The bundled reduced core supplies interpolation, easing, deterministic noise and boot/render functionality. Read the actual source before assuming an API exists. Optional upstream helpers and Three.js are not bundled.

`setup` may load fixed local data or precompute geometry. `draw` paints the full frame from absolute seconds `t`. Do not use `Date.now`, `performance.now`, unseeded randomness, accumulating a frame counter, animation timelines that play themselves, or position integration inside `draw`. Preview's own playback clock is separate from scene state. The same time must produce the same frame even when sought backwards or requested twice.

Use `k = clamp((t - start) / duration)`, then an easing function. For smooth handoffs, a quintic smoothstep has zero endpoint velocity and acceleration. A damped spring such as `1 - exp(-d*t)*cos(w*t)` is only a starting response; it can overshoot. Clamp opacity separately and prevent negative scale/radius. Separate anticipation, translation, impact response and long settling instead of using one curve for every property.

Animate only **actor transforms and opacity**. A disk is a static unit circle translated and scaled. A line is a static segment scaled from its start pivot. A camera is a transform applied to a world group. A shape reveal is a set of fixed segments whose opacities change. Keep font sizes/weights, path control points, line widths, filters and colors fixed over an actor's life. For apparent morphs, move matching fixed actors or crossfade prepared silhouettes instead of animating path geometry.

## Organic division

For staged pressure, per-letter response, counters or a shared field continuing into another encoding, read [counters-and-response.md](counters-and-response.md). The executable AI example shows one two-axis response; its matrix, timing, direction and composition are specific to that data. Sorting, growth or flow need their own force and response.

Give each group an identity and area before moving. For value `v_i` and total `V`, use `r_i = R * sqrt(v_i / V)` if the disk area encodes amount. Stage splitting as anticipation, neck stretch, release, recoil and calm separation. Child centers can initially preserve the parent center of mass: `sum(v_i * p_i) / V = parentPosition`. Do not apply identical trajectories and identical delays to both children.

A useful large split might first separate an aggregate and one subgroup, then release the remaining subgroups. This sequence supports the narrative; it must still show the final exact values. Unequal masses call for unequal reaction distances. Keep labels out of the elastic transform and reveal them once the shapes settle.

To suggest a soft neck under the transform-only constraint, overlap prepared disks and fixed connector silhouettes that translate, rotate, scale and crossfade. Static offscreen masks can work, but verify antialiasing and subframe averaging. Do not claim a physically simulated fluid unless you actually implement one. The shipped starter does not implement soft-body division.

## Falling, contact and merging

If using physical contact, precompute a fixed-step simulation in `setup` or offline. Store poses at fixed sample times and interpolate when rendering. Explicitly configure gravity, restitution, friction, floor and bounds. Use substeps or a collision solver appropriate to particle speed. Separate spawn timing, first contact, secondary impacts, pile settling and coalescence; synchronous events look mechanical.

For circle contacts, resolve overlap along the contact normal and apply impulse only when approaching. Mass can scale with r² in a 2D area model. Add tangential friction if appropriate. Evaluate residual penetration, floor violations, persistent jitter and energy gain. Keep the exact chosen seed and simulation parameters with the output. The starter has no particle collision solver; this is implementation guidance.

When merging, gradually transfer area into the final body. If source i transfers fraction k_i of its area, use `sourceScale_i = sqrt(1-k_i)` and `mergedRadius = sqrt(sum(r_i²*k_i))`. This conserves area throughout the handoff rather than merely at the end. A decorative merge may use a looser visual metaphor, but may not be presented as a quantitative one.

## Lines, curves and rings

Prepare polyline segment endpoints once. Reveal each segment with scale from its origin, or stage fixed segment opacity for a curved trace. Sample curved paths densely enough to avoid corners at the final resolution. For a traveler with approximately constant speed, build a cumulative arc-length table and interpolate distance; uniform Bézier parameter increments are not uniform distance increments. A traveling dot and a line reveal can have different timings when the story calls for anticipation.

Keep circles and arcs as distinct tools: a closed circle encloses; an open arc suggests relation; a short bracket selects. Use different combinations rather than the same ring in every scene. Avoid placing moving strokes through reading text.

## Identity-preserving morph

Keep stable IDs, category membership and source values. Build deterministic source and target poses for each ID. Pair positions by real identity when known; use a deterministic spatial assignment only when units are explicitly interchangeable. Do not pretend a nearest-neighbor match is a real user journey. Route arcs around text and check crossings. Stagger enough to create a phrase, not so much that the last units delay readability indefinitely.

When changing encoding from unit dots to one category endpoint, fade the nonrepresentative units and label the endpoint's full category value. Don't invisibly reinterpret that endpoint as one unit. A calm cut can be clearer than an elaborate morph between unrelated encodings.

## Camera and depth

Use camera motion for a reason: a real detail, a spatially meaningful relationship or a scale reveal. Ease translation and zoom together with a long settle. Avoid making every scene one stop on a continuous point tour. A modest reframe is often enough; inspect screen-space speed rather than following a universal zoom limit.

Maintain world-space geometry and separate screen-space labels. If text moves with the camera, evaluate its actual final on-screen size, angle and overlap. Do not introduce a new paragraph during a moving camera shot. Cut camera motion first when readability degrades. The bundled starter keeps the camera fixed; camera recipes require implementation.

## Motion blur and reproducibility

Use one subframe for diagnostic stills and several for final rendering. The renderer samples a shutter window forward from each output frame, so a cut can blend if it falls inside that window. Put cuts on frame boundaries and inspect adjacent frames. Shorten shutter if fine lines soften or glyphs ghost. The same software/browser versions and canvas settings help reproducibility; byte-identical pixels across different operating systems are not promised.
