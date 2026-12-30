# Scroll film

Scrolling moves the Moon across the Sun. The scroll bar picks one of 40 pictures, so the visitor plays the film forwards and backwards at their own speed.

![The Moon slides over the Sun until only a thin ring of light is left, then moves on.](preview.webp)

Download the repository and open [index.html](index.html) with a double click. It needs no server, package or account.

## Use it with your own film

Copy `scroll-film.css` and `scroll-film.js` into your site, then give this to your coding agent:

```text
Read examples/scroll-film/README.md, then add a scroll film to my page.
Use my video film.mp4. Turn it into about 40 pictures with the ffmpeg command in that README.
Write three short lines that follow what the film shows, one for each third.
Pick the strongest picture as the still, and write its alt text.
Check it at 1440 and 375 pixels wide, with reduced motion on, and with JavaScript off.
```

Make the pictures with [FFmpeg](https://ffmpeg.org). For a film of ten seconds, four pictures a second gives 40:

```sh
mkdir -p frames
ffmpeg -i film.mp4 -vf "fps=4,scale=960:-2" -c:v libwebp -quality 80 frames/f-%03d.webp
```

Then the page needs one section. Set `data-count` to the number of pictures you made.

```html
<section class="film" data-frames="frames/f-{n}.webp" data-count="40" style="--length: 400svh">
  <div class="film-stage">
    <img class="film-still" src="frames/f-021.webp" alt="What the picture shows">
    <h1>Your title</h1>
    <p class="for-still" style="--from: .38; --to: .64">A line for the middle of the film.</p>
  </div>
</section>
```

| Setting | What it does |
| --- | --- |
| `--length` | How far people scroll while the film plays. `400svh` is four screens. |
| `--from` and `--to` | When a line is on screen. 0 is the start of the film and 1 is the end. |
| `class="for-still"` | The line that stays when the film doesn't play. |
| `--p` | The current place in the film, from 0 to 1. Use it in `calc()` to move or light anything else. |

## Choices worth keeping

- **Every eighth picture loads first.** A fast scroll shows something close to the right picture, and the gaps fill in behind it.
- **Loading starts one screen early.** A film further down the page costs nothing until someone comes near it.
- **The still is a finished page.** It shows with reduced motion, with data saver, and without JavaScript.
- **The scroll bar stays normal.** The script reads the position and never takes over the wheel.

Slow subjects suit this well: an object turning, a building going up, light changing. Fast cuts don't, because the visitor sets the speed.

## Where the pictures come from

The 40 pictures and the preview were drawn with code for this repository. They contain no photographs, stock footage or output from an image generator. Like the rest of the repository they are CC0-1.0, so you may use them anywhere.
