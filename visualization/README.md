# GUT* interactive walkthrough

[Back to GUT*](../README.md) · [中文讲解](README.zh-CN.md) · [Watch the experiments](../docs/assets/videos/GUT-overview.mp4)

Extract the repository and open [docs/index.html](../docs/index.html) in your browser. Keep the directory structure intact so that the page can read its figures, data and videos. On GitHub, download the repository first. The file viewer displays the HTML source.

## Follow one connection

![GUT* illustrated in three steps](../figures/readme/ted.gif)

1. Under **Method**, choose **Failed edge**. The red cross is where a connection between the two search trees strikes a wall. The two beacons sit on opposite sides.
2. Select **Build domain**. Set **Local uncertainty** to 0.20, then to 0.80. Watch the orange link ellipsoid expand toward the gap. The start, goal and beacons remain fixed.
3. Choose **Refine path**. The dashed line shows the first feasible route. The orange line shows how the route could be shortened.

The [geometry function](../docs/assets/js/domain.js) computes the initial single-goal domain. The tree branches, sample locations and paths are illustrative. Open **Equations and manuscript figures** below the diagram for the derivation.

## Compare the experiments

- In **Benchmarks**, select **Narrow passage** and **8D**. Compare **First path (s)** with **Success rate** for the same ten planners. The movie illustrates the obstacle layout in 2D.
- In **Robots**, switch between the two physical DARKO tasks and the simulated Adam task. Use the [recording index](../experiments/robots/README.md) to compare planners side by side.
- The [CSV files](../docs/data/) contain the aggregate results. The [embedded data](../docs/assets/js/data.js) uses `null` for infinite values. After editing a CSV file, run `python tools/sync_tables.py` from the repository root and refresh the release inventory with `python tools/refresh_manifest.py`.

## Local playback

If the browser blocks media when opening the HTML file directly, start a loopback server from the repository root.

```sh
python -m http.server 8000 --directory docs --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/` in that browser. Stop the server with Ctrl+C.
