# [Labs](https://twbarber.com/labs/)

Interactive experiments by Tyler Barber. The index and each experiment run as static files. GitHub Pages serves the root of the main branch.

## Preview locally

Run `python3 -m http.server 8137 --bind 127.0.0.1` from the repository root and open [the index](http://127.0.0.1:8137/).

## Add an experiment

Create a folder with its own `index.html`. Link back to `../` and use relative asset paths. Add an article to the main index with a preview, a short question and a link to the experiment. Keep large files inside the experiment so the index stays quick to load.

## Digital Rain

The viewer bundles all 300 frames in one HTML file. Its six small WebP previews come from frame nine of each Herdr capture. The reference excerpt comes from [Ian Failes’s interview with the original effects team](https://beforesandafters.com/2019/03/27/secrets-of-the-matrix-code/).

[Compare iterations 03 and 06 at quarter speed](https://twbarber.com/labs/digital-rain/#left=3&right=6&rate=.25). Use **Copy frame link** to pause and share the current comparison, including zoom and pan.
