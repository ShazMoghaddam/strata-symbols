# Contributing

Thanks for taking an interest. Bug reports, symbol requests and fixes are all welcome.

## Reporting a bug

Open an issue with the symbol, the settings you used (preset, lines, angle, effect) and your browser. A screenshot or the exported SVG helps a lot.

## Making a change

1. Fork the repo and create a branch from `main`.
2. Open `index.html` in a browser. There's no build step.
3. Make your change:
   - **Engine:** edit `src/engine.js`, then copy the same change into the engine block inside `index.html`, so the page and the scripts stay identical.
   - **New symbols or outlines:** update `src/gen2.py` and rebuild `src/strata.json` (`pip install fonttools shapely`, then `python3 src/gen2.py`). Regenerate the matching files in `svg/` and `sprite.svg`, and update the counts in the README table.
4. Run the checks:
   ```bash
   node scripts/check.js
   node src/contact-sheet.js   # then open sheet.svg and look over every symbol
   ```
5. Add a line under a new `Unreleased` heading in [CHANGELOG.md](CHANGELOG.md).
6. Open a pull request that explains what changed and why, with a before and after image for anything visual.

## Style

- Keep the page dependency-free apart from JSZip for ZIP export.
- New geometric shapes should sit on the same 100 × 100 grid and optical weight as the existing ones.
- Letters, numbers and typographic symbols come from Inter, so changes there must stay within the SIL Open Font License.

By contributing, you agree your code is released under the [MIT licence](LICENSE).
