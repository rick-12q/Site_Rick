// O que a parede de pinos forma em cada momento. Medidas em pinos.
const shot = (id, k, m) => `./images/projetos/${id}-${k}-${m ? 'm' : 'd'}.webp`;

const frame = s => { // área onde a formação aparece: à direita no computador, no alto no celular
  const { W, H, mobile } = s;
  if (mobile) { const w = W * .88, h = w / 1.5; return { x: (W - w) / 2, y: H * .2, w, h }; }
  const w = Math.min(W * .52, H * .74 * 1.6), h = w / 1.6; return { x: W * .955 - w, y: (H - h) / 2, w, h };
};
const look = (s, tilt = .34, spin = -.1, zoom = 1.02) => { s.scene.cam = { tilt: s.mobile ? tilt * .8 : tilt, spin: s.mobile ? spin * .5 : spin, zoom, x: 0, y: 0 }; };
const windowBar = (s, f, z) => { s.box(f.x - 1.2, f.y - 4, f.w + 2.4, f.h + 5.2, 2, z); [0, 1, 2].forEach(i => s.box(Math.round(f.x) + i * 3, Math.round(f.y) - 3, 2, 2, 0, z + 1.8, 0, i ? 0 : 1)); };

export const waves = s => { look(s, .62, -.16, 1.12); s.scene.amp = s.mobile ? 1.25 : 1.6; };

export const wire = s => {
  const f = frame(s), g = Math.max(1, f.w * .03); look(s, .5, -.16);
  windowBar(s, f, 1.2); s.box(f.x, f.y, f.w, f.h, 0, .5);
  s.box(f.x + g, f.y + g, f.w - 2 * g, f.h * .1, 0, 2.4);
  s.box(f.x + g, f.y + f.h * .2, f.w * .5, f.h * .12, 0, 4.4); s.box(f.x + g, f.y + f.h * .35, f.w * .38, f.h * .07, 0, 3);
  s.box(f.x + g, f.y + f.h * .47, f.w * .2, f.h * .1, 0, 5.4, 0, 1);
  s.box(f.x + f.w * .6, f.y + f.h * .2, f.w * .4 - g, f.h * .38, 0, 5);
  const c = (f.w - 4 * g) / 3; [3, 4.2, 3.4].forEach((z, i) => s.box(f.x + g + i * (c + g), f.y + f.h * .67, c, f.h * .33 - g, 0, z));
};

export const site = (id, k = 1) => s => { const f = frame(s); look(s, .24, -.05); windowBar(s, f, 1); s.box(f.x, f.y, f.w, f.h, 0, 2.4, 1); s.picture(shot(id, k), f.x, f.y, f.w, f.h); };

export const phone = (id, k = 1) => s => {
  const h = s.mobile ? s.H * .5 : s.H * .74, w = h * .49, x = s.mobile ? (s.W - w) / 2 : s.W * .7 - w / 2, y = s.mobile ? s.H * .1 : (s.H - h) / 2 + s.H * .035; look(s, .3, .12);
  s.box(x - 1, y - 1, w + 2, h + 2, 3, 5.4); s.box(x, y, w, h, 2, 4.6, 1); s.picture(shot(id, k, 1), x, y, w, h);
};

export const chat = s => {
  const f = frame(s), { x: c } = s; look(s, .5, -.14); const w = f.w * (s.mobile ? .82 : .74), h = f.h * .7, x = f.x + (f.w - w) / 2, y = f.y + f.h * .06;
  c.fillStyle = s.col(5.4, 0, 1); c.beginPath(); c.moveTo(x + w * .12, y + h * .7); c.lineTo(x + w * .08, y + h * 1.34); c.lineTo(x + w * .42, y + h * .95); c.fill();
  s.box(x, y, w, h, h * .32, 5.4, 0, 1); const r = h * .1; [.27, .5, .73].forEach(q => s.box(x + w * q - r, y + h / 2 - r, r * 2, r * 2, r, 9));
};

export const initials = photo => s => {
  const { x: c, W, H, mobile } = s; s.scene.amp = .35;
  if (photo) { const h = mobile ? H * .46 : H * .78, w = h * (mobile ? .95 : .82), x = mobile ? (W - w) / 2 : W * .93 - w, y = mobile ? H * .1 : (H - h) / 2; look(s, .26, -.08); s.box(x - 1, y - 1, w + 2, h + 2, 1.5, 1.4); s.box(x, y, w, h, 1, 3.6, 1); s.picture(photo, x, y, w, h); return; }
  look(s, .72, -.3, 1.05); const z = mobile ? H * .165 : Math.min(H * .47, W * .26), x = mobile ? W * .24 : W * .56, y = mobile ? H * .13 : H * .25, b = z * .24;
  s.box(x, y, b, z, 0, 7); s.box(x, y + z - b, z * .56, b, 0, 7);
  const x2 = x + z * .68; s.box(x2, y, b, z, 0, 7); s.box(x2 + z * .46, y, b, z, 0, 7); s.box(x2, y + z * .38, z * .6, b, 0, 7);
  s.box(x + b * 1.6, y, b * .9, b * .9, 0, 8.6, 0, 1);
};

// Quanto mais completo o plano, mais coisa a máquina constrói.
export const planScene = (i, n) => s => {
  const { W, H, mobile } = s, level = n < 2 ? 1 : i / (n - 1), count = 1 + Math.round(level * 3); look(s, .55, -.22, 1.02); s.scene.amp = .2 + level * level * .9;
  const aw = mobile ? W * .92 : W * .54, ax = mobile ? W * .04 : W * .05, ay = mobile ? H * .19 : H * .34, ah = mobile ? H * .2 : H * .34, g = 2, w = Math.min((aw - g * (count - 1)) / count, ah * .82), x0 = ax + (mobile ? (aw - w * count - g * (count - 1)) / 2 : 0);
  for (let k = 0; k < count; k++) {
    const x = x0 + k * (w + g), z = 2.2 + k * 1.1 * level, y = ay + (k % 2) * ah * .08; s.box(x, y, w, ah, 1, z); s.box(x + 1.2, y + 1.2, w - 2.4, ah * .32, 0, z + 1.8);
    s.box(x + 1.2, y + ah * .46, w * .55, Math.max(1, ah * .07), 0, z + 1.2); s.box(x + 1.2, y + ah * .58, w * .4, Math.max(1, ah * .07), 0, z + 1.2); s.box(x + 1.2, y + ah * .76, Math.max(2, w * .36), Math.max(1.5, ah * .13), 0, z + 2.2, 0, 1);
  }
};

export const calm = s => { look(s, .5, -.1, 1.05); s.scene.amp = .8; };
