# GolfDB+ dashboard shell

## Pages
- `main.html`: command center and high-level workflow
- `player.html`: player directory modules and performance
- `event.html`: event intelligence and results
- `course.html`: course architecture and scoring
- `models.html`: proprietary versioned models
- `stats.html`: shot-to-career statistical atlas
- `baselines.html`: versioned distributions and coverage

## Development
```sh
npm install
npm run dev
npm run build
npm run lint
```
Open `/main.html` in the Vite dev server. The original `index.html` Folio template is preserved intact as a visual reference. All seven new pages are static and searchable with keyboard-accessible navigation.

## Implementation boundaries
- This is a frontend scaffold, not a completed connected API.
- Every module represents a future validated GolfDB+ dataset or calculation, **not a sample measurement**.
- Implement a typed read adapter returning `data`, `source`, `as_of`, `coverage`, and `model_version`; render explicit loading/empty/error/partial states.
- Do not embed PGA TOUR credentials or GraphQL secrets client-side.
- Treat PGA TOUR IDs as source master player IDs; map other IDs in the backend.
- Measurement pipeline: shot → hole → round → event → season → career.
- Baseline entries require unit, cohort, exclusions, percentile method, minimum sample size, source revision, valid-from date, and backtest status.
- Models require code/formula version, feature lineage, training cohort, holdout cohort, reliability and output schema.
- Integrate via authorized backend endpoints only, behind caching, validation, throttling and retries.

## QA checklist
1. Run `npm run build` and `npm run lint`.
2. Visit all seven routes at desktop and mobile sizes.
3. Navigate using keyboard, test filtering including no-match results.
4. Confirm no live numbers are represented while integrations are absent.
5. Add integration tests once canonical schemas are available.
