'use strict';
// Live wave-field background for the hero: a surface of dots displaced and
// coloured by a simulated wave. Modes mirror the figure switcher.
(() => {
  const canvas = document.getElementById('wave');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const LEVELS = 10;
  // trough blue to crest mint
  const colors = Array.from({length: LEVELS}, (_, i) => {
    const k = i / (LEVELS - 1), c = [44, 111, 181].map((v, j) => Math.round(v + ([94, 242, 210][j] - v) * k));
    return `rgba(${c},${(.55 + .45 * k).toFixed(2)})`;
  });
  let w = 0, h = 0, row = 14, col = 7, amp = 30, mode = 0, t = 0, last = 0, raf = 0, onScreen = true;
  const pointer = {x: .5, y: .5, sx: .5, sy: .5};

  const fields = [
    // two sources, the second follows the pointer slightly
    (x, y, p) => {
      const r1 = Math.hypot(x - w * .66, y - h * .3), r2 = Math.hypot(x - w * (.62 + (p.sx - .5) * .2), y - h * (.78 + (p.sy - .5) * .3));
      return (Math.sin(r1 * .05 - p.t * 1.8) / (1 + r1 / 420) + Math.sin(r2 * .05 - p.t * 1.8) / (1 + r2 / 420)) * .62;
    },
    // one radial source
    (x, y, p) => {
      const r = Math.hypot(x - w * (.64 + (p.sx - .5) * .12), y - h * (.52 + (p.sy - .5) * .2));
      return Math.sin(r * .045 - p.t * 2.2) * Math.exp(-r / (w * .55));
    },
    // standing wave
    (x, y, p) => Math.sin(x * .02) * Math.cos(p.t * 1.8) * (.55 + .45 * Math.cos(y * .02 + (p.sy - .5)))
  ];

  function size() {
    const box = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 1.5);
    w = box.width; h = box.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    row = w < 600 ? 12 : 14; col = w < 600 ? 6 : 7; amp = w < 600 ? 26 : 42;
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const field = fields[mode], p = {t, sx: pointer.sx, sy: pointer.sy};
    let style = -1;
    for (let y = row; y < h + amp; y += row) {
      for (let x = col / 2; x < w; x += col) {
        const a = Math.max(-1, Math.min(1, field(x, y, p))), k = Math.round((a + 1) / 2 * (LEVELS - 1)), s = 1.8 + 2.2 * (a + 1) / 2;
        if (k !== style) { ctx.fillStyle = colors[k]; style = k; }
        ctx.fillRect(x, y - a * amp, s, s);
      }
    }
  }

  function frame(now) {
    raf = 0;
    if (!onScreen || document.hidden) return;
    t += Math.min(now - last, 50) / 1000; last = now;
    pointer.sx += (pointer.x - pointer.sx) * .05; pointer.sy += (pointer.y - pointer.sy) * .05;
    draw();
    raf = requestAnimationFrame(frame);
  }
  function run() {
    if (still.matches || raf || !onScreen || document.hidden) return;
    last = performance.now(); raf = requestAnimationFrame(frame);
  }

  const hero = canvas.parentElement;
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; run(); }).observe(hero);
  new ResizeObserver(size).observe(hero);
  document.addEventListener('visibilitychange', run);
  still.addEventListener('change', () => { if (still.matches) { t = 1.4; draw(); } else run(); });
  hero.addEventListener('pointermove', e => {
    const b = hero.getBoundingClientRect();
    pointer.x = (e.clientX - b.left) / b.width; pointer.y = (e.clientY - b.top) / b.height;
  });
  window.heroWave = { set(n) { mode = n; if (still.matches) draw(); } };
  if (still.matches) t = 1.4;
  size(); run();
})();
