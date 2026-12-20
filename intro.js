'use strict';
// Opening sequence: two wave sources interfere, then particles gather into the
// owner's name. Runs once per session; the page underneath never depends on it.
(() => {
  const root = document.documentElement;
  if (!root.classList.contains('intro')) return;
  const ar = (() => { try { return localStorage.getItem('physPortfolio.language') === 'ar'; } catch { return false; } })();
  const text = ar
    ? {name: 'سراج قطب', sub: 'خريج فيزياء · برمجيات علمية تفاعلية', skip: 'تخطّي'}
    : {name: 'Siraj Qutb', sub: 'Physics graduate · Interactive scientific software', skip: 'Skip'};
  // Reduced motion: no moving dots, only the name fading in.
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HOLD = calm ? 2.2 : 2.8, MINT = '94,242,210', AMBER = '255,180,84';
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = v => (v = clamp(v), v * v * (3 - 2 * v));
  const layer = document.createElement('div');
  let frame = 0, gone = false;

  function leave() {
    if (gone) return;
    gone = true; cancelAnimationFrame(frame);
    for (const type of ['pointerdown', 'keydown', 'wheel', 'touchstart']) removeEventListener(type, leave);
    root.classList.remove('intro');
    layer.classList.add('leaving');
    setTimeout(() => { layer.remove(); dispatchEvent(new Event('introend')); }, 750);
  }

  function targets(ctx, w, h, fs, font) {
    const sample = document.createElement('canvas');
    sample.width = w; sample.height = h;
    const s = sample.getContext('2d');
    s.font = font; s.textAlign = 'center'; s.textBaseline = 'alphabetic'; s.direction = ar ? 'rtl' : 'ltr';
    s.fillStyle = '#fff'; s.fillText(text.name, w / 2, h / 2 + fs * .3);
    const data = s.getImageData(0, 0, w, h).data;
    for (let step = 3; ; step++) {
      const points = [];
      for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) if (data[(y * w + x) * 4 + 3] > 128) points.push([x, y]);
      if (points.length <= 1600 || step > 12) return points;
    }
  }

  function begin() {
    const canvas = layer.firstChild, ctx = canvas.getContext('2d');
    const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const family = ar ? 'Vazir, Space, sans-serif' : 'Space, Vazir, sans-serif';
    ctx.font = `700 100px ${family}`; ctx.direction = ar ? 'rtl' : 'ltr';
    const fs = Math.min(100 * Math.min(w * .84, 940) / ctx.measureText(text.name).width, 190);
    const font = `700 ${fs}px ${family}`;
    const spots = calm ? [] : targets(ctx, w, h, fs, font);
    const parts = spots.map(([x, y]) => ({
      x, y, sx: Math.random() * w, sy: Math.random() * h, delay: Math.random() * .55,
      swirl: (Math.random() - .5) * 220, amber: Math.random() < .16, size: 1.8 + Math.random() * 1.6
    }));
    const gap = w < 600 ? 14 : 16, baseY = h / 2 + fs * .3, subSize = clamp(w * .022, 13, 19);
    const sources = [[w * .38, h * .5], [w * .62, h * .5]];
    const start = performance.now();

    (function tick(now) {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, w, h);
      // interference lattice spreading from two sources, then fading away
      const lattice = calm ? 0 : ease(t / .5) * (1 - ease((t - 1.5) / .9)), front = t * 620;
      if (lattice > .01) {
        for (let y = gap; y < h + 40; y += gap) for (let x = 4; x < w; x += 8) {
          const r1 = Math.hypot(x - sources[0][0], y - sources[0][1]), r2 = Math.hypot(x - sources[1][0], y - sources[1][1]);
          const a = (r1 < front ? Math.sin(r1 * .05 - t * 6) / (1 + r1 / 500) : 0) + (r2 < front ? Math.sin(r2 * .05 - t * 6) / (1 + r2 / 500) : 0);
          ctx.fillStyle = `rgba(${a < 0 ? '44,111,181' : MINT},${((.6 + .4 * Math.min(Math.abs(a) * 1.4, 1)) * lattice).toFixed(2)})`;
          ctx.fillRect(x, y - a * 30, 2.8, 2.8);
        }
      }
      // particles gather into the name
      const settle = calm ? ease(t / .7) : ease((t - 1.7) / .4);
      for (const p of parts) {
        const k = ease((t - .5 - p.delay) / 1.15), bend = Math.sin(k * Math.PI) * p.swirl * (1 - k);
        const x = p.sx + (p.x - p.sx) * k + bend, y = p.sy + (p.y - p.sy) * k - bend * .6;
        ctx.fillStyle = `rgba(${p.amber ? AMBER : MINT},${((.4 + .6 * k) * ease(t / .4) * (1 - .75 * settle)).toFixed(2)})`;
        ctx.fillRect(x, y, p.size, p.size);
      }
      ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.globalAlpha = settle; ctx.fillStyle = '#fff'; ctx.font = font;
      ctx.fillText(text.name, w / 2, baseY);
      const rule = calm ? settle : ease((t - 1.85) / .5), sub = calm ? settle : ease((t - 1.95) / .5);
      ctx.fillStyle = `rgb(${MINT})`; ctx.globalAlpha = 1;
      ctx.fillRect(w / 2 - fs * .5 * rule, baseY + fs * .46, fs * rule, 2);
      ctx.globalAlpha = sub; ctx.fillStyle = '#c2d0dc'; ctx.font = `400 ${subSize}px ${family}`;
      ctx.fillText(text.sub, w / 2, baseY + fs * .46 + 36 + 8 * (1 - sub));
      ctx.globalAlpha = 1;
      if (t >= HOLD) leave(); else frame = requestAnimationFrame(tick);
    })(start);
  }

  try {
    try { sessionStorage.setItem('physIntro', '1'); } catch {}
    layer.className = 'introLayer';
    layer.dir = ar ? 'rtl' : 'ltr';
    layer.setAttribute('role', 'region');
    layer.setAttribute('aria-label', text.name + ' — ' + text.sub);
    layer.innerHTML = '<canvas></canvas><button type="button" class="introSkip"></button>';
    const skip = layer.lastChild;
    skip.textContent = text.skip;
    skip.setAttribute('aria-label', ar ? 'تخطّي المقدمة' : 'Skip intro');
    document.body.append(layer);
    skip.focus({preventScroll: true});
    for (const type of ['pointerdown', 'keydown', 'wheel', 'touchstart']) addEventListener(type, leave, {passive: true});
    setTimeout(leave, 5000);
    const fonts = ['700 100px Space', '700 100px Vazir', '400 16px DM', '400 16px Vazir'].map(f => document.fonts.load(f, text.name));
    Promise.race([Promise.all(fonts), new Promise(r => setTimeout(r, 800))]).then(() => { if (!gone) begin(); }).catch(leave);
  } catch {
    leave();
  }
})();
