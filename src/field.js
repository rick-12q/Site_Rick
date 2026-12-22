// Parede de pinos: uma malha de blocos 3D desenhada em WebGL2 puro, sem biblioteca.
// Cada pino tem altura, cor e, quando preciso, um pedaço de imagem no topo.

const VERT = `#version 300 es
precision highp float;
layout(location=0) in vec3 aPos; layout(location=1) in vec3 aN; layout(location=2) in vec4 aI; layout(location=3) in vec4 aB;
uniform mat4 uM; uniform vec2 uGrid;
out vec3 vP; out vec2 vL; flat out vec3 vN; flat out vec4 vI; flat out vec4 vB;
void main(){
  // desenha da frente para trás: o que está coberto nem chega a ser pintado
  int id = int(uGrid.x*uGrid.y) - 1 - gl_InstanceID;
  float ix = float(id % int(uGrid.x)), iy = float(id / int(uGrid.x));
  vec2 c = vec2(ix - uGrid.x*.5 + .5, uGrid.y*.5 - iy - .5);
  vP = vec3(c + aPos.xy*.985, mix(-5., aI.x, aPos.z));
  vL = aPos.xy; vN = aN; vI = aI; vB = aB;
  gl_Position = uM * vec4(vP, 1.);
}`;

const FRAG = `#version 300 es
precision highp float; precision highp sampler2D;
in vec3 vP; in vec2 vL; flat in vec3 vN; flat in vec4 vI; flat in vec4 vB;
uniform sampler2D uH, uA, uB; uniform vec2 uGrid; uniform vec4 uRA, uRB; uniform vec2 uFA, uFB;
uniform vec3 uBase, uShade, uDeep, uRed, uPtr; uniform float uNight;
out vec4 o;
float H(vec2 p){ ivec2 c = ivec2(clamp(vec2(p.x + uGrid.x*.5, uGrid.y*.5 - p.y), vec2(0.), uGrid - 1.)); return texelFetch(uH, c, 0).r; }
vec3 pic(sampler2D t, vec4 r, vec2 f){ vec2 uv = vec2((vP.x - r.x)/r.z, (r.y - vP.y)/r.w); uv = (uv - .5)*f + .5; return texture(t, clamp(uv, .002, .998)).rgb; }
void main(){
  vec3 L = normalize(vec3(-.55,.62,.72)); vec3 n = vN; bool top = vN.z > .5; float tint = fract(vI.w*.5)*2.; bool shaded = vI.w > 1.99;
  if(top){ vec2 a = abs(vL)*2.; vec2 e = smoothstep(.8, 1., a)*sign(vL); float hi = smoothstep(.3, 1.6, vP.z - min(min(vB.x, vB.y), min(vB.z, vB.w))); n = normalize(vec3(e*mix(.2,.75,hi), 1.)); }
  float sh = 0.;
  if(top ? shaded : dot(vN, L) > 0.) for(int i=1;i<=7;i++){ float d = float(i)*.8; vec3 q = vP + vN*.03 + L*d; sh = max(sh, smoothstep(0., .7, H(q.xy) - q.z)); }
  float ao = 0., crev = 0.;
  if(top){ ao = dot(max(vec4(0.), vB - vP.z), smoothstep(vec4(-.1), vec4(.5), vec4(vL.x, -vL.x, vL.y, -vL.y))); ao = 1. - exp(-ao*.7); }
  else { float nb = vN.x > .5 ? vB.x : vN.x < -.5 ? vB.y : vN.y > .5 ? vB.z : vB.w; crev = 1. - smoothstep(-.05, .12, vP.z - nb); ao = 1. - smoothstep(-.4, 3., vP.z - nb); }
  float ndl = max(dot(n, L), 0.);
  float lit = clamp(ndl*1.32*(1. - sh*.72) + .12, 0., 1.12) * (1. - ao*.55);
  vec3 pl = uPtr - vP; float pd = dot(pl, pl);
  float pt = max(dot(n, normalize(pl)), 0.) * 1.25/(1. + pd*.0042);
  float day = lit; float dark = lit*.3 + pt*(1. - ao*.5);
  float l = mix(day, dark, uNight);
  vec3 base = mix(uBase, uRed, tint);
  vec3 shade = mix(uShade, uRed*.42, tint)*mix(1., .8, uNight); vec3 deep = uDeep*mix(1., .22, uNight);
  vec3 c = l < .5 ? mix(deep, shade, l*2.) : mix(shade, base, min((l - .5)*2., 1.));
  c += max(l - 1., 0.)*.7;
  float ga = clamp(vI.y,0.,1.), gb = clamp(vI.z,0.,1.);
  c = mix(c, mix(mix(shade, base, .62), c*.8, uNight), crev);
  float il = mix(.42 + .62*min(lit,1.), .34 + .3*lit + .55*pt, uNight); if(!top) il *= mix(.55, .86, crev);
  if(ga > .01) c = mix(c, pic(uA, uRA, uFA)*il, ga);
  if(gb > .01) c = mix(c, pic(uB, uRB, uFB)*il, gb);
  o = vec4(c, 1.);
}`;

const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
const persp = (f, a, n, z) => { const t = 1 / Math.tan(f / 2); return new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (z + n) / (n - z), -1, 0, 0, 2 * z * n / (n - z), 0]); };
const trans = (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
const rotX = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); };
const rotZ = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); };
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const smooth = t => t * t * (3 - 2 * t);
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);

function cube() {
  const f = [], q = (n, p) => [0, 1, 2, 0, 2, 3].forEach(i => f.push(...p[i], ...n)), a = -.5, b = .5;
  q([0, 0, 1], [[a, a, 1], [b, a, 1], [b, b, 1], [a, b, 1]]);
  q([0, -1, 0], [[a, a, 0], [b, a, 0], [b, a, 1], [a, a, 1]]);
  q([0, 1, 0], [[b, b, 0], [a, b, 0], [a, b, 1], [b, b, 1]]);
  q([1, 0, 0], [[b, a, 0], [b, b, 0], [b, b, 1], [b, a, 1]]);
  q([-1, 0, 0], [[a, b, 0], [a, a, 0], [a, a, 1], [a, b, 1]]);
  return new Float32Array(f);
}

export function createField(canvas, { still = false } = {}) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  // Sem placa de vídeo (renderização por software), animar trava o processador: desenha uma vez e para.
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  if (/swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER))) still = true;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog); gl.useProgram(prog);
  const U = n => gl.getUniformLocation(prog, n), u = {};
  for (const n of ['uM', 'uGrid', 'uH', 'uA', 'uB', 'uRA', 'uRB', 'uFA', 'uFB', 'uBase', 'uShade', 'uDeep', 'uRed', 'uPtr', 'uNight']) u[n] = U(n);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, cube(), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
  const ibuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ibuf);
  gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 32, 0); gl.vertexAttribDivisor(2, 1);
  gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 32, 16); gl.vertexAttribDivisor(3, 1);
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);

  const hTex = gl.createTexture(), img = [0, 1].map(() => ({ tex: gl.createTexture(), w: 1, h: 1, url: '', rect: [0, 0, 1, 1] }));
  img.forEach((s, i) => { gl.activeTexture(gl.TEXTURE1 + i); gl.bindTexture(gl.TEXTURE_2D, s.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 190, 30, 255])); });
  gl.uniform1i(u.uH, 0); gl.uniform1i(u.uA, 1); gl.uniform1i(u.uB, 2);
  gl.uniform3fv(u.uBase, hex('#FFC21A')); gl.uniform3fv(u.uShade, hex('#D97400')); gl.uniform3fv(u.uDeep, hex('#5A2300')); gl.uniform3fv(u.uRed, hex('#E8261A'));

  let cols, rows, n, VC, VR, W, H, inst, gpu, hTexData, hgt, vel, wav, wvel, tgt, delay;
  let builders = [], scenes = [], p = 0, pGoal = 0, night = 0, nightGoal = 0, rise = still ? 1 : 0;
  let dpr = Math.min(devicePixelRatio || 1, innerWidth < 800 ? 1.5 : 1.25), slow = 0, running = false, last = 0, time = 0, inv = null, cam = null;
  const ptr = { nx: 0, ny: 0, x: 0, y: 0, on: false, sx: 0, sy: 0 };
  const cache = new Map();
  const load = url => { if (!cache.has(url)) cache.set(url, new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; })); return cache.get(url); };

  function setImage(slot, url) {
    const s = img[slot]; if (!url || s.url === url) return; s.url = url;
    load(url).then(i => {
      if (s.url !== url) return;
      gl.activeTexture(gl.TEXTURE1 + slot); gl.bindTexture(gl.TEXTURE_2D, s.tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      s.w = i.naturalWidth; s.h = i.naturalHeight; if (still) draw();
    }, () => { s.url = ''; });
  }

  // As cenas são pintadas num canvas pequeno: 1 pixel = 1 pino.
  // vermelho = altura, verde = mostra imagem, azul = pino vermelho.
  function paint(build) {
    const c = document.createElement('canvas'); c.width = cols; c.height = rows;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.fillStyle = '#000'; x.fillRect(0, 0, cols, rows); x.translate(Math.round((cols - VC) / 2), Math.round((rows - VR) / 2));
    const s = { cam: { tilt: .3, spin: 0, zoom: 1, x: 0, y: 0 }, amp: .25, image: null, rect: null };
    const col = (h, i = 0, t = 0) => `rgb(${clamp(h / 10) * 255},${i * 255},${t * 255})`;
    const box = (bx, by, w, h, r, z, i, t) => { x.fillStyle = col(z, i, t); const X = Math.round(bx), Y = Math.round(by); x.beginPath(); x.roundRect(X, Y, Math.max(1, Math.round(bx + w) - X), Math.max(1, Math.round(by + h) - Y), r); x.fill(); };
    build({ x, W: VC, H: VR, mobile: VC < VR, box, col, scene: s, picture: (url, a, b, w, h) => { s.image = url; const ox = Math.round((cols - VC) / 2) - cols / 2, oy = rows / 2 - Math.round((rows - VR) / 2), X = Math.round(a), Y = Math.round(b); s.rect = [X + ox, oy - Y, Math.round(a + w) - X, Math.round(b + h) - Y]; } });
    const d = x.getImageData(0, 0, cols, rows).data; s.h = new Float32Array(n); s.i = new Float32Array(n); s.t = new Float32Array(n);
    for (let k = 0; k < n; k++) { s.h[k] = d[k * 4] / 25.5; s.i[k] = d[k * 4 + 1] / 255; s.t[k] = d[k * 4 + 2] / 255; }
    return s;
  }

  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return;
    dpr = Math.min(dpr, Math.sqrt(1.6e6 / (W * H))); // teto de pixels: tela grande não pode custar fluidez
    canvas.width = W * dpr; canvas.height = H * dpr; gl.viewport(0, 0, canvas.width, canvas.height);
    const nVC = Math.round(clamp(W / 17, 34, 88)), nVR = nVC * H / W;
    // No celular a barra do navegador muda a altura a toda hora: só refaz a malha quando a mudança é grande.
    if (VC === nVC && Math.abs(nVR - VR) < 8 && rows) { draw(); return; }
    VC = nVC; VR = nVR; cols = Math.ceil(VC * 1.42); rows = Math.ceil(VR * 1.62); n = cols * rows;
    inst = new Float32Array(n * 4); gpu = new Float32Array(n * 8); hTexData = new Float32Array(n); hgt = new Float32Array(n); vel = new Float32Array(n); wav = new Float32Array(n); wvel = new Float32Array(n); tgt = new Float32Array(n * 3); delay = new Float32Array(n);
    for (let k = 0; k < n; k++) { const cx = (k % cols) / cols, cy = (k / cols | 0) / rows, r = Math.sin(k * 127.1) * 43758.5; delay[k] = clamp((cx * .55 + cy * .45) * .72 + (r - Math.floor(r)) * .28); }
    gl.uniform2f(u.uGrid, cols, rows);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, hTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R32F, cols, rows, 0, gl.RED, gl.FLOAT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.bindBuffer(gl.ARRAY_BUFFER, ibuf); gl.bufferData(gl.ARRAY_BUFFER, gpu.byteLength, gl.DYNAMIC_DRAW);
    scenes = builders.map(paint); settle(); draw();
  }

  function targets() {
    const m = scenes.length; if (!m) return;
    const i = clamp(Math.floor(p), 0, m - 1), j = Math.min(i + 1, m - 1), f = clamp(p - i), A = scenes[i], B = scenes[j], S = 1.1;
    const sa = i % 2, sb = j % 2, waveA = A.amp, waveB = B.amp, t = time;
    for (const [s, idx] of [[A, sa], [B, sb]]) if (s.image && (s === A || i !== j)) { img[idx].rect = s.rect; setImage(idx, s.live || s.image); }
    for (let k = 0; k < n; k++) {
      const l = smooth(clamp(f * (1 + S) - delay[k] * S)), x = k % cols, y = k / cols | 0;
      let h = A.h[k] + (B.h[k] - A.h[k]) * l + Math.sin(Math.PI * l) * 1.6;
      const amp = waveA + (waveB - waveA) * l;
      if (amp > .01) h += amp * (1.2 + Math.sin(x * .13 + t * .75 + Math.sin(y * .09 + t * .3) * 1.7) + .7 * Math.sin(y * .19 - t * .6 + x * .05)) * clamp(1.15 - (A.h[k] + (B.h[k] - A.h[k]) * l) * .4);
      let a = 0, b = 0;
      if (i === j) { if (sa) b = A.i[k]; else a = A.i[k]; }
      else { const wa = A.i[k] * (1 - l), wb = B.i[k] * l; if (sa) { b = wa; a = wb; } else { a = wa; b = wb; } }
      tgt[k * 3] = h; inst[k * 4 + 1] = a; inst[k * 4 + 2] = b; inst[k * 4 + 3] = A.t[k] + (B.t[k] - A.t[k]) * l;
    }
    const c = {}; for (const q in A.cam) c[q] = A.cam[q] + (B.cam[q] - A.cam[q]) * smooth(f); cam = c;
  }

  function step(dt) {
    const K = 95, C = 13.5;
    for (let k = 0; k < n; k++) {
      const x = k % cols; let q = 0;
      if (x > 0) q += wav[k - 1]; if (x < cols - 1) q += wav[k + 1]; if (k >= cols) q += wav[k - cols]; if (k < n - cols) q += wav[k + cols];
      wvel[k] += ((q - 4 * wav[k]) * 85 - wav[k] * 16) * dt; wvel[k] *= 1 - 2.1 * dt;
      vel[k] += ((tgt[k * 3] - hgt[k]) * K - vel[k] * C) * dt; hgt[k] += vel[k] * dt;
    }
    for (let k = 0; k < n; k++) wav[k] = clamp(wav[k] + wvel[k] * dt, -4, 5);
  }
  function settle() { targets(); for (let k = 0; k < n; k++) hgt[k] = still ? tgt[k * 3] : -5 + delay[k]; }

  function matrix() {
    const f = .5, D = VR / 2 / Math.tan(f / 2), c = cam || { tilt: .3, spin: 0, zoom: 1, x: 0, y: 0 };
    const V = mul(trans(0, 0, -D / c.zoom), mul(rotX(-c.tilt + ptr.sy * .05), mul(rotZ(c.spin + ptr.sx * .035), trans(-c.x * VC, -c.y * VR, 0))));
    return { M: mul(persp(f, W / H, 5, D * 4), V), V, tan: Math.tan(f / 2) };
  }
  function toPlane(nx, ny, m) { // cruza o raio do cursor com a parede
    const V = m.V, dir = [nx * m.tan * W / H, ny * m.tan, -1];
    const org = [0, 1, 2].map(r => -(V[r * 4] * V[12] + V[r * 4 + 1] * V[13] + V[r * 4 + 2] * V[14])), d = [0, 1, 2].map(r => V[r * 4] * dir[0] + V[r * 4 + 1] * dir[1] + V[r * 4 + 2] * dir[2]);
    const t = (1 - org[2]) / d[2]; return [org[0] + d[0] * t, org[1] + d[1] * t];
  }
  function push(wx, wy, r, force) {
    const cx = wx + cols / 2, cy = rows / 2 - wy, R = Math.ceil(r);
    for (let y = Math.max(0, cy - R | 0); y < Math.min(rows, cy + R + 1); y++) for (let x = Math.max(0, cx - R | 0); x < Math.min(cols, cx + R + 1); x++) { const d = Math.hypot(x + .5 - cx, y + .5 - cy) / r; if (d < 1) wvel[y * cols + x] += force * (1 - d * d); }
  }

  // Junta tudo por pino: altura, imagem, cor, vizinhos e se algo ali perto faz sombra.
  const RAY = [1, 2, 3, 4, 5, 6].map(d => [-Math.round(d * .664), -Math.round(d * .749), .87 * (d - 1) - .15]);
  function pack() {
    const h = hTexData;
    for (let y = 0, k = 0; y < rows; y++) for (let x = 0; x < cols; x++, k++) {
      const a = h[k], o = (n - 1 - k) * 8, q = k * 4; let s = 0;
      for (let i = 0; i < 6 && !s; i++) { const r = RAY[i], X = x + r[0], Y = y + r[1]; if (Y < 0 || X < 1) break; const j = Y * cols + X, m = a + r[2] + .3; if (h[j] > m || h[j + 1] > m || h[j - 1] > m || (Y + 1 < rows && h[j + cols] > m && j + cols !== k)) s = 2; }
      gpu[o] = a; gpu[o + 1] = inst[q + 1]; gpu[o + 2] = inst[q + 2]; gpu[o + 3] = Math.min(inst[q + 3], .995) + s;
      gpu[o + 4] = x < cols - 1 ? h[k + 1] : a; gpu[o + 5] = x > 0 ? h[k - 1] : a; gpu[o + 6] = y > 0 ? h[k - cols] : a; gpu[o + 7] = y < rows - 1 ? h[k + cols] : a;
    }
  }

  function draw() {
    if (!scenes.length || !W) return; targets();
    if (still) for (let k = 0; k < n; k++) hgt[k] = tgt[k * 3];
    for (let k = 0; k < n; k++) { const h = hgt[k] + wav[k]; hTexData[k] = h; }
    pack();
    const m = matrix(); inv = m;
    const w = toPlane(ptr.nx, ptr.ny, m); ptr.x = w[0]; ptr.y = w[1];
    gl.bindBuffer(gl.ARRAY_BUFFER, ibuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, gpu);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, hTex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, cols, rows, gl.RED, gl.FLOAT, hTexData);
    gl.uniformMatrix4fv(u.uM, false, m.M); gl.uniform1f(u.uNight, night);
    const g = ptr.on ? [ptr.x, ptr.y] : [Math.sin(time * .35) * VC * .28, Math.cos(time * .27) * VR * .24]; gl.uniform3f(u.uPtr, g[0], g[1], 8);
    img.forEach((s, i) => { const a = s.rect[2] / s.rect[3], b = s.w / s.h; gl.uniform4fv(i ? u.uRB : u.uRA, s.rect); gl.uniform2f(i ? u.uFB : u.uFA, Math.min(1, a / b), Math.min(1, b / a)); });
    gl.clearColor(...(night > .5 ? [.42, .22, .0] : [1, .76, .1]), 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, 30, n);
  }

  function frame(now) {
    if (!running) return; requestAnimationFrame(frame);
    const raw = (now - last) / 1000; last = now; const dt = Math.min(raw, .034); time += dt;
    if (raw < .2) { slow += (raw > .024 ? 1 : -1.5); if (slow < 0) slow = 0; if (slow > 45 && dpr > .6) { dpr = Math.max(.6, dpr * .78); slow = 0; canvas.width = W * dpr; canvas.height = H * dpr; gl.viewport(0, 0, canvas.width, canvas.height); } }
    p += (pGoal - p) * (1 - Math.exp(-dt * 7)); night += (nightGoal - night) * (1 - Math.exp(-dt * 5));
    ptr.sx += (ptr.nx - ptr.sx) * dt * 3; ptr.sy += (ptr.ny - ptr.sy) * dt * 3;
    const s = Math.ceil(dt / .012); for (let i = 0; i < s; i++) step(dt / s); draw();
  }

  const api = {
    scenes(list) { builders = list; if (n) { scenes = builders.map(paint); draw(); } else resize(); },
    go(v) { pGoal = v; if (still) { p = v; draw(); } },
    jump(v) { p = pGoal = v; if (n) { settle(); if (still) draw(); } },
    night(v, now) { nightGoal = v ? 1 : 0; if (now || still) { night = nightGoal; draw(); } },
    live(i, url) { const s = scenes[i]; if (!s) return; load(url).then(() => { s.live = url; if (still) draw(); }, () => {}); },
    splash(cx, cy, force = 60, r = 7) { if (still || !inv) return; const w = toPlane(cx / W * 2 - 1, 1 - cy / H * 2, inv); push(w[0], w[1], r, force); },
    preload(list) { list.forEach(l => load(l).catch(() => {})); },
    start() { if (still || running) return; running = true; last = performance.now(); requestAnimationFrame(frame); },
    stop() { running = false; },
    draw
  };
  let lx = 0, ly = 0;
  addEventListener('pointermove', e => {
    ptr.nx = e.clientX / W * 2 - 1; ptr.ny = 1 - e.clientY / H * 2; ptr.on = true;
    if (!running || !inv) return; const w = toPlane(ptr.nx, ptr.ny, inv), v = Math.hypot(e.clientX - lx, e.clientY - ly); lx = e.clientX; ly = e.clientY;
    push(w[0], w[1], 4.2, -Math.min(9, 1.5 + v * .22));
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { ptr.on = false; });
  new ResizeObserver(resize).observe(canvas); canvas.addEventListener('webglcontextlost', () => { running = false; canvas.style.display = 'none'; });
  return api;
}
