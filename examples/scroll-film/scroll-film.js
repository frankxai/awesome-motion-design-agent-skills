// Scrolling plays a film made of numbered pictures. No library.
//   <section class="film" data-frames="frames/f-{n}.webp" data-count="40"> with a .film-stage and a .film-still inside
// While it plays, --p on the section goes from 0 to 1. Use it for words, light or anything else.
for (const film of document.querySelectorAll('.film')) play(film)

function play(film) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  if (calm.matches || navigator.connection?.saveData) return

  const stage = film.querySelector('.film-stage'), still = film.querySelector('.film-still'), count = Number(film.dataset.count)
  const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d', { alpha: false }), pictures = Array(count)
  canvas.setAttribute('aria-hidden', 'true')
  film.classList.add('is-playing')
  let shown = -1, waiting = 0

  const progress = () => {
    const box = film.getBoundingClientRect()
    return Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - innerHeight)))
  }
  // The nearest picture that has arrived, so an early scroll already has something to show.
  const nearest = (i) => {
    for (let d = 0; d < count; d++) { if (pictures[i - d]) return i - d; if (pictures[i + d]) return i + d }
    return -1
  }
  const draw = (again) => {
    waiting = 0
    const p = progress(), i = nearest(Math.round(p * (count - 1)))
    film.style.setProperty('--p', p.toFixed(4))
    if (i < 0 || (i === shown && again !== true)) return
    const img = pictures[i], sharp = Math.min(devicePixelRatio, 2), w = Math.round(stage.clientWidth * sharp), h = Math.round(stage.clientHeight * sharp)
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
    const k = Math.max(w / img.width, h / img.height)
    ctx.drawImage(img, (w - img.width * k) / 2, (h - img.height * k) / 2, img.width * k, img.height * k)
    if (!canvas.isConnected) still.after(canvas)
    shown = i
  }
  const soon = () => { waiting ||= requestAnimationFrame(draw) }

  const load = async (i) => {
    if (i >= count || pictures[i]) return
    const img = new Image()
    img.src = film.dataset.frames.replace('{n}', String(i + 1).padStart(3, '0'))
    try { await img.decode(); pictures[i] = img; soon() } catch { /* its neighbour stays on screen */ }
  }
  // Every eighth picture first, then the gaps. Loading starts one screen before the film does.
  new IntersectionObserver(async ([entry], watcher) => {
    if (!entry.isIntersecting) return
    watcher.disconnect()
    for (const step of [8, 4, 2, 1]) for (let i = 0; i < count; i += step * 4) await Promise.all([0, 1, 2, 3].map((k) => load(i + k * step)))
  }, { rootMargin: '100% 0px' }).observe(film)

  const listen = new AbortController()
  addEventListener('scroll', soon, { passive: true, signal: listen.signal })
  const resize = new ResizeObserver(() => draw(true))
  resize.observe(stage)
  draw()
  // People turn reduced motion on while a page is open.
  calm.addEventListener('change', () => { listen.abort(); resize.disconnect(); canvas.remove(); film.classList.remove('is-playing') }, { once: true })
}
