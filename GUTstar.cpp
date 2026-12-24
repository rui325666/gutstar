#include "GUTstar.h"

#include <algorithm>
#include <cmath>
#include <limits>
#include <stdexcept>
#include <utility>

namespace gutstar {
namespace {

void checkUnit(double x) {
    if (!(x >= 0.0 && x <= 1.0)) {
        throw std::invalid_argument("Expected a finite value in [0, 1]");
    }
}

void checkState(const State& x, std::size_t dimension) {
    if (dimension == 0 || x.size() != dimension) {
        throw std::invalid_argument("States must have the same positive dimension");
    }
    for (double v : x) {
        if (!std::isfinite(v)) {
            throw std::invalid_argument("State coordinates must be finite");
        }
    }
}

double distance(const State& a, const State& b) {
    double norm = 0.0;
    for (std::size_t i = 0; i < a.size(); ++i) {
        norm = std::hypot(norm, a[i] - b[i]);
    }
    if (!std::isfinite(norm)) {
        throw std::overflow_error("Euclidean distance exceeds double range");
    }
    return norm;
}

}  // namespace

double freePosterior(double free_density, double obstacle_density) {
    if (!std::isfinite(free_density) || !std::isfinite(obstacle_density) ||
        free_density < 0.0 || obstacle_density < 0.0) {
        throw std::invalid_argument("Densities must be finite and nonnegative");
    }
    const double scale = std::max(free_density, obstacle_density);
    if (scale == 0.0) {
        throw std::domain_error("Both class densities are zero");
    }
    // Scaling cancels in the ratio and prevents overflow in the denominator.
    const double f = free_density / scale;
    return f / (f + obstacle_density / scale);
}

double normalizedEntropy(double p) {
    checkUnit(p);
    if (p == 0.0 || p == 1.0) {
        return 0.0;
    }
    const double h = -(p * std::log2(p) + (1.0 - p) * std::log2(1.0 - p));
    return std::clamp(h, 0.0, 1.0);
}

std::vector<double> regionalWeights(const std::vector<Region>& regions) {
    if (regions.empty()) {
        throw std::invalid_argument("At least one region is required");
    }
    // Normalize U_i * marked_fraction_i in log space to retain small products.
    const double neg_inf = -std::numeric_limits<double>::infinity();
    std::vector<double> weights;
    weights.reserve(regions.size());
    double peak = neg_inf;
    for (const auto& region : regions) {
        checkUnit(region.entropy);
        checkUnit(region.marked_fraction);
        double log_score = neg_inf;
        if (region.entropy > 0.0 && region.marked_fraction > 0.0) {
            log_score = std::log(region.entropy) + std::log(region.marked_fraction);
        }
        weights.push_back(log_score);
        peak = std::max(peak, log_score);
    }
    if (peak == neg_inf) {
        throw std::domain_error("Zero total regional weight");
    }
    double sum = 0.0;
    for (auto& w : weights) {
        w = std::exp(w - peak);
        sum += w;
    }
    for (auto& w : weights) {
        w /= sum;
    }
    return weights;
}

std::size_t secondBeaconIndex(const std::vector<Candidate>& chain) {
    if (chain.empty() || chain.size() > 3) {
        throw std::invalid_argument("Expected one to three reverse candidates");
    }
    std::size_t best = 0;  // Fall back to the reverse endpoint if all are goals.
    double highest = -1.0;
    for (std::size_t i = 0; i < chain.size(); ++i) {
        checkUnit(chain[i].weight);
        if (!chain[i].is_goal && chain[i].weight > highest) {
            best = i;
            highest = chain[i].weight;
        }
    }
    return best;
}

TriEllipsoidalDomain::TriEllipsoidalDomain(State start, State b1, State b2,
                                           State goal, double entropy_at_b2)
    : start_(std::move(start)), b1_(std::move(b1)), b2_(std::move(b2)),
      goal_(std::move(goal)) {
    checkUnit(entropy_at_b2);
    const auto dim = start_.size();
    checkState(start_, dim);
    checkState(b1_, dim);
    checkState(b2_, dim);
    checkState(goal_, dim);

    const double cs = distance(start_, b1_);
    const double cl = distance(b1_, b2_);
    const double cg = distance(b2_, goal_);
    const double total = cs + cl + cg;
    if (!std::isfinite(total)) {
        throw std::overflow_error("Total estimated cost exceeds double range");
    }
    if (total == 0.0) {
        throw std::domain_error("The cost ratio requires a positive total cost");
    }
    gamma_ = (cl + cg) / total;
    expansion_ = 1.0 + gamma_ * entropy_at_b2;
    const double d = expansion_ * cl;
    axes_ = {d, cs + d, cg + d};
    if (!std::isfinite(axes_.forward) || !std::isfinite(axes_.reverse)) {
        throw std::overflow_error("Expanded major axis exceeds double range");
    }
    focal_distances_ = {cl, distance(start_, b2_), distance(b1_, goal_)};
}

Membership TriEllipsoidalDomain::geometry(const State& sample) const {
    checkState(sample, start_.size());
    const double ds = distance(sample, start_);
    const double d1 = distance(sample, b1_);
    const double d2 = distance(sample, b2_);
    const double dg = distance(sample, goal_);
    // An axis equal to the focal separation defines an empty open ellipsoid.
    return {
        axes_.link > focal_distances_.link && d1 + d2 < axes_.link,
        axes_.forward > focal_distances_.forward && ds + d2 < axes_.forward,
        axes_.reverse > focal_distances_.reverse && d1 + dg < axes_.reverse
    };
}

bool TriEllipsoidalDomain::eligible(const State& sample, bool collision_free) const {
    const auto membership = geometry(sample);
    return collision_free && membership.any();
}

}  // namespace gutstar
