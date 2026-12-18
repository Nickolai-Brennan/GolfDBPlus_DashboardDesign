# Competitive swing archive
Previously executed local analysis: 2,437,336 raw records; 2,404,052 valid strokes; 94 event-years; 779,295 positive ball-speed observations. 22,303 event summaries, 3,260 season summaries, 2,282 observed-window career summaries, 1,690 frozen 2025 profiles and 1,570 2026 comparisons. Distinct player count is under reconciliation (previous report 1,141; audit 1,142).
The 2025 baseline excludes 2026. Minimum five valid measurements per cohort is provisional. OTB vs non-tee are contexts, not club labels. Radar absolute units and Parquet-to-map coordinate transform remain unverified. Career means only 2025–2026.
A portable PyArrow adaptation of the local aggregation is included; it has not been executed against the full archive. It assumes inputs have been independently checksum-verified and deduplicated. The original local fallback parser and audit scripts are not included in this adaptation. Keep original archives and derived player-level datasets in authorized private storage until redistribution rights are confirmed.
```sh
pip install -r scripts/requirements-swing.txt
python scripts/build_multievent_swing.py /private/shots_2025.parquet /private/shots_2026.parquet --output-dir /private/summaries
```
GraphQL backend, chart integration and browser tests remain outstanding. See PR #1 and issue #2.
