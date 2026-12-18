"""Export standalone fixed worked examples, not general-purpose estimators."""
import json,pathlib,argparse,ast,re
from test_formula_registry import ROOT,CATEGORIES,evaluate
def export(out):
    out.mkdir(parents=True,exist_ok=True)
    for category in CATEGORIES:
        for e in json.loads((ROOT/(category+'.json')).read_text()):
            x=e['workedExample'];args=x['args'];values=x['values'];expr=x['expression']
            evaluate(expr,dict(zip(args,values)))
            if not all(re.fullmatch(r'[a-z][a-z0-9_]*',a) for a in args):raise ValueError('Invalid argument')
            py='from math import sqrt, log as ln, sin, cos, acos, exp, floor\n'
            py+='\n'.join(f'{a} = {v!r}' for a,v in zip(args,values))
            py+=f'\nprint({expr})\n'
            # PostgreSQL scalar equivalents; quote identifiers to avoid reserved words.
            sql_expr=re.sub(r'\b(min|max|pow)\s*\(',lambda m:{'min':'least','max':'greatest','pow':'power'}[m[1]]+'(',expr)
            sql_expr=re.sub(r'\b[a-z][a-z0-9_]*\b',lambda m:'"'+m[0]+'"' if m[0] in args else m[0],sql_expr)
            sql='WITH inputs AS (SELECT '+', '.join(f'{v}::double precision AS "{a}"' for a,v in zip(args,values))+') SELECT '+sql_expr+' AS result FROM inputs;\n'
            (out/(e['id']+'.py')).write_text(py)
            (out/(e['id']+'.sql')).write_text(sql)
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('output',type=pathlib.Path);export(p.parse_args().output)
