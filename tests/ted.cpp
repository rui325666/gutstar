#include "GUTstar.h"

#include <cmath>
#include <iostream>
#include <limits>
#include <stdexcept>

namespace {
using namespace gutstar;

void require(bool ok, const char* message) {
    if (!ok) {
        throw std::runtime_error(message);
    }
}

void near(double actual, double expected) {
    require(std::abs(actual - expected) < 1e-12, "Unexpected numeric result");
}

template <typename Exception, typename F>
void expectThrow(F f) {
    try {
        f();
    } catch (const Exception&) {
        return;
    }
    throw std::runtime_error("Expected exception was not thrown");
}

void uncertaintyAndSelection() {
    const double huge = std::numeric_limits<double>::max();
    near(freePosterior(huge, huge), 0.5);
    near(freePosterior(1, 3), 0.25);
    near(normalizedEntropy(0), 0);
    near(normalizedEntropy(1), 0);
    near(normalizedEntropy(0.5), 1);
    near(normalizedEntropy(0.25), 0.811278124459133);

    const auto plain = regionalWeights({{0.5}, {1.0}});
    near(plain[0], 1.0 / 3.0);
    const auto vip = regionalWeights({{1, 0.25}, {1, 0.5}, {0, 1}});
    near(vip[0], 1.0 / 3.0);
    near(vip[1], 2.0 / 3.0);
    near(vip[2], 0);
    const auto tiny = regionalWeights({{1e-240, 1e-240}, {1e-240, 1e-240}});
    near(tiny[0], 0.5);
    require(secondBeaconIndex({{0.2}, {0.3}, {0.5, true}}) == 1, "Goal excluded");
    require(secondBeaconIndex({{0.1, true}, {0.9, true}}) == 0, "Goal fallback");
    require(secondBeaconIndex({{0.1}, {0.4}, {0.5}}) == 2, "Grandparent chosen");
    require(secondBeaconIndex({{0.5}, {0.5}}) == 0, "Stable tie break");
}

void geometryAndEligibility() {
    const TriEllipsoidalDomain ted({0, 0}, {2, 0}, {6, 0}, {8, 0}, 1);
    near(ted.gamma(), 0.75);
    near(ted.expansion(), 1.75);
    const auto axes = ted.majorAxes();
    near(axes.link, 7);
    near(axes.forward, 9);
    near(axes.reverse, 9);
    const auto center = ted.geometry({4, 2});
    require(center.link && center.forward && center.reverse, "Overlapping domains");
    require(ted.eligible({4, 2}, true), "Free interior sample");
    require(!ted.eligible({4, 2}, false), "Collision veto");
    require(!ted.eligible({4, 4}, true), "Outside domain");
    const auto left = ted.geometry({0.5, 0});
    require(!left.link && left.forward && !left.reverse, "Open left boundaries");
    const auto right = ted.geometry({7.5, 0});
    require(!right.link && !right.forward && right.reverse, "Open right boundaries");
    require(!ted.geometry({-1.5, 0}).any(), "Outer boundary excluded");

    // Non-collinear points distinguish the two outer axes and focal pairs.
    const TriEllipsoidalDomain bent({0, 0}, {3, 0}, {3, 4}, {3, 9}, 0);
    near(bent.majorAxes().link, 4);
    near(bent.majorAxes().forward, 7);
    near(bent.majorAxes().reverse, 9);
    const auto inside = bent.geometry({1.5, 2});
    require(!inside.link && inside.forward && !inside.reverse, "Bent forward domain");

    State start(32, 0), b1(32, 0), b2(32, 0), goal(32, 0);
    b1.back() = 2;
    b2.back() = 6;
    goal.back() = 8;
    const TriEllipsoidalDomain flat(start, b1, b2, goal, 0);
    require(!flat.geometry(b1).any(), "Collinear zero-entropy degeneracy");
    const TriEllipsoidalDomain expanded(start, b1, b2, goal, 1);
    require(expanded.geometry(b1).link, "All 32 coordinates participate");
}

void invalidInputs() {
    expectThrow<std::invalid_argument>([] { (void)freePosterior(-1, 1); });
    expectThrow<std::domain_error>([] { (void)freePosterior(0, 0); });
    expectThrow<std::invalid_argument>([] {
        (void)normalizedEntropy(std::numeric_limits<double>::quiet_NaN());
    });
    expectThrow<std::invalid_argument>([] { (void)regionalWeights({{1, 1.1}}); });
    expectThrow<std::domain_error>([] { (void)regionalWeights({{0}, {1, 0}}); });
    expectThrow<std::invalid_argument>([] { (void)secondBeaconIndex({}); });
    expectThrow<std::invalid_argument>([] {
        (void)secondBeaconIndex({{0.1}, {0.2}, {0.3}, {0.4}});
    });
    expectThrow<std::domain_error>([] {
        (void)TriEllipsoidalDomain({0}, {0}, {0}, {0}, 1);
    });
    expectThrow<std::invalid_argument>([] {
        (void)TriEllipsoidalDomain({0}, {1}, {2, 3}, {4}, 1);
    });
    const TriEllipsoidalDomain ted({0}, {1}, {2}, {3}, 1);
    expectThrow<std::invalid_argument>([&] { (void)ted.geometry({}); });
    expectThrow<std::invalid_argument>([&] {
        (void)ted.geometry({std::numeric_limits<double>::infinity()});
    });
}
}  // namespace

int main() {
    try {
        uncertaintyAndSelection();
        geometryAndEligibility();
        invalidInputs();
        std::cout << "GUT* reference tests passed\n";
    } catch (const std::exception& e) {
        std::cerr << e.what() << '\n';
        return 1;
    }
}
