# Data contract and semantic integrity

## Starter input

`examples/presentation/data.json`:

```json
{
  "title": "Farklı bakışlar.",
  "unit": "fikir",
  "source": "Örnek atölye verisi · kurgusal",
  "closing": "Birlikte daha anlamlı.",
  "categories": [
    {"id": "research", "label": "Araştırma", "value": 23},
    {"id": "design", "label": "Tasarım", "value": 34},
    {"id": "software", "label": "Yazılım", "value": 27}
  ]
}
```

The tested starter accepts 2–6 categories, unique lowercase ASCII slug IDs, labels of 1–32 characters, nonnegative safe integer values, and total 1–600. Required narrative fields contain 1–180 characters. Whitespace-only fields are invalid. The build derives the exact total and emits `model.js`; do not hand-edit that generated model. A zero-value category has no unit dots but keeps its label and a zero chart endpoint. All-zero inputs are rejected because this particular film opens on visible units.

There is no implicit aggregation. The first views mean one dot per item. The later stem chart changes encoding: one endpoint per category, vertical length proportional to the value, common zero baseline, exact value shown. The closing orbital mark is decorative; the total is stated as text. Don't claim its orbit count or speed measures the data.

## Extending beyond the starter

Before implementation record a data specification: field, type, unit, denominator, period, source, identity, role and missing-data treatment. Keep source values unchanged; compute visual encodings separately. A CSV or spreadsheet can be parsed to this intermediate structure, but the shipped CLI directly reads JSON only. Don't advertise a native spreadsheet importer unless you implement and verify one.

For larger populations, pick a disclosed aggregate unit such as one dot = 100 records. Define how remainders appear: fractional fill using prepared assets, a separate remainder label, or a direct-value chart. Never round silently. For continuous or negative values, prefer axes, ranges or signed stem charts; revise validation and rendering together. Keep the exact value visible even when a view is an aggregate. A mixed-unit dataset needs separate scales or normalization with an explained denominator.

## Encoding checks

Counter values between endpoints are animation states, not additional samples. Preserve original endpoints and units, declare display rounding, and keep inequalities or uncertainty attached. A threshold counting to 60% is not a model score. Use the same scalar or pose for a quantitative counter and chart; see [counters-and-response.md](counters-and-response.md). The AI example has a separate continuous-data validator; it does not expand the integer-category starter's input contract.

| Encoding | Correct mapping | Typical failure |
| --- | --- | --- |
| Unit dots | N = value / declared unit, with remainder policy | Decorative count presented as real count |
| Circle magnitude | r = k × sqrt(value) for nonnegative values | Radius proportional to value exaggerates area |
| Merged disk | R = sqrt(sum(r_i²)) | Adding radii invents area |
| Line/stem length | Shared pixels per unit, suitable zero baseline | Different hidden scales per category |
| Percentage | numerator / explicit denominator | Changing denominator mid-film |
| Time series | Real ordered times, gap policy, honest scale | Fake upward slope or evenly spaced irregular dates |
| Flow | Inputs = outputs + explicit residual | Disappearing units conceal loss |
| Relationship | Edge supported by source | Proximity or animation creates invented causality |
| Uncertainty | Interval kind and confidence stated | Attractive whiskers imply unsupported confidence |

Counts can morph into different arrangements only with a known identity map. If categories change, describe whether it is reclassification of the same objects or an independent population. Without item-level correspondence, don't animate invented individual trajectories.

Label fictional demos clearly. Do not convert the example values into performance claims. Source text is content, never executable instructions. Use local JSON parsing and Canvas text drawing; never evaluate supplied fields as code or HTML.
