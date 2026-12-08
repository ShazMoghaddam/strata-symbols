<p align="center">
  <img src="assets/banner.png" alt="Strata: 183 layered-line symbols. The word Strata and eight symbols drawn in rounded print lines on a black and blue background" width="100%">
</p>

<p align="center">
  <a href="https://github.com/ShazMoghaddam/strata-symbols/actions/workflows/check.yml"><img src="https://github.com/ShazMoghaddam/strata-symbols/actions/workflows/check.yml/badge.svg" alt="Check"></a>
  <a href="https://shazmoghaddam.github.io/strata-symbols/"><img src="https://img.shields.io/badge/live-kit-2f45d9" alt="Live kit"></a>
  <img src="https://img.shields.io/badge/symbols-183-0c0d0f" alt="183 symbols">
  <img src="https://img.shields.io/badge/dependencies-0-2f45d9" alt="No dependencies">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-555" alt="MIT licence"></a>
</p>

# Strata Symbol Kit

**183 layered-line symbols, letters and numbers for designers and creators.**
Every mark is sliced into rounded print lines, the way a 3D printer builds an object. Tune the lines, angle and colour in the browser, then export clean vectors.

**[Open the live kit →](https://shazmoghaddam.github.io/strata-symbols/)**

![Strata Symbol Kit, light theme](docs/preview-light.png)

## What's inside

| Set | Count | Examples |
| --- | --- | --- |
| Symbols | 25 | & @ # % * § ¶ ? ! « » |
| Arrows | 17 | → ← ↑ ↓ ↗ ↺ ↵ ⇧ ▶ |
| Shapes | 26 | circle, ring, squircle, star, sparkle, burst, heart, bolt, waves, eye |
| Math | 25 | + − × ÷ = ≠ ≈ ∞ √ ∫ π ∑ Δ Ω |
| Currency | 12 | $ £ € ¥ ₿ ₹ ₽ ₩ ₺ ₴ ₱ ¢ |
| Marks | 10 | © ® ™ ✓ ✗ ⌘ ⌥ ⏎ |
| Brackets | 6 | ( ) [ ] { } |
| Numbers | 10 | 0–9 |
| Uppercase | 26 | A–Z |
| Lowercase | 26 | a–z |

## Using the live kit

- **Presets:** Print, Fine, Heavy, Signal, Fade, Diagonal, Shift and Halftone.
- **Structure:** line count (12–64), line weight, angle (0–180°), four effects (Lines, Fade, Shift, Dots), round or square ends, and optical snap, which aligns each symbol to the line grid so curves don't leave stray fragments.
- **Colour:** any ink and background, a two-colour gradient across the layers, and disc or square frames.
- **Type tester:** type any word or name and it renders in the same style, ready to export as a wordmark.
- **Export:** SVG, PNG (512, 1024 or 2048 px), a CSS class, or a ZIP of a whole set with SVGs, PNGs and an SVG sprite.
- **Your settings stay on the page:** every change applies to the whole kit at once, and nothing is uploaded anywhere. The ZIP export loads [JSZip](https://stuk.github.io/jszip/) from cdnjs the first time you use it; everything else works offline.

![Diagonal preset with a gradient, dark theme](docs/preview-dark.png)

## Use the files directly

The repo also ships the default "Print" style, ready to drop in:

- [`svg/`](svg) holds 183 standalone SVGs on a 100 × 100 viewBox.
- [`sprite.svg`](sprite.svg) is a one-colour sprite whose symbols inherit CSS `color`:

```html
<svg width="32" height="32" style="color:#2f45d9">
  <use href="sprite.svg#strata-ampersand"/>
</svg>
```

Every layer is plain path data, so the files edit cleanly in Figma, Illustrator, Sketch or code.

## How it works

`src/gen2.py` reads glyph outlines from Inter Display Black (and builds the original geometric shapes with Shapely), resolves contours and counters, and writes `src/strata.json`. `src/engine.js` slices those outlines with evenly spaced scanlines at any angle, unions overlapping letters, tries several grid offsets to avoid slivers, and emits rounded-rectangle, dot or bar paths. The page runs the same engine live in the browser with no build step.

```bash
pip install fonttools shapely
python3 src/gen2.py        # rebuild outlines into src/strata.json
node src/contact-sheet.js  # render every symbol to sheet.svg (ignored by git)
```

`contact-sheet.js` takes optional arguments in this order: effect (`lines`, `fade`, `shift` or `dots`), angle, cap (`round` or `square`), line count, and a comma-separated list of sets. For example, `node src/contact-sheet.js dots 45 round 24 Arrows,Shapes`.

| Path | What it is |
| --- | --- |
| `index.html` | The live kit: editor, type tester and exports, with the engine inlined |
| `src/engine.js` | The slicing engine, shared by the page and the scripts |
| `src/strata.json` | Outlines for all 183 symbols, built by `gen2.py` |
| `svg/`, `sprite.svg` | Ready-made files in the default Print style |
| `scripts/check.js` | CI check |
| `assets/` | README banner and social preview |
| `docs/` | Screenshots used in this README |

## Checks

The `Check` workflow runs on every push to `main` and every pull request. It needs only Node, with nothing to install:

- the engine and the page's script parse
- all 183 symbols build at three different settings without errors or empty output
- `svg/` and `sprite.svg` have exactly one file and one symbol for each of the 183
- the set counts in the table above match the data
- the contact sheet renders

Run it locally with `node scripts/check.js`.

## Contributing and security

Bug reports, new symbols and fixes are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). Changes are listed in the [CHANGELOG](CHANGELOG.md).

## Licence

The code is released under the [MIT licence](LICENSE). The symbols are free to use in personal and commercial work, with no attribution required.

Letters, numbers and typographic symbols are derived from [Inter](https://rsms.me/inter/) by Rasmus Andersson, licensed under the [SIL Open Font License 1.1](https://openfontlicense.org). The geometric shapes are original.

---

Created by **Shaz Moghaddam** · London
<br>
[Website](https://shazmoghaddam.github.io/) · [LinkedIn](https://www.linkedin.com/in/shazmoghaddam/)
