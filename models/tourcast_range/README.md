# TOURCAST Range
Experimental authorized acquisition framework. No verified range endpoints or actual session payloads yet. See issue #2. Configure only authorized read requests; keep credentials in environment variables and configuration/archives outside the public repository. The summarizer accepts already-normalized JSON records, not arbitrary API responses. Carry must be verified in yards before banding. Club labels remain unknown.
Run from this directory:
```sh
python -m unittest -v
python range_acquire.py acquire /private/config.json /private/archives
python range_acquire.py summarize /private/range_shots.json /private/range_metrics.json
```
Live normalization, pagination discovery, trajectory decoding, GraphQL and dashboard integration remain pending.
