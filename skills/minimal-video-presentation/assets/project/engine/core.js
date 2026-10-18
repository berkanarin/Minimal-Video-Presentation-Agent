// ft-motion core — every frame is a pure function of time.
// Scenes import what they need from here; boot() wires a scene to the page and the renderer.

export const TAU = Math.PI * 2;

// ───────────────────────────── math
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
/** 0→1 progress of t through [a, b], clamped. The workhorse of every timeline. */
export const prog = (t, a, b) => clamp((t - a) / (b - a));
export const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const rgba = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
export const hex = h => { const n = parseInt(h.replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };

export const E = {
  linear: x => x,
  outExpo: x => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x)),
  inExpo: x => (x <= 0 ? 0 : Math.pow(2, 10 * x - 10)),
  inOutExpo: x => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2),
  outCubic: x => 1 - Math.pow(1 - x, 3),
  inCubic: x => x * x * x,
  inOutCubic: x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  outBack: (x, s = 1.70158) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2),
  /** anticipation: dips below 0 before accelerating to 1 */
  inBack: (x, s = 1.70158) => (s + 1) * x * x * x - s * x * x,
};
/** Damped spring from 0 to 1 (overshoots). x = time since start in seconds. */
export const spring = (x, freq = 18, damp = 8) => (x <= 0 ? 0 : 1 - Math.exp(-damp * x) * Math.cos(freq * x));
/** Decaying oscillation starting at 1 — for squash/impact reactions. */
export const wobble = (x, freq = 19, damp = 7) => (x < 0 ? 0 : Math.exp(-damp * x) * Math.cos(freq * x));
/** CSS-style cubic-bezier(x1, y1, x2, y2) easing. */
export function cubicBezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = t => ((ax * t + bx) * t + cx) * t, sy = t => ((ay * t + by) * t + cy) * t;
  return x => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0, hi = 1, t = x;
    for (let i = 0; i < 26; i++) { t = (lo + hi) / 2; if (sx(t) < x) lo = t; else hi = t; }
    return sy(t);
  };
}
export const EASE = {
  /** fast in, long silky settle — the default for reveals */
  expo: cubicBezier(0.16, 1, 0.3, 1),
  /** CSS `ease` — matches most websites' hover transitions */
  css: cubicBezier(0.25, 0.1, 0.25, 1),
  snap: cubicBezier(0.7, 0, 0.2, 1),
};
/** Deterministic pseudo-random in [0,1). Never use Math.random in a scene. */
export const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
/** Smooth 1D value noise in [-1,1]. */
export const noise1 = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u) * 2 - 1; };

// ───────────────────────────── runtime
/**
 * boot(scene, cfg) — scene = { setup?(api), draw(ctx, t, api), post?(ctx, t, api) }.
 * draw() must paint the whole frame (background included) and depend only on t.
 * Motion blur: each output frame averages `subframes` renders across a forward 180° shutter,
 * so hard cuts placed on frame boundaries stay hard.
 */
export async function boot(scene, cfg) {
  const qs = new URLSearchParams(location.search);
  const RENDER = qs.has('render');
  const W = cfg.width, H = cfg.height, FPS = cfg.fps ?? 60, DUR = cfg.duration, SPEED = cfg.speed ?? 1;
  const bpm = cfg.bpm ?? 120;
  const api = {
    W, H, fps: FPS, duration: DUR * SPEED, render: RENDER,
    lang: qs.get('lang') || cfg.lang || 'en',
    bpm, beat: 60 / bpm, bar: 240 / bpm, step: 15 / bpm,
    /** scene time of a bar (and optional 16th-note step) */
    at: (bar, step = 0) => bar * (240 / bpm) + step * (15 / bpm),
  };
  const cv = document.getElementById('c');
  cv.width = W; cv.height = H;
  // CPU-backed canvases in render mode: GPU compositing of repeated blends is not deterministic.
  const ctx = cv.getContext('2d', { willReadFrequently: RENDER });
  const work = document.createElement('canvas');
  work.width = W; work.height = H;
  const wctx = work.getContext('2d', { willReadFrequently: RENDER });
  if (scene.setup) await scene.setup(api);
  const drawAt = (c, t) => {
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.letterSpacing = '0px'; c.filter = 'none';
    scene.draw(c, t, api);
  };
  const shutter = cfg.shutter ?? 0.5;
  window.frameCount = Math.round(DUR * FPS);
  window.renderFrame = (f, S = cfg.subframes ?? 6) => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let s = 0; s < S; s++) {
      drawAt(wctx, (SPEED * (f + (S > 1 ? (s / S) * shutter : 0))) / FPS);
      ctx.globalAlpha = 1 / (s + 1);
      ctx.drawImage(work, 0, 0);
    }
    ctx.globalAlpha = 1;
    if (scene.post) scene.post(ctx, (SPEED * f) / FPS, api);
  };
  window.__ready = true;
  if (RENDER) return;

  // live preview: space = play/pause · ←/→ = ±1 frame · shift+←/→ = ±1 s · b = motion blur
  const hud = document.getElementById('hud');
  let playing = !qs.has('t'), blur = false, frame = qs.has('t') ? Math.round(parseFloat(qs.get('t')) * FPS) : 0, last = performance.now();
  addEventListener('keydown', e => {
    if (e.code === 'Space') { playing = !playing; e.preventDefault(); }
    if (e.code === 'ArrowRight') frame += e.shiftKey ? FPS : 1;
    if (e.code === 'ArrowLeft') frame -= e.shiftKey ? FPS : 1;
    if (e.code === 'KeyB') blur = !blur;
    frame = ((frame % window.frameCount) + window.frameCount) % window.frameCount;
  });
  const loop = now => {
    if (playing) frame = (frame + (now - last) / 1000 * FPS) % window.frameCount;
    last = now;
    const f = Math.floor(frame);
    window.renderFrame(f, blur ? cfg.subframes ?? 6 : 1);
    if (hud) hud.textContent = `${(f / FPS).toFixed(2)}s  ·  frame ${f}/${window.frameCount}  ·  scene t ${((SPEED * f) / FPS).toFixed(3)}  ·  ${playing ? 'Play' : 'Paused'}  ·  blur ${blur ? 'on' : 'off'}  ·  [space] [←→] [shift] [b]`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
