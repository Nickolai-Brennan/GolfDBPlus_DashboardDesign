import unittest
from scoring import event_score, aggregate, field_quality, composite_rating, WEIGHTS

class ScoringTests(unittest.TestCase):
    def test_major_win(self):
        e = event_score(1,"major",50,750,750,True)
        self.assertAlmostEqual(e["sps"],1465*2.5)
        self.assertAlmostEqual(e["strength"],1465)

    def test_best_n(self):
        events = [event_score(1,"standard",50,500,500,True)]*20
        a = aggregate(events)
        self.assertLessEqual(a["best10"],a["best12"])
        self.assertLessEqual(a["best12"],a["best15"])
        self.assertLessEqual(a["best15"],a["sps"])
        self.assertIsNone(a["majors"])

    def test_invalid_quality(self):
        with self.assertRaises(ValueError):
            event_score(1,"major",101,750,750)

    def test_baseline(self):
        self.assertAlmostEqual(field_quality(*([100]*6)),100)
        self.assertAlmostEqual(composite_rating(dict.fromkeys(WEIGHTS,80)),80)

if __name__ == "__main__":
    unittest.main()
