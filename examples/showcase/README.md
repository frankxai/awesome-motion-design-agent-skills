# Motion showcase

Five motion samples built in code with no animation library, plus the hero that plays them together. Every frame is a function of time, so the page you open and the file you post come from the same source.

| Sample | Format | What moves, and why | Source |
| --- | --- | --- | --- |
| Four curves | Vertical video, 1080×1920, 8 s | Four blocks cover one distance in one second, so the curve is the only difference. The end card draws the ease-out curve it recommends. | [reel.html](reel.html) |
| Three principles | Portrait post, 1080×1350, 9 s | Squash and stretch, anticipation and follow-through, each shown by the shape itself. | [principles.html](principles.html) |
| Five skills | Square video, 1080×1080, 6 s | The install command types, then the five skills land in order. | [launch.html](launch.html) |
| A year, by planet | Web hero, 1440×900, 10 s | Mercury, Venus, Earth and Mars orbit at their true relative speeds. | [orbits.html](orbits.html) |
| Pick the job | Web interaction, 1440×900 | A card grows into its detail view. Click a card, press Escape, or reverse it halfway. | [catalogue.html](catalogue.html) |

The web samples are fixed canvases scaled to the window, not responsive page layouts. With reduced motion turned on, every page shows a still frame, and the catalogue switches states without animating.

## Open one

The pages use JavaScript modules, so serve the folder instead of opening the file directly. From the repository root:

```bash
python -m http.server 8000 --directory examples/showcase
```

Then visit `http://localhost:8000/reel.html`. Without the two font files in `fonts/`, the pages fall back to your system font.

## Render video files

[The render workflow](../../.github/workflows/showcase-render.yml) captures each sample with Playwright and encodes it with FFmpeg. Its `showcase` artifact holds a full-resolution MP4 of every sample, ready to upload to a social platform, and the WebP previews in [`renders/`](renders).

To make your own, copy a sample, change the words and colours, and keep `render(t)` free of timers and random numbers.

## Licence

The code and renders are CC0-1.0, like the rest of this repository. The embedded Inter and JetBrains Mono fonts keep their [SIL Open Font Licence](fonts/OFL.txt).
