# Counters and motion response

Use for a numeric reveal, pressure/spring revision, or a film that feels like isolated slides. These are reusable behaviors; the AI example is one implementation, not a mandatory scene order.

## Numeric entrances

Default: give each important measured value a counter on its first meaningful appearance. Choose an upward count, a decrease from a known baseline, a digit roll, or a restrained short settle according to its meaning. Preserve the complete unit, sign and denominator. Dates, IDs, versions and category names are context and normally remain static. Carry an already resolved value through a transition; do not restart every label or final summary from zero.

The number finishes before its reading hold starts. Allow roughly 2–3 seconds for a short value and unit, longer for an explanation. Tune duration to the amount of change and scene energy; a small update need not count for as long as the film's main reveal. The user's preference for counters does not justify obscuring a value throughout its shot.

Keep source endpoints unchanged. Intermediate counter values are animation states, not historical observations; never connect them into a fabricated time series. Do not count a lower bound into an exact measured score, or animate an unknown/missing value from zero. Carry inequality signs and percent denominators consistently. If a benchmark counter introduces a threshold, label it as the threshold rather than either model's actual score.

Use `assets/project/lib/counters.mjs` for pure-time `counterValue(t,from,to,start,end,decimals)` and positive-domain `ratioValue(t,from,to,start,end)`. The scalar count supports signed finite values; the sample odometer in `examples/ai-scale/scene.js` is specifically laid out for nonnegative values. Adapt its sign cells and layout before using it with negative data. Decimal precision and grouping are display decisions; state rounding and abbreviations, keep the original numeric source in the model, and format the settled value correctly. No implicit million/billion conversion.

The odometer prepares fixed numeral glyphs and translates them inside static clipped cells. Use a stable ones/decimal anchor to limit width jumps; check changes such as 9→10, 99→100 and 10→9.9. Numeral geometry and font properties stay fixed. Text and digit masks must leave room for commas, percent signs, Turkish characters and descenders. Inspect the final formatted number, not only its scalar state. Limit rapid rolling and blur; the read state must be crisp.

## Bind a quantity to the action

When the motion encodes a quantity, compute the counter and geometry from one value or pose function. Do not animate a chart to one timing and its number to another.

| Meaning | Shared relationship | Caution |
| --- | --- | --- |
| Count / total | Revealed units and count agree, or disclose schematic texture | A decorative dot field is not a unit count |
| Size / compression | Area value follows sum of actor areas, with a declared baseline | Changing radius linearly exaggerates area; overlapping ink is not the summed area |
| Ratio / efficiency | Counter r and rail L/r share one clock | Positive domain only; preserve zero and common scale |
| Flow / throughput | Cumulative arrivals drive the counter; input = output + residual | Routing speed alone does not prove real-world speed |
| Budget / capacity | Consumed and remaining quantities share a conserved total | Keep overflows and negative values explicit |

In the AI example, the contraction counter follows summed dot areas and the comparison counter drives the reciprocal rail. The 540 dots are disclosed schematic actors. The factual measurements are 540 and 3.8 billion parameters; the final ratio is a rounded derivation. Read its `motion.js` for coupling, and redesign its layout and timings for new data.

## When contributors make the total

A total with named parts can be built by them: each name travels into the number, the number jumps by that part's share and gives a small impulse, and the last arrival lands on the exact total. This shows that many made it without a wall of sub-values. Use `accumulate(t,values,{start,gap,travel})` from `lib/counters.mjs`; it returns the value, the number of arrivals and the time since the last one, so number, surrounding geometry and sound share one clock.

- Use it only when the parts are complete, share the unit and do not overlap. Their sum must equal the stated total; if it does not, resolve the source first.
- Shorten the gaps as it goes, or keep them under about 0.3 s. Names are glimpsed, not studied; if each must be read, use a chart.
- Bring names from both sides at a legible size and fade them just before they reach the digits. Give the finished total its own quiet hold.

## Two measures of one subject

Show them one after the other, not side by side: the first number, unit and hold; then it leaves as the second takes its place under the same title. Let the figure change state between them, so the second number has a cause on screen. Start the second counter from its own baseline. Counting from the first value into the second would connect two different units.

## A motion phrase, not a fixed effect chain

Identify the change being explained, then choose only the useful phases: preparation, force/travel, response, settlement, read. These phases can overlap, shorten, disappear or occur in a different form. One shared object can carry meaning across adjacent shots. Independent claims can cut cleanly. Do not force continuity where the source supplies no real identity or relationship.

| Data meaning | Possible force and response | Typographic role | Alternative to the AI scene |
| --- | --- | --- | --- |
| Smaller resource / footprint | Directional pressure, delayed rows, brief recoil | A short word compresses lightly; value counts down | A single-sided fold, telescoping rail, stacked strips |
| Congestion / latency | Queue builds, gate opens, arrivals settle | Short labels wait at their own baseline | Threshold gate or staggered lanes; no jaws or shrinking matrix |
| Classification / focus | Field parts around a selected subset | Words separate by phrase, then reunite in their text block | Sieve, rank reorder, alternating small multiples |
| Growth / capacity | Space opens, groups spread, boundary reacts | A line stretches through translation of prepared glyphs | Branching routes, terrace steps, expanding compartments |
| Difference / uncertainty | Endpoints approach, brackets resolve or remain open | Digits settle while units stay fixed | Paired markers or an interval; no invented physical collision |

For a new film, record what carries forward and what changes relative to the last one: spatial layout, force direction, dominant actor, time structure, transition and sound accent. A new dataset does not automatically require all of them to change. If only labels differ from the preceding film, reconsider the concept. Do not mandate six scenes, a ring, a matrix, dark polarity, a pressure frame, a ratio reveal or a callback ending.

Typography can absorb an impulse with per-letter follow-through inside its own block. Use measured final kerning and a small, bounded recoil; restore a complete line. Labels are not chart particles. Lines can contain, direct, measure, release or become the next encoding; avoid drawing a connector across copy simply to bridge scenes.

## Implementation and review

Separate anticipation, directional travel, contact response and settlement instead of attaching the same spring to all actors. Derive poses from absolute time, or bake an actual simulation. Authored recoil is not a collision simulation. Check nonnegative scales, safe text regions, actual contact clearance and no discontinuity when a shared actor crosses a scene boundary.

Use shared named events for picture and sound. A few count ticks and one arrival accent can support rhythm; a click per digit or particle creates noise. Leave final reading intervals quiet. If a pose or landing time changes, update or derive its cue from the same clock.

Test endpoints, units, precision, direction, counter/geometry coupling and A→B→A seeks. Review counter start, a carry, mid-motion, last digit settlement, the complete hold, and both sides of a handoff, with and without final motion blur. Compare the encoded revision to the previous MP4. Bounds and determinism establish correctness; they do not establish visual impact.
