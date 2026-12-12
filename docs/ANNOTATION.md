# Annotation and classification quality

Dataset: [10 original synthetic records](../data/annotations.json). Reviewer A/B columns are invented calibration examples, not work by actual independent annotators. Gold labels were authored for this exercise.

Label rules: billing = invoice, refund, or charge concerns; technical = login, crash, or error concerns; general = other intelligible support text; review = empty/unusable input or competing billing and technical intents. For this small deterministic baseline, keyword recognition is intentionally narrower than semantic understanding. Do not silently force ambiguous text into one class.

Procedure: assign one label per record; keep the original text; flag uncertainty; adjudicate with a rationale; version any changed guideline. Do not include personal or customer information. Sample across all labels, including empty, mixed-intent, case variation and misleading substrings.

S06 adjudication: review because two intents are present; A overlooked the technical concern. S08 adjudication: general because “terror” is not the standalone word “error”; B made a substring error. These examples motivate mixed-intent and word-boundary regression tests.

`tests/unit/annotation.test.js` checks schema, unique IDs, label validity, baseline outputs, and calculated agreement. The fixture has 8/10 exact A/B agreements (80%) by construction, not an observed workforce quality rate. Each example reviewer matches gold on 9/10 records. Record-level disagreements should be investigated even when aggregate agreement is high. This small, deliberately constructed sample cannot support generalization, fairness, or model accuracy claims.

For a real annotation project: gather independent labels, preserve raw judgments, compute per-class confusion counts and chance-adjusted agreement where appropriate, sample fresh held-out records, and audit drift. This demonstration does not implement those production processes.
