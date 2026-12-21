// Página de projetos: o tambor 3D e o mergulho dentro de cada projeto.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const Z = 4.2;

export function initReel({ still }) {
  const reel = $('.reel'), drum = $('.drum'), panels = $$('.panel'), items = $$('.reel-list li'), ticks = $$('.ticks i'), n = panels.length, step = 360 / n;
  let rot = 0, active = -1, raf = 0;
  const span = () => (reel.offsetHeight - innerHeight) / (n - 1);
  const goal = () => { const q = clamp((scrollY - reel.offsetTop) / span(), 0, n - 1), i = Math.floor(q); return i + ease(clamp((q - i - .18) / .64)); };
  const paint = () => {
    drum.style.transform = `translateZ(calc(var(--r) * -1)) rotateX(${rot * step}deg)`;
    const i = clamp(Math.round(rot), 0, n - 1);
    if (i !== active) { active = i; items.forEach((l, k) => { l.classList.toggle('on', k === i); l.classList.toggle('past', k < i); }); ticks.forEach((t, k) => t.classList.toggle('on', k === i)); panels.forEach((p, k) => p.classList.toggle('front', k === i)); }
  };
  const loop = () => { const d = goal() - rot; if (Math.abs(d) < .0006) { rot = goal(); paint(); raf = 0; return; } rot += d * (still ? 1 : .13); paint(); raf = requestAnimationFrame(loop); };
  const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };
  addEventListener('scroll', wake, { passive: true }); addEventListener('resize', wake); rot = goal(); paint();
  const goTo = (i, behavior = still ? 'instant' : 'smooth') => scrollTo({ top: reel.offsetTop + i * span(), behavior });

  // Arrastar o tambor com o dedo na horizontal ou com o mouse
  const view = $('.drum-view'); let from = null, moved = 0;
  view.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { from = e.clientY; moved = 0; view.setPointerCapture(e.pointerId); } });
  view.addEventListener('pointermove', e => { if (from === null) return; const d = from - e.clientY; from = e.clientY; moved += Math.abs(d); scrollBy({ top: d * 1.9, behavior: 'instant' }); });
  ['pointerup', 'pointercancel'].forEach(t => view.addEventListener(t, () => { from = null; }));
  view.addEventListener('click', e => { if (moved > 6) { moved = 0; return; } const hits = document.elementsFromPoint(e.clientX, e.clientY).filter(x => x.matches('.panel')).map(x => +x.dataset.i).sort((a, b) => Math.abs(a - active) - Math.abs(b - active)), i = hits.length ? hits[0] : -1; if (i === active) open(items[i].querySelector('[data-open]').dataset.open); else if (i >= 0) goTo(i); });

  // Mergulho
  const dives = new Map($$('.dive').map(d => [d.id.slice(5), makeDive(d, still)])), order = items.map(l => l.querySelector('[data-open]').dataset.open);
  let current = null;
  function open(id, { push = true, animate = !still } = {}) {
    if (!dives.has(id)) return; const i = order.indexOf(id);
    if (current && current !== id) dives.get(current).close(null);
    if (current !== id && push) history.pushState({ dive: id }, '', `#${id}`);
    const rect = animate && i === active ? panels[i].getBoundingClientRect() : null; current = id; dives.get(id).open(rect);
    if (i !== active) goTo(i, 'instant');
  }
  function shut(viaHistory) {
    if (!current) return; const id = current; current = null; const i = order.indexOf(id);
    dives.get(id).close(still ? null : panels[i].getBoundingClientRect()); if (!viaHistory) history.replaceState(null, '', location.pathname);
    setTimeout(() => items[i].querySelector('[data-open]').focus({ preventScroll: true }), still ? 0 : 500);
  }
  document.addEventListener('click', e => { const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); open(o.dataset.open); } if (e.target.closest('.shut')) shut(); const x = e.target.closest('[data-next]'); if (x) open(x.dataset.next, { animate: false }); });
  $$('.dive').forEach(d => d.addEventListener('cancel', e => { e.preventDefault(); shut(); }));
  addEventListener('popstate', () => { const id = location.hash.slice(1); if (dives.has(id)) open(id, { push: false, animate: false }); else shut(true); });
  const id = location.hash.slice(1); if (dives.has(id)) open(id, { push: false, animate: false });
}

function makeDive(el, still) {
  const scroll = $('.dive-scroll', el), track = $('.dive-track', el), stage = $('.dive-stage', el), layers = $$('.layer', el), caps = $$('.cap', el), hint = $('.hint', el), last = layers.length - 1;
  let p = 0, raf = 0, W = 1, H = 1, q = [], on = false;

  // Ponto de fuga de cada cena, corrigido pelo recorte da imagem na tela
  function measure() {
    W = stage.clientWidth; H = stage.clientHeight;
    q = layers.slice(0, last).map(l => {
      const img = $('img', l), narrow = W / H <= .8, iw = img.naturalWidth || (narrow ? 780 : 1600), ih = img.naturalHeight || (narrow ? 1690 : 1000), s = Math.max(W / iw, H / ih);
      const f = (narrow ? l.dataset.m : l.dataset.d).split(',').map(Number);
      return [[f[0], iw, W], [f[1], ih, H]].map(([v, i, V]) => { const c = clamp(((V - i * s) / 2 + v * i * s) / V, .5 / Z, 1 - .5 / Z); return (c * Z - .5) / (Z - 1) * V; });
    });
  }
  const goal = () => { const r = clamp(scroll.scrollTop / Math.max(1, track.offsetHeight - H)) * last, k = Math.min(last - 1, Math.floor(r)), t = r - k; return k + ease(clamp((t - .16) / .72)); };
  function paint() {
    const k = Math.min(last - 1, Math.floor(p)), t = p - k, [x, y] = q[k];
    layers.forEach((l, i) => {
      const show = i === k || (i === k + 1 && t > .001); l.style.visibility = show ? 'visible' : 'hidden'; if (!show) return;
      const s = Z ** (i === k ? t : t - 1); l.style.transform = `translate(${x - x * s}px,${y - y * s}px) scale(${s})`;
      l.style.opacity = i === k ? 1 : clamp(t * 7); l.style.clipPath = i === k ? 'none' : `inset(0 round ${26 * (1 - t) / s}px)`;
    });
    layers[last].inert = p < last - .05;
    const near = Math.round(p), off = Math.abs(p - near); caps.forEach((c, i) => c.classList.toggle('on', i === near && off < .16)); hint.classList.toggle('off', p > .02);
    el.classList.toggle('at-end', p > last - .4);
  }
  const loop = () => { if (!on) { raf = 0; return; } const d = goal() - p; if (Math.abs(d) < .0004) { p = goal(); paint(); raf = 0; return; } p += d * (still ? 1 : .15); paint(); raf = requestAnimationFrame(loop); };
  const wake = () => { if (on && !raf) raf = requestAnimationFrame(loop); };
  scroll.addEventListener('scroll', wake, { passive: true }); addEventListener('resize', () => { if (on) { measure(); paint(); wake(); } });
  $$('img', el).forEach(i => i.addEventListener('load', () => { if (on) { measure(); paint(); } }));
  const clip = r => `inset(${Math.max(0, r.top)}px ${Math.max(0, innerWidth - r.right)}px ${Math.max(0, innerHeight - r.bottom)}px ${Math.max(0, r.left)}px round 12px)`;

  return {
    open(rect) {
      el.getAnimations().forEach(a => a.cancel()); on = true; $$('img', el).forEach(i => { i.loading = 'eager'; });
      if (!el.open) el.showModal(); document.documentElement.classList.add('diving'); scroll.scrollTop = 0; p = 0; measure(); paint(); scroll.focus({ preventScroll: true });
      if (!rect) return; const o = { duration: 850, easing: 'cubic-bezier(.77,0,.175,1)' };
      el.animate([{ clipPath: clip(rect) }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], o);
      const s = rect.width / W; stage.animate([{ transform: `translate(${rect.left + rect.width / 2 - W / 2}px,${rect.top + rect.height / 2 - H / 2}px) scale(${Math.max(s, rect.height / H)})` }, { transform: 'none' }], o);
    },
    close(rect) {
      const end = () => { on = false; el.close(); if (!$('.dive[open]')) document.documentElement.classList.remove('diving'); };
      if (!rect) return end();
      el.animate([{ clipPath: 'inset(0px 0px 0px 0px round 0px)' }, { clipPath: clip(rect) }], { duration: 480, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'forwards' }).finished.then(a => { end(); a.cancel(); }, () => {});
    }
  };
}
