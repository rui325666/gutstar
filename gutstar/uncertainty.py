"""Evaluate the two KDEs at one region center with equal class priors.

Input points are already classified inliers, with one common bandwidth.
Uses Gaussian kernels in log space. No planner, robot or data collection is run.
"""
import argparse
import json
import math
from pathlib import Path


def log_kde(center, samples, bandwidth):
    if not center or not samples or not math.isfinite(bandwidth) or bandwidth <= 0:
        raise ValueError("Provide a nonempty center and samples and positive bandwidth")
    terms = []
    for sample in samples:
        if len(sample) != len(center):
            raise ValueError("Inconsistent sample dimensions")
        d = math.dist(center, sample) / bandwidth
        if not math.isfinite(d * d):
            raise ValueError("Non-finite squared distance")
        terms.append(-0.5 * d * d)
    peak = max(terms)
    normalizer = len(center) * (0.5 * math.log(2 * math.pi) + math.log(bandwidth))
    return peak + math.log(math.fsum(math.exp(t - peak) for t in terms) / len(terms)) - normalizer


def regional_uncertainty(center, free, obstacle, bandwidth):
    lf = log_kde(center, free, bandwidth)
    lo = log_kde(center, obstacle, bandwidth)
    ratio = math.exp(-abs(lf - lo))
    p = 1 / (1 + ratio) if lf >= lo else ratio / (1 + ratio)
    entropy = -sum(v * math.log2(v) for v in (p, 1 - p) if v > 0)
    return dict(log_density_free=lf, log_density_obstacle=lo, free_posterior=p, entropy_bits=entropy)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("region", type=Path, help="Path to a region JSON file")
    args = parser.parse_args()
    print(json.dumps(regional_uncertainty(**json.loads(args.region.read_text(encoding="utf-8"))), indent=2))

