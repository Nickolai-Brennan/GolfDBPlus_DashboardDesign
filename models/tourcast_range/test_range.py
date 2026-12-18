import unittest
from range_acquire import band,summarize
class Tests(unittest.TestCase):
    def test_bands(self):
        self.assertEqual(band(50),'50-100 yd (upper exclusive)');self.assertEqual(band(300),'300+ yd')
    def test_summary(self):
        r=dict(event='E',player='P',session='S',shot='1',season=2026,carry_yd=210,ball_speed=150)
        self.assertEqual(len(summarize([r])),4)
        with self.assertRaises(ValueError):summarize([r,r])
if __name__=='__main__':unittest.main()
