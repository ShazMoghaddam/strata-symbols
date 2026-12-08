# Security policy

## Supported versions

| Version | Supported |
| --- | --- |
| 1.x | ✅ |
| Below 1.0 | ❌ |

## Reporting a vulnerability

Please don't open a public issue for security problems.

Report privately through GitHub instead: go to the **Security** tab of this repo and choose **Report a vulnerability**. Include what you found, how to reproduce it, and the browser you used.

You'll get a reply within 7 days. If the report is confirmed, a fix will follow as soon as practical, and you'll be credited unless you'd rather not be.

## Scope

The live kit is a static page on GitHub Pages. It has no server, accounts or tracking, and your settings never leave the browser. The only outside script is JSZip from cdnjs, loaded for ZIP export.

The most useful reports are about the type tester or exports producing SVG that could run script when opened elsewhere, or anything that makes the page load code from somewhere unexpected.
