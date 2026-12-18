# Zhuang Research Lab website

Initial review version of Guangsheng Zhuang's academic site, migrated from the public pages in the December 18, 2026 WordPress content export. The original XML and its account metadata are not included in this public repository.

## Run locally

No package installation or build step is needed: serve this directory with `python3 -m http.server 8000`, and open http://localhost:8000.

## GitHub Pages

In repository Settings → Pages, select Deploy from a branch, main, /(root). This is intended as a review website at loveears.github.io. Do not set a custom domain until the design, content, and media have been checked.

## Migration status

- Existing public page paths retained, including /contact/ for publications.
- Bibliography filters support year and keyword search.
- All website images are hosted in this repository, including 116 migrated and optimized WebP images. WordPress media hosting is no longer required by the current website.
- Software & data is now part of News; the former /software/ path redirects there. Confirm remaining repository links and prospective-student contact information.
- This first version uses plain HTML/CSS/JS for a zero-build deployment. It can be refactored to Astro later.

- Facilities galleries display locally hosted optimized photos in compact responsive grids. The lab-operation video is hosted directly in `assets/media/` as an optimized MP4 with a poster image.
