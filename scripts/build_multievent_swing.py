"""Portable Parquet precomputation; source radar units preserved."""
import argparse
from pathlib import Path
import numpy as np
import pandas as pd
import pyarrow.parquet as pq
RADAR=['ball_speed','club_speed','smash_factor','spin_rate','apex_height','flight_time']
KEYS=['season','tournament_id','player_id','category']
def build(paths,out):
    parts=[]
    for path in paths:
        for batch in pq.ParquetFile(path).iter_batches(batch_size=100000,columns=['season','tournament_id','player_id','stroke_type','from_code',*RADAR]):
            d=batch.to_pandas()
            d=d.loc[d.stroke_type.eq('STROKE') & d.player_id.notna() & d.tournament_id.notna()].copy()
            d['category']=np.where(d.from_code.eq('OTB'),'OTT (club unknown)','Non-tee (club unknown)')
            d['n_strokes']=1
            for k in RADAR:
                v=pd.to_numeric(d[k],errors='coerce');v=v.where(np.isfinite(v)&v.gt(0))
                d[k+'_count']=v.notna().astype(int);d[k+'_sum']=v.fillna(0);d[k+'_sumsq']=v.fillna(0)**2
            cols=['n_strokes']+[k+s for k in RADAR for s in ('_count','_sum','_sumsq')]
            parts.append(d.groupby(KEYS,as_index=False)[cols].sum())
    if not parts:raise ValueError('No input batches')
    raw=pd.concat(parts,ignore_index=True)
    def fold(keys):
        d=raw.groupby(keys,as_index=False)[cols].sum()
        for k in RADAR:
            n=d[k+'_count'];s=d[k+'_sum'];q=d[k+'_sumsq']
            d[k+'_mean']=s/n.where(n>0)
            d[k+'_std']=np.sqrt(((q-s*s/n.where(n>0))/(n-1).where(n>1)).clip(lower=0))
        return d
    out.mkdir(parents=True,exist_ok=True)
    event=fold(KEYS);season=fold(['season','player_id','category']);career=fold(['player_id','category'])
    old=season[season.season.eq(2025)].copy();old['baseline_version']='2025-all-events-v1'
    current=season[season.season.eq(2026)]
    keys=['player_id','category']
    comp=current.merge(old[keys+[k+s for k in RADAR for s in ('_count','_mean')]],on=keys,how='left',suffixes=('_current','_baseline'),validate='one_to_one')
    for k in RADAR:
        eligible=(comp[k+'_count_current']>=5)&(comp[k+'_count_baseline']>=5)
        comp[k+'_change']=(comp[k+'_mean_current']-comp[k+'_mean_baseline']).where(eligible)
    comp['baseline_version']='2025-all-events-v1'
    for name,d in [('event_swing_metrics',event),('season_swing_metrics',season),('career_swing_metrics',career),('frozen_2025_player_baselines',old),('2026_vs_2025_player_comparisons',comp)]:
        d.to_csv(out/(name+'.csv'),index=False)
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('paths',nargs='+',type=Path);p.add_argument('--output-dir',required=True,type=Path);a=p.parse_args();build(a.paths,a.output_dir)
