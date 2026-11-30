# Fonts

Self-hosted from Google Fonts (downloaded 2026-11-30), Hebrew + Latin + Latin Extended subsets, WOFF2.

- **Karantina** 400, 700 (display): SIL Open Font License 1.1
- **IBM Plex Sans Hebrew** 400, 500, 600 (text): SIL Open Font License 1.1

`@font-face` rules are at the top of `assets/css/styles.css`. The two files used above the fold (Karantina 700 Hebrew, Plex 400 Hebrew) are preloaded in `index.html`.
To swap fonts: replace the files and the `@font-face` rules, then update `--font-display` / `--font-text` in `:root`.
