# GolfDB+ Season Performance Model
Version: 3.0.0-draft. Publication blocked pending source verification.

## Catalog
| ID | Output |
|---|---|
| SPS-001 | Total prestige and field adjusted event points |
| SPS-002 | Strength adjusted points without prestige |
| SPS-003 | Best 15 events |
| SPS-004 | Major only |
| SPS-005 | Best 10 events |
| SPS-006 | Best 12 events |
| SPS-007 | Signature only |
| SPS-008 | Within-season percentile |
| SPS-009 | Best 15 relative to frozen reference median |
| SPS-010 | Strength adjusted majors |
| SPS-011 | Season dominance relative to qualified median |
| SPR-001 | Weighted composite percentile rating |

Scoring formulas and weights are in scoring.py. Best-N uses up to N starts. Missing major/signature participation is null. Era percentile and composite percentile inputs must be calculated against versioned qualified cohorts (initial threshold 10 starts). Consistency component uses 100*(top5 + .65*positions6–10 + .35*positions11–20)/starts. Cut rate uses cut-eligible starts only. Elite component uses average event points in major, PLAYERS, signature and playoff events.

## Acquisition
Existing collector: ../../acquisition/season_pilot.py.
2025 pilot run 50217849779: eight events, 827 leaderboard rows, 897 field rows, six null player IDs, zero duplicate nonnull IDs. These are acquisition counts, not certified scoring inputs.
Use canonical PGA player and event IDs. Quarantine empty rows; recover unmatched directory IDs from fields and independently verified profiles. Require dated OWGR snapshots strictly before event start, actual starters, verified event classification and FedEx allocation. Undated field OWGR is not certified. Separate official and proxy releases.

## Persistence plan
Persist event valuations by release/event, player-event scores by release/event/player, and rebuild affected player-season aggregates transactionally. Index leaderboard score columns and refresh materialized views after batches. Retain source hashes, original responses, formula weights, aliases, baseline versions and immutable published releases. Cache successful endpoint responses and retry failed endpoints only.

## Execution
Run python -m unittest discover -s models/season_performance -p 'test_*.py' after tests are added. This draft is a pure scoring module; acquisition wiring, baseline generation, persistence and deployment remain pending.
