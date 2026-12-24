import unittest

from gutstar.uncertainty import regional_uncertainty


class RegionTest(unittest.TestCase):
    def test_equal_density(self):
        r = regional_uncertainty([0, 0], [[0, 1]], [[0, -1]], 0.1)
        self.assertAlmostEqual(r["free_posterior"], 0.5)
        self.assertAlmostEqual(r["entropy_bits"], 1.0)

    def test_average_not_count(self):
        r = regional_uncertainty([0], [[1]] * 7, [[-1]], 0.2)
        self.assertAlmostEqual(r["entropy_bits"], 1.0)

    def test_far_class(self):
        r = regional_uncertainty([0] * 32, [[0] * 32], [[200] * 32], 0.01)
        self.assertEqual(r["free_posterior"], 1.0)
        self.assertEqual(r["entropy_bits"], 0.0)

    def test_invalid_inputs(self):
        for obs, bandwidth in [([], 1), ([[1, 2]], 1), ([[1]], 0)]:
            with self.assertRaises(ValueError):
                regional_uncertainty([0], [[0]], obs, bandwidth)

