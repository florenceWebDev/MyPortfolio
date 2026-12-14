# Florence Gutierrez Portfolio

A static portfolio with a homepage and individual project pages. [Published portfolio](https://florencewebdev.github.io/MyPortfolio/)

## Preview locally

From the repository root, run a static server:

~~~powershell
python -m http.server 8000 --bind 127.0.0.1
~~~

Open [the local preview](http://127.0.0.1:8000/). The site has no application build step. A different static server can serve the same directory.

## Project structure

- [index.html](index.html) is the homepage and [projects](projects) contains the individual project pages.
- [Shared styles](assets/css/styles.css), [homepage JavaScript](assets/js/main.js), and [project page JavaScript](assets/js/project-pages.js) control the layout and interactions.
- [scripts/build_cv.py](scripts/build_cv.py) is used when refreshing the downloadable CV.

Check the affected links and relative asset paths before publishing. GitHub Pages serves the site under `/MyPortfolio/`. See [AGENTS.md](AGENTS.md) for editing and verification.
