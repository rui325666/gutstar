#include "GUTstar.h"

#include <iostream>

int main() {
    using namespace gutstar;

    // Two regions have equally mixed classes. VIP favors the parent because
    // twice the fraction of samples there is marked for connectivity.
    const double entropy = normalizedEntropy(freePosterior(0.4, 0.4));
    const auto weights = regionalWeights({{entropy, 0.25}, {entropy, 0.50}});
    const State reverse_chain[] = {{5, 0}, {6, 0}};
    const auto chosen = secondBeaconIndex({{weights[0]}, {weights[1]}});
    const TriEllipsoidalDomain ted({0, 0}, {2, 0}, reverse_chain[chosen],
                                   {8, 0}, entropy);
    const auto axes = ted.majorAxes();
    const State sample{4, 2};
    const bool collision_free = true;  // Supplied by the caller in this example.
    std::cout << "Reverse candidate index = " << chosen << '\n'
              << "Major axes (link, forward, reverse) = "
              << axes.link << ", " << axes.forward << ", " << axes.reverse << '\n'
              << "Eligible for biased sampling = " << std::boolalpha
              << ted.eligible(sample, collision_free) << '\n';
}
