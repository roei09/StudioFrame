# Showreel media

Put video files here and list them in `assets/js/site-config.js` → `showreel`.

- Format: vertical 9:16. MP4 (H.264, AAC), optionally a WebM next to it.
- Size: keep each preview under ~3 MB (720×1280, ~15–30s; trim long videos for the preview).
- Poster: a WebP/AVIF still at 720×1280, so the frame isn't empty before playing.
- `concept: true` for anything that is not real client work: it's labeled "דוגמת קונספט" on the site.

Example entry:

```js
{ title: "סרום פנים – שגרת בוקר", category: "Beauty & Skincare", type: "הדגמת מוצר",
  src: "assets/media/serum.mp4", webm: "assets/media/serum.webm", poster: "assets/media/serum.webp", concept: false }
```
