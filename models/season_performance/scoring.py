"""GolfDB+ season scoring, draft v3.0.0. No network or database side effects."""
from statistics import median, mean
from math import isfinite

VERSION = "3.0.0-draft"
PRESTIGE = {"major":2.5,"players":2.0,"finale":1.85,"playoff":1.75,
            "wgc":1.65,"signature":1.5,"invitational":1.15,"standard":1.0,"opposite":0.65}
WEIGHTS = {"sps":.35,"efficiency":.20,"winning":.15,"elite":.10,
           "consistency":.10,"fedex":.05,"cut_rate":.05}

def field_quality(top10, rank11_25, rank26_50, rank51_100, best30, depth):
    """Inputs are verified percentages on a 0–100 scale."""
    values = (top10, rank11_25, rank26_50, rank51_100, best30, depth)
    if any(not isfinite(x) or not 0 <= x <= 100 for x in values):
        raise ValueError("Invalid field component")
    return sum(x*w for x,w in zip(values,(.25,.20,.15,.10,.20,.10)))

def event_score(position, classification, quality, fedex, winner_points, cut_made=False):
    """Position is a positive integer or MC/WD/DQ. Missing inputs fail closed."""
    if not isfinite(quality) or not 0 <= quality <= 100:
        raise ValueError("Invalid field quality")
    if not isfinite(fedex) or not isfinite(winner_points) or not 0 <= fedex <= winner_points:
        raise ValueError("Invalid FedEx allocation")
    if position in ("MC","WD","DQ"):
        bp = bonus = 0
        if cut_made and position == "MC":
            raise ValueError("Conflicting cut status")
    elif isinstance(position,int) and not isinstance(position,bool) and position > 0:
        bp = next(points for limit,points in [(1,1000),(2,650),(3,500),(5,400),(10,275),(15,175),(20,125),(30,85),(40,55),(50,35),(60,20),(float("inf"),10)] if position<=limit)
        bonus = 250 if position==1 else 100 if position<=5 else 60 if position<=10 else 30 if position<=20 else 0
    else:
        raise ValueError("Invalid finishing position")
    # Zero allocation is allowed for events without FedEx points.
    base = bp + bonus + 15*bool(cut_made) + (200*fedex/winner_points if winner_points else 0)
    multiplier = .75 + .005*quality
    value = PRESTIGE[classification]*multiplier
    return {"sps":base*value,"strength":base*multiplier,"event_value":value,
            "classification":classification,"position":position,"fedex":fedex}

def aggregate(events, season_median=None, best15_median=None, era_percentile=None):
    """Aggregate one player's verified, unique event starts."""
    if not events:
        raise ValueError("No events")
    scores = sorted((e["sps"] for e in events),reverse=True)
    major = [e for e in events if e["classification"]=="major"]
    signature = [e for e in events if e["classification"]=="signature"]
    total = sum(scores)
    b15 = sum(scores[:15])
    return {"sps":total,"strength":sum(e["strength"] for e in events),
            "best10":sum(scores[:10]),"best12":sum(scores[:12]),"best15":b15,
            "majors":sum(e["sps"] for e in major) if major else None,
            "signature":sum(e["sps"] for e in signature) if signature else None,
            "era":era_percentile,
            "era_best15":100*b15/best15_median if best15_median and best15_median>0 else None,
            "strength_majors":sum(e["strength"] for e in major) if major else None,
            "dominance":100*total/season_median if season_median and season_median>0 else None,
            "starts":len(events),"efficiency":mean(scores)}

def composite_rating(percentiles):
    """SPR uses frozen, externally calculated percentile components."""
    if set(percentiles)!=set(WEIGHTS) or any(not isfinite(v) or not 0<=v<=100 for v in percentiles.values()):
        raise ValueError("Complete verified percentile components required")
    return sum(WEIGHTS[k]*percentiles[k] for k in WEIGHTS)
