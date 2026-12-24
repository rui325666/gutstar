#pragma once

#include <cstddef>
#include <vector>

// Standalone reference equations for GUT*. This is not a motion planner.
namespace gutstar {

using State = std::vector<double>;

// Inputs are the two class-conditional KDE densities at a region center.
[[nodiscard]] double freePosterior(double free_density, double obstacle_density);
[[nodiscard]] double normalizedEntropy(double free_posterior);

struct Region {
    double entropy;
    double marked_fraction = 1.0;  // Leave at one before VIP activation.
};

// Throws std::domain_error if there is no positive region score.
[[nodiscard]] std::vector<double> regionalWeights(const std::vector<Region>& regions);

struct Candidate {
    double weight;
    bool is_goal = false;
};

// Order: reverse endpoint, parent, grandparent. Omit missing ancestors.
// Returns an index into the supplied chain, not an index into the region list.
[[nodiscard]] std::size_t secondBeaconIndex(const std::vector<Candidate>& chain);

struct Axes {
    double link;
    double forward;
    double reverse;
};

struct Membership {
    bool link;
    bool forward;
    bool reverse;
    [[nodiscard]] bool any() const noexcept { return link || forward || reverse; }
};

// One goal, a fixed pair of beacons, and a freshly constructed Euclidean TED.
// The caller supplies four collision-free states in one configuration space.
class TriEllipsoidalDomain {
public:
    TriEllipsoidalDomain(State start, State b1, State b2, State goal,
                        double entropy_at_b2);

    [[nodiscard]] double gamma() const noexcept { return gamma_; }
    [[nodiscard]] double expansion() const noexcept { return expansion_; }
    [[nodiscard]] Axes majorAxes() const noexcept { return axes_; }

    // Geometry alone cannot determine collision status.
    [[nodiscard]] Membership geometry(const State& sample) const;
    [[nodiscard]] bool eligible(const State& sample, bool collision_free) const;

private:
    State start_, b1_, b2_, goal_;
    double gamma_, expansion_;
    Axes axes_, focal_distances_;
};

}  // namespace gutstar
