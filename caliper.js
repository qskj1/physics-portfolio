'use strict';
// A working vernier caliper. The main scale is in millimetres. The vernier has 20 divisions
// across 39 mm, so mark n meets a main scale mark when the jaw is n x 0.05 mm past a whole millimetre.
(() => {
  const MM = 10, STEP = .05, slider = $('jaw');
  const line = (x, y1, y2, cls = '') => `<path class="${cls}" d="M${x.toFixed(2)} ${y1}V${y2}" stroke="#15222d" stroke-width="1.2"/>`;
  const main = Array.from({length: 81}, (_, i) => line(i * MM, i % 10 ? i % 5 ? 108 : 103 : 97, 120) + (i % 10 ? '' : `<text x="${i * MM}" y="91" text-anchor="middle">${i}</text>`)).join('');
  const vernier = Array.from({length: 21}, (_, i) => line(i * 1.95 * MM, 120, i % 2 ? 130 : 136) + (i % 4 ? '' : `<text x="${i * 1.95 * MM}" y="150" text-anchor="middle">${i / 2}</text>`)).join('');
  const scales = `<rect x="-60" y="64" width="960" height="56" fill="#c9d4dc"/>${main}
    <g class="slider"><rect x="-14" y="120" width="428" height="40" fill="#dbe6ee"/>${vernier}</g><path class="match" stroke="#d9480f" stroke-width="2.6"/>`;
  $('caliper').innerHTML = `<rect class="part" y="196" height="56" rx="3" fill="#5ef2d2"/>
    <path d="M-60 64H0V268L-26 268L-60 176Z" fill="#aebcc7"/>
    <path class="slider" d="M0 158H60V176L26 268H0Z" fill="#b9c6d0"/>${scales}`;
  $('lens').innerHTML = scales;

  window.renderCaliper = () => {
    // Count in whole vernier steps to avoid rounding errors.
    const steps = Math.round(slider.value / STEP), whole = Math.floor(steps / 20), n = steps % 20, mm = steps * STEP, x = (whole + 2 * n) * MM;
    document.querySelectorAll('.benchTop .slider').forEach(g => g.setAttribute('transform', `translate(${mm * MM})`));
    document.querySelectorAll('.benchTop .match').forEach(m => m.setAttribute('d', `M${x} 97V136`));
    document.querySelector('.benchTop .part').setAttribute('width', mm * MM);
    $('lens').setAttribute('viewBox', `${x - 60} 80 120 80`);
    // Leave out numbers that the edge of the magnifier would cut in half.
    $('lens').querySelectorAll('text').forEach(l => {
      const at = +l.getAttribute('x') + (l.closest('.slider') ? mm * MM : 0);
      l.style.visibility = Math.abs(at - x) < 50 ? '' : 'hidden';
    });
    const u = v => `<bdi dir="ltr">${v} mm</bdi>`;
    slider.setAttribute('aria-valuetext', mm.toFixed(2) + ' mm');
    $('reading').innerHTML = [
      [tr('Main scale', 'التدريج الرئيسي'), u(whole)],
      [tr('Vernier', 'الورنية'), u(`${n} × 0.05`)],
      [tr('Reading', 'القراءة'), u(mm.toFixed(2)), 'total'],
      [tr('Uncertainty from resolution', 'الارتياب الناتج عن أصغر تدريج'), u('0.05/√12 = ' + (STEP / Math.sqrt(12)).toFixed(3))]
    ].map(([k, v, c = '']) => `<div class="${c}"><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    $('benchMore').innerHTML = `<span>${tr('See repeated readings in Miqyas', 'شاهد القراءات المتكررة في Miqyas')}</span>${icon('right', 'flip')}`;
  };
  slider.oninput = renderCaliper;
  const svg = $('caliper');
  let from = null;
  svg.onpointerdown = e => { from = {x: e.clientX, v: +slider.value}; svg.setPointerCapture(e.pointerId); };
  svg.onpointermove = e => {
    if (!from) return;
    slider.value = from.v + (e.clientX - from.x) * 930 / svg.clientWidth / MM;
    renderCaliper();
  };
  svg.onpointerup = svg.onpointercancel = () => { from = null; };
  renderCaliper();
})();
