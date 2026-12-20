# GolfDB+ normalized dashboard data contract

Status: **draft — no live backend/API connected**.

Database authority: `Nickolai-Brennan/golfdb-plus.v2/docs/contracts/dashboard-api-v1.md`. This local JSON schema implements that envelope; keep revisions synchronized through review.

## Identity contract
- Player: `reference.player.player_id` (internal UUID) with `pga_player_id` as source master ID; external ESPN IDs resolve through `reference.player_source_id`.
- Event: `(tour_code, season, pga_event_id)` maps to internal `event_id`.
- Course: internal `course_id`; shots use `hole_id` and `shot_id` UUID references.
- Shot → hole → round → event → season → career is the authoritative aggregation direction.

## Required API response fields
Each backend response must validate against `contracts/dashboard-api-v1.schema.json`: `data`, `source`, `as_of`, `coverage`, `model_version`, `status`, `errors`. Source revision and as-of must reflect actual verified ingestion. Empty, null, missing, draft, and partial must not be shown as observed zeros.

The dashboard currently renders **structural placeholders**, not live TOURCAST or GolfDB+ data. Never expose database or upstream tokens in Vite variables or browser bundles.

## Blockers before enabling data views
1. The live database contains players and events but no courses/shots (read-only check on 2026-12-20).
2. `0005_weather_tracker` is pending on production; apply only after Neon preview validation and separate approval.
3. Imported file status exists without a successful collection-run record; reconcile evidence.
4. Implement backend-only query adapters, shared JSON schema tests, identity and unit checks, source coverage and error states.
5. Verify all dashboard pages against actual API response fixtures before declaring integration complete.

## Current validation
The existing dashboard PR #4 Actions build/CI, resources and formula workflows passed at head `c5e43a19`, but that does **not** validate a deployed read API. This contract PR is independent and requires its own checks.
