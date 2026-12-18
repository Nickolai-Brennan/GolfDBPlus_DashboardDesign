"""Collect normalized historical results; never publish unverified rankings."""
import hashlib
import json
import os
from pathlib import Path
import pandas as pd

EVENTS = ["Masters Tournament", "U.S. Open", "THE PLAYERS Championship",
          "Arnold Palmer Invitational", "Sony Open in Hawaii", "Puerto Rico Open",
          "BMW Championship", "TOUR Championship"]
OUT = Path("pilot-output")

def normalize(s):
    return "".join(c for c in str(s).casefold() if c.isalnum())

def archive(label, df):
    if not isinstance(df, pd.DataFrame) or df.empty:
        raise ValueError("Empty response: " + label)
    data = json.dumps({"records": json.loads(df.to_json(orient="records", date_format="iso")),
                       "metadata": df.attrs}, sort_keys=True, default=str).encode()
    digest = hashlib.sha256(data).hexdigest()
    (OUT / (label + "-" + digest + ".json")).write_bytes(data)
    return digest

def main():
    OUT.mkdir(exist_ok=True)
    report = {"season": 2025, "events": [], "publication_allowed": False}
    try:
        if not os.environ.get("PGA_API_KEY"):
            raise RuntimeError("PGA_API_KEY secret missing")
        import pgatourpy as pga
        schedule = pga.pga_schedule(2025, tour="R")
        report["schedule_hash"] = archive("schedule", schedule)
        players = pga.pga_players(tour="R")
        report["players_hash"] = archive("players", players)
        known = set(players.player_id.dropna().astype(str))
        for name in EVENTS:
            row = {"name": name, "status": "failed"}
            report["events"].append(row)
            try:
                matches = schedule[schedule.tournament_id.astype(str) == "R2025009"] if name == "Arnold Palmer Invitational" else schedule[schedule.tournament_name.map(normalize) == normalize(name)]
                if len(matches) != 1:
                    raise ValueError("Schedule identity not unique")
                event = matches.iloc[0]
                tid = str(event.tournament_id)
                if not tid.startswith("R2025") or str(event.status).upper() != "COMPLETED":
                    raise ValueError("Event identity or completion not confirmed")
                row["event_id"] = tid
                board = pga.pga_leaderboard(tid)
                row["leaderboard_hash"] = archive(tid+"-leaderboard", board)
                field = pga.pga_field(tid)
                row["field_hash"] = archive(tid+"-field", field)
                ids = board.player_id.dropna().astype(str)
                row.update(results=len(board), missing_ids=int(board.player_id.isna().sum()),
                           duplicate_ids=int(ids.duplicated().sum()),
                           directory_matches=int(ids.isin(known).sum()),
                           field_rows=len(field), field_columns=list(field.columns),
                           leaderboard_status=board.attrs.get("tournament_status"),
                           ranking_snapshot_verified=False, fedex_verified=False,
                           classification_verified=False)
                row["status"] = "collected_unverified"
            except Exception as exc:
                row["error_type"] = type(exc).__name__
                print(name, "failed:", type(exc).__name__)
    except Exception as exc:
        report["fatal_error_type"] = type(exc).__name__
    finally:
        (OUT / "coverage.json").write_text(json.dumps(report, indent=2, default=str))
    print(json.dumps(report, indent=2, default=str))
    return 0 if len(report["events"]) == 8 and all(e["status"] == "collected_unverified" for e in report["events"]) else 1

if __name__ == "__main__":
    raise SystemExit(main())
