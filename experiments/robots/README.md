# Robot experiments

The recordings show representative motions. The [summary table](../../docs/data/robots.csv) contains the planning statistics from the manuscript. Each row aggregates 30 trials with a fixed budget. The videos have different lengths and include motion execution. Use the table to compare planning deadlines.

| Key | Task | Space | Budget | GUT* | FIT* | EIT* |
| --- | --- | --- | --- | --- | --- | --- |
| ILS | DARKO, physical industrial shelf | 8D | 2 s | [Video](../../docs/assets/videos/shelf-gut.mp4) | [Video](../../docs/assets/videos/shelf-fit.mp4) | [Video](../../docs/assets/videos/shelf-eit.mp4) |
| KS | DARKO, physical kitchen shelf | 8D | 1 s | [Video](../../docs/assets/videos/kitchen-gut.mp4) | [Video](../../docs/assets/videos/kitchen-fit.mp4) | [Video](../../docs/assets/videos/kitchen-eit.mp4) |
| KP | Adam, simulated kitchen pan | 31D | 8 s | [Video](../../docs/assets/videos/adam-gut.mp4) | [Video](../../docs/assets/videos/adam-fit.mp4) | [Video](../../docs/assets/videos/adam-eit.mp4) |

A successful trial returns a collision-free plan within the budget. The budget excludes execution. Cost measures configuration-space path length. The release includes aggregate results and recordings only. Hardware commands and controller settings are outside this release.

