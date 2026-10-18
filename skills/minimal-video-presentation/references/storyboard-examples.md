# Storyboard selection examples

These examples show how to choose scenes from meaning. Only the starter's four-part sequence is implemented in the bundled project. The other sequences below are design exercises that require code and rendering.

## A count, a split, a comparison

Fictional workshop: Research 23, Design 34, Software 27, total 84. Possible narrative: “Different perspectives, one workshop.”

| Scene | Choice | Encoding and reason |
| --- | --- | --- |
| Opening | `quiet-statement` + `single-to-sequence` | A large total and individual units establish what a point means |
| Grouping | `elastic-cell-division` | Split by true category; if using filled group disks, preserve area rather than point count |
| Comparison | `stem-comparison` | Shared scale and exact labels make the three values easy to compare |
| Closing | `takeaway-lockup` | A stable conclusion; a decorative mark does not replace the actual total |

Do not combine a disk-area encoding and an unlabeled unit-dot encoding as though they were the same. Choose which scene counts individuals and which summarizes a group. This proposed sequence differs from the shipped starter, which uses a unit-dot grouping instead of soft-body division.

## Two periods with mixed directions

Fictional changes in completed tasks: Editorial +13, Research −7, Production +19. Without starting totals or a common denominator, do not turn these into percentage growth.

| Scene | Choice | Encoding and reason |
| --- | --- | --- |
| Context | `baseline-relay` | State period and unit before movement |
| Main comparison | `signed-divergence` | One zero line; left is negative, right is positive |
| Detail | `two-scale-context` | Explain one real component without hiding the other changes |
| Closing | `takeaway-lockup` | Net +25 tasks if the categories are disjoint and additive; otherwise do not sum |

This requires extending the starter validator and scene. Use a shared signed scale and preserve minus signs. A continuously rising line would be semantically wrong for this data.

## A time series with an absent measurement

Fictional weekly response times in hours: week 1 = 12.8, week 2 = 11.6, week 3 = missing, week 4 = 10.9, week 5 = 11.3. The story is fluctuation with a gap; do not invent continuous improvement.

| Scene | Choice | Encoding and reason |
| --- | --- | --- |
| Context | `quiet-statement` | Define hours, period and fictional status |
| Series | `point-line-series` + `missing-data-gap` | Actual dates and values; no segment across the missing week |
| Reading | `range-comparison` only if actual ranges exist | Without range data, stay on the series instead |
| Closing | `takeaway-lockup` | A supported description, such as the last observed value; no invented cause |

This also requires a new data model. Keep decimal precision meaningful. A chart recipe does not authorize fabricating uncertainty or causality.

## A narrative without metrics

Three supplied statements about observe, test and share can use `aperture-eye`, `hypothesis-fork` and `branching-canopy`. Treat each as a nontemporal metaphor unless real process order is known. Scale and animate the typography within its own box. No counts or percentages are needed simply because this skill can animate numbers.
