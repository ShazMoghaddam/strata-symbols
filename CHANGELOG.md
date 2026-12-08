# Changelog

All notable changes to the Strata Symbol Kit are listed here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-08

First tagged release. The symbols, engine and live kit are unchanged from October; this release brings the repo up to standard.

### Added
- README banner and social preview, both drawn with the Strata engine itself.
- `Check` workflow and `scripts/check.js`: the engine and page script parse, all 183 symbols build at three settings, `svg/` and `sprite.svg` match the data one for one, and the README set counts match.
- README sections on the contact-sheet options, repo layout and checks, plus badges.
- CHANGELOG, SECURITY, CONTRIBUTING, Dependabot for GitHub Actions, and a `.gitignore` for the generated `sheet.svg`.

### Changed
- The live kit's signature row is now a two-tone diagonal band in ink and Strata blue, with a LinkedIn link, and reads "London".
- Link previews use the new social preview image.
- README footer and licence line in standard form.

## [0.1.0] - 2026-10-19

### Added
- 183 layered-line symbols across ten sets, the slicing engine, and the live kit with presets, structure and colour controls, type tester and SVG, PNG, CSS and ZIP export.
- Ready-made `svg/` files and `sprite.svg` in the default Print style.

[1.0.0]: https://github.com/ShazMoghaddam/strata-symbols/releases/tag/v1.0.0
[0.1.0]: https://github.com/ShazMoghaddam/strata-symbols/tree/a593336
