// Every sample is a pure function of time: render(t) draws the frame at t seconds.
// The same function drives the live page and the frame-by-frame capture.
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, p) => a + (b - a) * p;
export const ease = {
  linear: (p) => p,
  out: (p) => 1 - (1 - p) ** 3,
  in: (p) => p ** 3,
  inOut: (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2),
  back: (p) => 1 + 2.4 * (p - 1) ** 3 + 1.4 * (p - 1) ** 2,
};
/** Progress of t through the window [a, b], eased. */
export const seg = (t, a, b, fn = ease.out) => fn(clamp((t - a) / (b - a)));
export const $ = (s, root = document) => root.querySelector(s);
export const $$ = (s, root = document) => [...root.querySelectorAll(s)];
export const set = (el, { x = 0, y = 0, s = 1, sx = s, sy = s, r = 0, o } = {}) => {
  el.style.transform = `translate3d(${x}px,${y}px,0) rotate(${r}deg) scale(${sx},${sy})`;
  if (o !== undefined) el.style.opacity = o;
};

export function mount({ w, h, duration, poster, render, live }) {
  const stage = $("#stage");
  const q = new URLSearchParams(location.search);
  const capture = q.has("capture");
  const fit = () => {
    const k = Math.min(innerWidth / w, innerHeight / h);
    stage.style.transform = `translate(${(innerWidth - w * k) / 2}px,${(innerHeight - h * k) / 2}px) scale(${k})`;
  };
  addEventListener("resize", fit);
  fit();
  window.sample = { w, h, duration, seek: (t) => render(t % duration) };
  if (capture) return render(0);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let playing = !reduced, at = reduced ? poster : 0, last;
  const button = document.createElement("button");
  button.id = "play";
  const label = () => (button.textContent = playing ? "Pause" : "Play");
  button.onclick = () => { playing = !playing; label(); };
  label();
  document.body.append(button);
  render(at);
  const tick = (now) => {
    // Cap the step so a hidden tab does not jump ahead on return.
    const dt = Math.min((now - (last ?? now)) / 1000, 0.05);
    last = now;
    if (playing) { at = (at + dt) % duration; render(at); }
    live?.(dt);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
