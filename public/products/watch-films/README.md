# Watch films

These are website copies of the nine original watch MP4s, with audio tracks removed and MP4 metadata moved to the beginning for faster playback. The video streams are copied without re-encoding, so the original picture, dimensions, and aspect ratios are preserved. Original files remain unchanged in their existing locations.

The WebP posters total approximately 135 KB for all nine clips. Only the selected clip is mounted when the carousel is near the viewport. Other cards render posters. The carousel dynamically imports GSAP, uses the project's shadcn Button/Card components, supports RTL, keyboard navigation, swipe, and reduced motion, and pauses playback when the browser tab is hidden.

The carousel is only rendered on `/products/golden-hour-watch`. Original-to-website mappings and sizes are recorded in `manifest.json`. The preparation script is `.sites-runtime/lifestyle-corrections/prepare-watch-films.cjs` and uses `ffmpeg-static` for lossless stream copying and poster extraction.
