"""Test trusted, checked-in worked examples; never evaluate user input."""
import ast, json, math, pathlib, unittest, operator
ROOT=pathlib.Path(__file__).resolve().parents[1]/"resources-data"
CATEGORIES="alg stat prob calc la anly golf gdb ml base".split()
OPS={ast.Add:operator.add,ast.Sub:operator.sub,ast.Mult:operator.mul,ast.Div:operator.truediv}
FUNCS={k:getattr(math,k) for k in ("sqrt","log","sin","cos","acos","exp","floor")}
FUNCS.update(ln=math.log,pow=pow,min=min,max=max,abs=abs)
def evaluate(expression,variables):
    def walk(n):
        if isinstance(n,ast.Constant) and type(n.value) in (int,float):return n.value
        if isinstance(n,ast.Name):return variables[n.id]
        if isinstance(n,ast.BinOp):return OPS[type(n.op)](walk(n.left),walk(n.right))
        if isinstance(n,ast.UnaryOp) and isinstance(n.op,ast.USub):return -walk(n.operand)
        if isinstance(n,ast.Call) and isinstance(n.func,ast.Name) and not n.keywords:return FUNCS[n.func.id](*map(walk,n.args))
        raise ValueError("Unsupported expression")
    return walk(ast.parse(expression,mode="eval").body)
class RegistryTests(unittest.TestCase):
    def test_registry(self):
        seen=set()
        for category in CATEGORIES:
            for e in json.loads((ROOT/(category+".json")).read_text()):
                with self.subTest(id=e["id"]):
                    self.assertNotIn(e["id"],seen);seen.add(e["id"])
                    self.assertTrue(e["models"])
                    x=e["workedExample"]
                    self.assertEqual(len(x["args"]),len(x["values"]))
                    actual=evaluate(x["expression"],dict(zip(x["args"],x["values"])))
                    self.assertTrue(math.isclose(actual,x["expected"],rel_tol=1e-8,abs_tol=1e-8),(actual,x["expected"]))
        self.assertGreaterEqual(len(seen),80)
if __name__=="__main__":unittest.main()
