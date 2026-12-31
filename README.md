<h1 align="center">Guided Uncertainty Trees (GUT*)</h1>
<p align="center">
  <strong>High-Dimensional Motion Planning via Tri-Ellipsoidal Domains and Uncertainty Sampling</strong>
</p>

<p align="center">
  <a href="https://rui325666.github.io/gutstar/"><img src="figures/readme/project.svg" alt="Project website"></a>
  <a href="#experiments"><img src="figures/readme/results.svg" alt="Benchmarks"></a>
  <a href="experiments/robots/README.md"><img src="figures/readme/recordings.svg" alt="Robot videos"></a>
  <a href="docs/paper/GUT.pdf"><img src="figures/readme/paper.svg" alt="Paper PDF"></a>
</p>

<p align="center">
  <a href="#how-it-works"><img width="900" src="figures/readme/ted.gif" alt="Two trees fail to connect through a wall. Three sampling ellipsoids expand near a gap, and the planner finds and shortens a path."></a><br>
  <em>One planning cycle, illustrated. A failed connection guides the next batch of samples.</em><br>
  <a href="https://rui325666.github.io/gutstar/#interactive">EIT* vs. GUT*</a> · <a href="https://rui325666.github.io/gutstar/?lang=zh#interactive">中文交互演示</a><br>
  <a href="visualization/README.md">Interactive walkthrough</a> · <a href="visualization/README.zh-CN.md">中文讲解</a> · <a href="docs/assets/videos/GUT-overview.mp4">Watch the experiments</a>
</p>

**Two search trees reach opposite sides of a wall. The edge between them collides. Where should they try next?**

GUT* uses the failed connection to select two **beacons**, one on each tree. It builds a **tri-ellipsoidal domain (TED)** around them. Where nearby samples give conflicting evidence about obstacles, the domain widens. This gives the trees room to find a passage around the obstruction. Once they connect, new beacon pairs help shorten the path.

[Installation](#dependencies-and-installation) · [Simple usage](#simple-usage) · [Method](#how-it-works) · [Experiments](#experiments) · [Planner and code](#planner-and-code) · [FAQ](#faq) · [Manuscript](#manuscript) · [Citation](#citation)

## Dependencies and installation

### Get the project

Download and extract the repository, or clone it using the URL in the **Code** menu. Run the commands below from the directory containing `GUTstar.h`.

| To explore | What you need | Start here |
| --- | --- | --- |
| Interactive figures, experiments and videos | A web browser | Open [docs/index.html](docs/index.html) locally |
| Local uncertainty and result tables | Python 3.8+ with the standard library | [Python example](#estimate-local-uncertainty-in-python) |
| Beacon selection and TED geometry | CMake 3.14+ and a C++17 compiler | [C++ example](examples/ted.cpp) |

The C++ and Python examples implement selected equations from the manuscript. The original OMPL planner, benchmark runner, collision scenes and raw trial logs are outside this release.

### Build the C++ examples

```sh
cmake -S . -B build -DBUILD_TESTING=ON
cmake --build build --config Release
cd build
ctest -C Release --output-on-failure
cd ..
```

Run `./build/gutstar_example` with a single-configuration generator or `.\build\Release\gutstar_example.exe` with Visual Studio. The [build notes](NATIVE.md) describe the inputs and numerical conventions.

## Simple usage

### Explore a query in the browser

1. Open [docs/index.html](docs/index.html) from the extracted folder and choose **Method**. Watch the [22-second video](docs/assets/videos/GUT-method-en.mp4) or jump to **Biased sampling** at 0:11.
2. Expand **Interactive diagram**, switch to **GUT\* method** and select **Search and check**. The reverse tree reaches Start before the forward search checks the proposed route. A red cross marks the failed check, followed by two beacons.
3. Choose **Build domain** and move **Local uncertainty** from 0.2 to 0.8. The beacons stay fixed while the three ellipsoids expand.
4. Select **Refine path** to compare the first feasible path with a shorter one.

### Estimate local uncertainty in Python

```sh
python -m gutstar.uncertainty configs/region.json
python -m unittest discover -s tests
```

The [sample input](configs/region.json) contains two free states and two colliding states. At the region center, the estimated probability of free space is **0.6841** and the binary entropy is **0.8999 bits**. Try moving both obstacle samples farther away. As the evidence shifts toward free space, the entropy falls.

### Construct a sampling domain in C++

```cpp
#include "GUTstar.h"

int main() {
    const double u = gutstar::normalizedEntropy(0.5);
    const gutstar::TriEllipsoidalDomain ted({0, 0}, {2, 0}, {6, 0}, {8, 0}, u);
    const bool collision_free = true;  // A collision checker supplies this flag.
    return ted.eligible({4, 2}, collision_free) ? 0 : 1;
}
```

Here the start, two beacons and goal lie on a line. With equal evidence for the two classes, entropy reaches one bit. The link ellipsoid has a major axis of length 7, and both outer ellipsoids have major axes of length 9. The [complete example](examples/ted.cpp) also shows how to choose the second beacon.

## How it works

### 1. Find a beacon pair after a failed connection

GUT* takes the forward endpoint of the lowest-cost eligible failed edge as its first beacon. For the second, it compares the regional weights of the reverse endpoint, its parent and its grandparent, when available. It prefers the highest-weight candidate that is not a goal.

![A failed edge, candidate beacons and the first feasible connection](figures/readme/intro_final_ted.png)

### 2. Build the tri-ellipsoidal domain

The link ellipsoid spans the two beacons. The forward ellipsoid connects the start to the second beacon, and the reverse ellipsoid connects the first beacon to the goal. The three overlap, so a sample can help the trees approach the gap from either side.

![The three pairs of foci and the resulting sampling domain](figures/readme/est_final_ted.png)

For the collinear [C++ example](examples/ted.cpp), increasing uncertainty at the second beacon changes the full major-axis lengths as follows.

| Local entropy (bits) | Link | Forward | Reverse |
| ---: | ---: | ---: | ---: |
| 0.00 | 4.0 | 6.0 | 6.0 |
| 0.50 | 5.5 | 7.5 | 7.5 |
| 1.00 | 7.0 | 9.0 | 9.0 |

At zero entropy these particular ellipsoids collapse to line segments. The example uses strict interior tests, so the degenerate domain admits no samples.

### 3. Decide where to sample

Separate kernel density estimates describe nearby free and colliding states. With equal class priors, the entropy peaks where the two densities agree. Once value-informed prioritization activates, GUT* multiplies each region's entropy by the fraction of samples marked by the search and normalizes these scores. The experiments reserve 30% of samples for uniform exploration.

![How local uncertainty and connectivity affect the sampling distribution](figures/readme/biased_sampling_ted.png)

### 4. Refine the first path

After the first connection, GUT* also draws beacon pairs from the current path. **Twisted** targets sharp bends, **Whitelist** uses validated edges, and **Uncertainty** favors ambiguous regions. **Ratio** places beacons at 30% and 70% of the path cost. **Random** adds variety to the choice of pairs.

![Planner architecture with forward search, reverse search and sampling](figures/readme/general_diagram_ted.png)

## Experiments

### Simulation

#### All 16 simulation tasks

Across four obstacle layouts and four dimensions, GUT* had the lowest median time to the first path in all 16 cases. The manuscript reports 100 trials per planner per case, with ten planners. Comparing against the fastest alternative in each case and averaging the 16 percentage reductions gives **38.91%**.

The table reports GUT* median time to the first feasible path in seconds. Select a layout to view its 2D recording.

| Environment | 4D | 8D | 16D | 32D |
| --- | ---: | ---: | ---: | ---: |
| [Narrow passage](docs/assets/videos/NP.mp4) | 0.0150 | 0.0555 | 0.0417 | 0.0591 |
| [Random rectangles](docs/assets/videos/RR.mp4) | 0.0930 | 0.6795 | 0.1649 | 0.2509 |
| [Dividing walls](docs/assets/videos/DW.mp4) | 0.1002 | 0.1405 | 0.3606 | 0.0694 |
| [Repeating rectangles](docs/assets/videos/RP.mp4) | 0.0289 | 0.3124 | 0.1455 | 0.8867 |

For example, in the 8D narrow passage, the median fell from 0.1579 s for FIT* to 0.0555 s for GUT*. Success rates tell a different story in the 16D repeating rectangles, where GUT* solved 96 of 100 trials and RRT-Connect solved 99. [Compare all ten planners](docs/data/benchmarks.csv).

#### Obstacle geometries in 2D

<p align="center">
  <img width="920" src="figures/readme/benchmarks.gif" alt="GUT* searches a narrow passage, random rectangles, dividing walls and repeating rectangles."><br>
  <em>Four 2D searches. Playback speeds vary by panel. The timing table above uses separate 4D to 32D runs.</em>
</p>

#### OpenRAVE manipulation

GUT* solved all trials in the three OpenRAVE tasks. The first-path time and final path cost below are medians. Each task name links to its recording.

| Task | Space | Budget | First path | Final cost |
| --- | ---: | ---: | ---: | ---: |
| [Single-arm bookshelf](docs/assets/videos/SB.mp4) | 7D | 10 s | 1.6381 s | 6.5063 |
| [Dual-arm bookshelf](docs/assets/videos/DB.mp4) | 14D | 12 s | 0.1920 s | 10.7926 |
| [Dual-arm cage](docs/assets/videos/DC.mp4) | 14D | 15 s | 0.8053 s | 15.0153 |

In the dual-arm bookshelf task, FIT* took longer to find its first path (0.3499 s) but reached a slightly lower median cost at 12 s (10.7305). [See the 30 OpenRAVE results](docs/data/openrave.csv).

### Physical robots and humanoid simulation

<p align="center">
  <a href="experiments/robots/README.md"><img width="900" src="figures/readme/robots.gif" alt="DARKO transports a container and picks up food on physical shelves. Adam handles a pan in simulation."></a><br>
  <em>From left to right, DARKO at the industrial shelf, DARKO at the kitchen shelf and Adam in simulation. Clips are shortened and accelerated.</em>
</p>

#### Robot motion sequences and path costs

Each cell gives the **planning success rate** and **median path cost** for one planner. Select a result to watch a representative motion.

| Task | Space | Budget | GUT* | FIT* | EIT* |
| --- | ---: | ---: | ---: | ---: | ---: |
| DARKO · industrial shelf | 8D | 2 s | [96.67% / 17.4511](docs/assets/videos/shelf-gut.mp4) | [76.67% / 25.6709](docs/assets/videos/shelf-fit.mp4) | [70.00% / 27.5923](docs/assets/videos/shelf-eit.mp4) |
| DARKO · kitchen shelf | 8D | 1 s | [96.67% / 8.2421](docs/assets/videos/kitchen-gut.mp4) | [86.67% / 10.0917](docs/assets/videos/kitchen-fit.mp4) | [83.33% / 11.6277](docs/assets/videos/kitchen-eit.mp4) |
| Adam · simulated pan task | 31D | 8 s | [93.33% / 27.8637](docs/assets/videos/adam-gut.mp4) | [70.00% / 41.9697](docs/assets/videos/adam-fit.mp4) | [53.33% / 47.2337](docs/assets/videos/adam-eit.mp4) |

A successful trial returns a collision-free plan within the stated budget. Each planner had 30 trials per task. The clock stops before motion execution. Path cost measures length in configuration space.

![Robot tasks, representative motion sequences and aggregate outcomes](figures/readme/combine.png)

[All nine robot videos](experiments/robots/README.md) · [Robot results in CSV](docs/data/robots.csv) · [Supplementary video](docs/assets/videos/GUT-overview.mp4)

## Planner and code

### Robot experiment settings

The [experiment settings](configs/benchmark-settings.json) record a collision-checking resolution of `0.0005` for the robot tasks. The [video index](experiments/robots/README.md) maps each recording to its planner and time budget.

- **Industrial shelf** — DARKO lifts a container from a conveyor and inserts it into a shelf slot with at most 5 mm of clearance.
- **Kitchen shelf** — DARKO reaches through clutter to pick up food and place it in a pot.
- **Kitchen pan** — In simulation, Adam holds the pan with one arm while the other moves the lid. Both arms must avoid the environment and each other.

### Repository guide

| Path | Contents |
| --- | --- |
| [GUTstar.h](GUTstar.h) · [GUTstar.cpp](GUTstar.cpp) | C++17 functions for entropy, regional weights, second-beacon selection and initial TED membership |
| [gutstar/](gutstar/) · [configs/](configs/) | Python density and entropy estimates, example input and experiment settings |
| [examples/](examples/) · [tests/](tests/) | C++ example, CTest checks and Python unit tests |
| [visualization/](visualization/) · [figures/readme/](figures/readme/) | English and Chinese walkthroughs, animations and figures |
| [experiments/robots/](experiments/robots/) | Physical and simulated manipulation tasks |
| [docs/](docs/) | Offline project page, manuscript, recordings and result tables |
| [tools/](tools/) | Package verification, table synchronization and file inventory |

## FAQ

**Can I reproduce the reported timings with the examples?**

The examples evaluate individual equations. Repeating the original trials requires the research planner and its experimental environment. To check the files and recompute the 38.91% reduction from the manuscript tables, run the following command on a fresh copy.

```sh
python tools/verify_package.py
```

**What does `inf` mean in the tables?**

An unsolved trial receives infinite time and cost in the geometric and OpenRAVE benchmarks. The CSV files retain `inf`, and the interactive tables display ∞.

**Can I explore the project offline?**

Yes. Extract the whole directory and open `docs/index.html` in a browser. Use **中文** to switch languages. If a browser restricts local media, follow the [local server instructions](visualization/README.md).

## Manuscript

**GUT\*: High-Dimensional Motion Planning via Tri-Ellipsoidal Domains and Uncertainty Sampling**

Liding Zhang, Rui Xue, Zhenshan Bing, Fan Wu, Qinglei Hu, Jian Huang, Zhonghua Miao, Fuchun Sun and Alois Knoll.

[Read the manuscript](docs/paper/GUT.pdf) · [Download BibTeX](docs/paper/GUT.bib)

## Citation

```bibtex
@unpublished{zhang2026gut,
  title  = {{GUT*}: High-Dimensional Motion Planning via Tri-Ellipsoidal Domains and Uncertainty Sampling},
  author = {Zhang, Liding and Xue, Rui and Bing, Zhenshan and Wu, Fan and Hu, Qinglei and Huang, Jian and Miao, Zhonghua and Sun, Fuchun and Knoll, Alois},
  year   = {2026},
  note   = {Research manuscript}
}
```
