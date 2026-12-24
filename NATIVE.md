# GUT* numerical reference

This C++17 component was written for the project page from Sections III and IV of _GUT*: High-Dimensional Motion Planning via Tri-Ellipsoidal Domains and Uncertainty Sampling_. It implements a subset of the manuscript's equations. The original experimental planner and its benchmark harness are outside the scope of this module.

## Run the example and tests

From the folder containing `GUTstar.h`, use CMake 3.14 or newer and a C++17 compiler. The only dependency is the C++ standard library.

```sh
cmake -S . -B build -DBUILD_TESTING=ON
cmake --build build --config Release
cd build
ctest -C Release --output-on-failure
./gutstar_example
```

For multi-configuration generators, run the example from the Release subdirectory. The example selects candidate index 1, prints full major-axis lengths of 7, 9 and 9, and accepts a collision-free sample at (4, 2). The values are illustrative.

## Inputs and scope

- Supply the two class-conditional KDE densities to `freePosterior`. The priors are equal. `normalizedEntropy` computes the binary entropy in bits.
- `regionalWeights` normalizes entropy times the fraction of marked samples in each region. The fraction defaults to one before value-informed prioritization (VIP) activates. An undefined posterior or zero total weight raises `std::domain_error`.
- `secondBeaconIndex` considers the reverse endpoint and up to two ancestors. It excludes goals unless all candidates are goals, when it returns index zero. For tied scores this implementation chooses the first eligible candidate.
- Supply the start, first beacon, selected second beacon, goal and the second beacon's regional entropy to `TriEllipsoidalDomain`. This constructs the initial domain for one goal using Euclidean distances. `geometry` uses strict open bounds on the sum of distances to each pair of foci. `eligible` also requires the caller's collision-free flag.

The caller supplies the first beacon, class density estimates, connectivity marks and collision checks. There is no search tree, sampling loop, domain reuse, multi-goal bookkeeping, or post-solution refinement. The example cannot reproduce the paper's timing or success-rate results.
