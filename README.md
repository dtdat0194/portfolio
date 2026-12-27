# Dat Dao — Portfolio

A zero-build static portfolio for GitHub Pages. The site uses four tabs — Home, Research, Publications, and News — with the CATFISH Vanguard navy and crimson palette.

Live site: [https://dtdat0194.github.io/portfolio/](https://dtdat0194.github.io/portfolio/)

## What this is

- Native HTML, modular CSS, and ES modules. No bundler and no runtime libraries.
- Hash-routed tabs (`#home`, `#research`, `#publications`, `#news`) that work on GitHub Pages.
- Relative asset paths, so the same files work at `/` locally and at `/portfolio/` on GitHub Pages.
- Public-safe copy only. CATFISH Vanguard and Bright Machines stay at a high-level walkthrough.

## Local preview

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/). ES modules need HTTP; opening `index.html` as a file will not load the scripts.

## Layout

```
index.html              Page structure, tabs, and copy
styles.css              Imports the modular stylesheets
styles/                 Tokens, tabs, components, robot arm, motion
js/                     Main entry, tabs, lightbox, arm motion
data/                   Editable structured records
fonts/                  Self-hosted Archivo, Source Sans 3, IBM Plex Mono
images/dat-dao-robot.png
images/figures/         Public research figures
images/logos/           Affiliation and project logos, including Bright Machines light-theme assets
videos/tracegen.mp4     TraceGen video
```

## Editing

See [EDITING_GUIDE.md](EDITING_GUIDE.md). Update the matching `data/` file and the visible copy in `index.html` together.

## Deployment

GitHub Pages: deploy from `main`, folder `/ (root)`. Details are in [GITHUB_SETUP.md](GITHUB_SETUP.md).
