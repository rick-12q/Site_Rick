import '@fontsource-variable/anybody/wdth.css';
import '@fontsource-variable/hanken-grotesk/wght.css';
import './styles.css';
import { createField } from './field.js';
import * as S from './scenes.js';
import { initReel } from './reel.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page, root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* sem armazenamento */ } } };

/* Parede de pinos */
const canvas = $('.field');
let field = null;
if (canvas) { try { field = createField(canvas, { still }); } catch (e) { console.warn('Sem WebGL2, usando fundo simples.', e); } if (!field) canvas.remove(); }

/* Luz da oficina (tema) */
const lamp = $('.lamp');
const setLight = (dark, now) => { if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme; lamp.setAttribute('aria-checked', String(!dark)); $('meta[name=theme-color]').content = dark ? '#1C0F02' : '#FFC21A'; field?.night(dark, now); };
setLight(store.get('lh-theme') === 'dark', true);
lamp.addEventListener('click', () => { const d = root.dataset.theme !== 'dark'; store.set('lh-theme', d ? 'dark' : 'light'); setLight(d); });

/* Menu do celular */
const menuBtn = $('.menu-btn'), menu = $('.nav');
const setMenu = open => { root.classList.toggle('menu-open', open); menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.firstElementChild.textContent = open ? 'Fechar' : 'Menu'; };
menuBtn.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); menuBtn.focus(); } });
addEventListener('pageshow', () => setMenu(false));

/* Títulos que se ajustam à largura mudando a largura da própria letra */
function fitTitle(h) {
  const lines = $$('.fit-line', h).map(el => {
    const text = el.textContent; el.textContent = ''; el.setAttribute('aria-hidden', 'true');
    const ls = [...text].map(c => { const s = document.createElement('span'); s.textContent = c === ' ' ? '\u00a0' : c; el.append(s); return s; });
    return { el, ls, base: 100, w: ls.map(() => 100), cur: ls.map(() => 100) };
  });
  const put = (l, i, v) => { l.ls[i].style.fontVariationSettings = `"wdth" ${v.toFixed(1)}`; };
  const fit = () => lines.forEach(l => {
    if (!l.el.offsetParent) return; const room = l.el.clientWidth; let a = 50, b = 150;
    const measure = v => { l.ls.forEach((_, i) => put(l, i, v)); return l.ls.reduce((t, s) => t + s.getBoundingClientRect().width, 0); };
    for (let k = 0; k < 8; k++) { const m = (a + b) / 2; if (measure(m) > room) b = m; else a = m; }
    l.el.style.justifyContent = a > 149 ? 'flex-start' : ''; l.base = a; l.cur.fill(a); l.w.fill(a); l.ls.forEach((_, i) => put(l, i, a));
  });
  fit(); addEventListener('resize', fit); h.classList.add('ready');
  if (still || !matchMedia('(hover: hover)').matches) return;
  let mx = -1e4, my = -1e4, live = false;
  const tick = () => {
    let busy = false;
    for (const l of lines) {
      if (!l.el.offsetParent) continue; const r = l.el.getBoundingClientRect(), near = clamp(1 - Math.abs(my - (r.top + r.height / 2)) / (r.height * 1.1)); let sum = 0;
      const want = l.ls.map((s, i) => { const x = r.left + (i + .5) / l.ls.length * r.width, k = Math.exp(-(((mx - x) / (r.width * .13)) ** 2)) * near; const v = l.base * (1 + k * .75); sum += v; return v; });
      const f = l.base * l.ls.length / sum;
      want.forEach((v, i) => { v = clamp(v * f, 50, 150); const d = v - l.cur[i]; if (Math.abs(d) > .15) { l.cur[i] += d * .14; put(l, i, l.cur[i]); busy = true; } });
    }
    live = busy; if (busy) requestAnimationFrame(tick);
  };
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; if (!live) { live = true; requestAnimationFrame(tick); } }, { passive: true });
}

/* Destaques: a palavra gigante sobe letra por letra, como os pinos; tudo acende quando entra na tela */
$$('.fx-big').forEach(el => {
  const txt = el.textContent; let i = 0;
  el.innerHTML = `<span class="sr">${txt}</span>` + txt.split(/(\s+)/).map(w => /^\s+$/.test(w) ? w : `<span class="w" aria-hidden="true">${[...w].map(c => `<span class="l" style="--i:${i++}">${c}</span>`).join('')}</span>`).join('');
});
const fxs = $$('.fx');
if (fxs.length) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('lit'); const r = e.target.getBoundingClientRect(); if (e.target.classList.contains('fx-big') && !document.querySelector('dialog[open]')) field?.splash(r.left + r.width / 2, r.top + r.height / 2, 40, 6); }
    else e.target.classList.remove('lit');
  }), { threshold: .85 });
  fxs.forEach(el => io.observe(el));
}

/* Páginas */
const start = {
  home() {
    const steps = $$('.step'), texts = steps.map(s => s.firstElementChild);
    field?.scenes([S.waves, S.wire, S.site('stefanelli'), S.phone('nathalia'), S.site('nathalia'), S.chat]);
    field?.preload(['stefanelli-1-d', 'nathalia-1-m', 'nathalia-1-d', 'id-1-d'].map(n => `./images/projetos/${n}.webp`));
    const on = () => {
      const y = scrollY, vh = innerHeight; let p = 0;
      steps.forEach((s, i) => { if (!i) return; const a = steps[i - 1], end = a.offsetTop + a.offsetHeight - vh, go = s.offsetTop; const t = clamp((y - end) / Math.max(1, go - end)); p += t; texts[i - 1].style.opacity = 1 - clamp(t * 2.6 - .25); });
      field?.go(p);
    };
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); on();
    // Seta: desce exatamente até a próxima parte, para quem rola rápido no celular
    const down = $('.down'), last = steps[steps.length - 1];
    const tops = () => steps.map(s => s.offsetTop);
    down.addEventListener('click', () => { const t = tops().find(v => v > scrollY + 4); if (t !== undefined) scrollTo({ top: t, behavior: still ? 'instant' : 'smooth' }); });
    const hide = () => down.classList.toggle('gone', scrollY >= last.offsetTop - 4); addEventListener('scroll', hide, { passive: true }); hide();
    $$('[data-pick]').forEach(a => ['pointerenter', 'focus'].forEach(t => a.addEventListener(t, () => {
      // Seta: desce exatamente até a próxima parte, para quem rola rápido no celular
    const down = $('.down'), last = steps[steps.length - 1];
    const tops = () => steps.map(s => s.offsetTop);
    down.addEventListener('click', () => { const t = tops().find(v => v > scrollY + 4); if (t !== undefined) scrollTo({ top: t, behavior: still ? 'instant' : 'smooth' }); });
    const hide = () => down.classList.toggle('gone', scrollY >= last.offsetTop - 4); addEventListener('scroll', hide, { passive: true }); hide();
    $$('[data-pick]').forEach(b => b.classList.toggle('on', a === b)); field?.live(4, `./images/projetos/${a.dataset.pick}-1-d.webp`);
      if (t === 'pointerenter') field?.splash(innerWidth * .72, innerHeight * .5, 34, 12);
    })));
  },
  projetos() { initReel({ still }); },
  luiz() { const m = $('main'); field?.scenes([S.initials(m.dataset.photo)]); },
  planos() {
    const radios = $$('.dial input'), knob = $('.knob'), dial = $('.dial'), sheets = $$('.sheet'), n = radios.length, gap = Math.min(30, 110 / Math.max(1, n - 1));
    field?.scenes(radios.map((_, i) => S.planScene(i, n)));
    const angle = i => (i - (n - 1) / 2) * gap;
    const set = (i, first) => { radios[i].checked = true; knob.style.transform = `rotate(${angle(i)}deg)`; sheets.forEach((s, k) => { s.classList.toggle('on', k === i); s.inert = k !== i; }); if (first) field?.jump(i); else field?.go(i); };
    radios.forEach((r, i) => r.addEventListener('change', () => set(i))); set(Math.max(0, radios.findIndex(r => r.checked)), true);
    let drag = false, turned = false; const aim = e => { const b = knob.getBoundingClientRect(), a = Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) * 180 / Math.PI; const i = clamp(Math.round(a / gap + (n - 1) / 2), 0, n - 1); if (!radios[i].checked) { turned = true; set(i); } };
    knob.addEventListener('pointerdown', e => { drag = true; turned = false; knob.setPointerCapture(e.pointerId); dial.classList.add('held'); });
    knob.addEventListener('pointermove', e => drag && aim(e)); ['pointerup', 'pointercancel'].forEach(t => knob.addEventListener(t, () => { drag = false; dial.classList.remove('held'); }));
    knob.addEventListener('click', () => { if (!turned) set((radios.findIndex(r => r.checked) + 1) % n); });
  },
  contato() {
    field?.scenes([S.calm]);
    const big = $('.big'); big.addEventListener('pointerdown', () => { const r = big.getBoundingClientRect(); field?.splash(r.left + r.width / 2, r.top + r.height / 2, 260, 13); });
    $('.form').addEventListener('submit', e => {
      e.preventDefault(); const f = e.currentTarget, d = new FormData(f), extra = d.get('msg').trim();
      open(`https://wa.me/${f.dataset.wa}?text=${encodeURIComponent(`Olá, Luiz! Aqui é ${d.get('nome').trim()}. Preciso de: ${d.get('assunto')}.${extra ? `\n\n${extra}` : ''}`)}`, '_blank', 'noopener');
    });
  }
};
start[page]?.();

/* Cada botão vermelho dá um tranco na parede */
document.addEventListener('pointerdown', e => { const b = e.target.closest('.btn'); if (b) field?.splash(e.clientX, e.clientY, 120, 8); });

/* Só anima o que está à vista */
if (field) {
  let seen = true; const foot = $('.foot');
  const run = () => (seen && !document.hidden ? field.start() : field.stop());
  document.addEventListener('visibilitychange', run);
  addEventListener('scroll', () => { const v = foot.getBoundingClientRect().top > 0; if (v !== seen) { seen = v; run(); } }, { passive: true });
  run();
}
document.fonts.load('900 40px "Anybody Variable"').then(() => { $$('.fit').forEach(fitTitle); }, () => { $$('.fit').forEach(h => h.classList.add('ready')); });
