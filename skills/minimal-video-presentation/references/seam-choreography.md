# Seam choreography: one unbroken take

Read when a film has several facts and feels like a slide deck: hard cuts, the same burst into the same centred number, or a finale that is only a wall of figures. The executable references are `assets/project/examples/continuous-take` and `examples/shared-year`; the reusable functions are in `assets/project/lib/seams.mjs`, and `lib/take.mjs` joins figures and seams into one film.

## The rule

The dots of one scene **are** the dots of the next. Nothing appears from nowhere and the canvas never empties. A cut is still the right choice between claims that must stay separate, or when a morph would suggest that one group turned into the other.

Pairing dots by position is a visual device. When the data holds real identities, pair by identity instead and say so; see [motion-engineering.md](motion-engineering.md).

## Build a seam

1. Give each scene a figure: `at(i,u)` returns `{x,y,r,a}` for dot `i`, `u` seconds after the scene starts. It must also work slightly before zero, because the seam begins early.
2. `pairActors(from,to)` matches two figures of any size. Use `byAngle` for rings.
3. `travel(route,k,a,b,options)` moves each pair. Both figures keep moving during the seam, so evaluate `at` on both sides every frame.
4. `handoffRadius(...)` carries ink when the counts differ. Plain interpolation makes a black blob in the middle.
5. Start about 0.25 s before the beat and finish about 0.4 s after it, with up to 0.2 s of per-dot delay.

Ten routes ship: `arc`, `spiral`, `horizon`, `fall`, `funnel`, `wave`, `weave`, `orbit`, `burst`, `drift`. Choose by meaning and never use the same one twice in a row.

## Change the ground through the guide

A polarity change is strongest when the film enters it. Let the guide dot swell until it covers the frame: its ink is the next ground, and the next scene is already moving inside it. To leave, run it backwards and the ground shrinks into the same dot. `coverRadius(center,width,height)` gives the radius that reaches every corner, and `dive(k,r,cover)` the radius at progress `k`. Clip the incoming scene to that circle and draw the outgoing one beneath; both keep moving. Hold back the new scene's dots and guide until the circle is several times the size of the dot, or they will bite into it. Keep it for the decisive transformation and its return. Used at every boundary it becomes a wipe.

## Give every scene its own verb

List the scenes and write one verb for each: *doubles, speaks, ticks, turns, grows, lights up*. Two neighbours with the same verb, the same number entrance and the same composition read as a repeat, whatever the icon is. Vary all three:

| Layer | Options seen working |
| --- | --- |
| Figure role | frame around the number, floor under it, partner beside it |
| Number entrance | rise, scale down into place, slide, count, split halves, typed, built by its contributors, already standing as dots |
| Exit | leaves with the dots, collapses, slides off as the dots are pulled away |

A symbol that explains the topic is worth a second on its own. Let it then **become** the frame or floor of its number, rather than vanish. The reverse also works, and breaks the pattern: the dots first stand as the number itself, then leave it to form the symbol while the solid numeral stays.

## Keep it readable

- Text and figure share the middle of the frame. In 1920 px, about 1200 px of width is enough.
- The number moves only while entering and leaving. The figure around it may continue.
- Bring text in after the figure has cleared its area.
- Keep ground dots out of the reading box. Near letters, a stray dot reads as a diacritic, and beside digits as a separator.
- One guide dot leads the eye through the film. If its path reaches an end, turn it round; a wrapped path teleports. Sample its position at 240 Hz and look for jumps.

## Pace

A pull-back or zoom feels slow when its speed on screen decays for too long. Scale exponentially, finish within about four beats and land on a musical accent. Check for spans in which no pixel changes for more than a second.

## A finale that means something

Do not close on a wall of all the numbers: without their labels they are noise. Show what they add up to.

- **No accidental centre.** If the story is widespread, light the field from several distant places at once with `litAt` and `ripple`. A single source, or arcs from one city, claims a hub that the data may not have.
- **From everyone to one mark.** `swarm` lifts the whole field, turns it once and lands it in a word or the total. Fill the target with `latticeFill`, so the count stays exact.
- Only print a total when all groups share one unit and do not overlap.
- Do not build a logo from dots. Let the field gather, then open around the complete original file; see [art-direction.md](art-direction.md).

## Check

`tests/seams.test.mjs` verifies that routes start and end exactly, that every dot is used, that ink is carried, and that no dot or guide jumps at a seam boundary. `pnpm review:take` renders frames around each seam and checks text bounds and seeking. Neither judges the design: watch the film at normal speed.
