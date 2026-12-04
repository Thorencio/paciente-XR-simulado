// Malla del paciente del módulo de hombro: se modela en decúbito como los demás
// y la escena lo pone de pie. El brazo derecho va en dos piezas (brazo y
// antebrazo con mano) y la cabeza aparte, para animar las pruebas.
import fs from 'node:fs'; import zlib from 'node:zlib';
import { sm, sph, ell, cap, mz, head, torso, arm, hand, surfaceNets } from './mesh-lib.mjs';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

export const S = [-0.545, 0.105, 0.215]; // hombro derecho
export const E = [-0.285, 0.082, 0.292]; // codo derecho
const W = [-0.03, 0.135, 0.272];         // muñeca
const H = [0.03, 0.095, 0.10], K = [0.47, 0.078, 0.10], A = [0.88, 0.068, 0.097];

function thigh(p) {
  let d = cap(p, H, K, 0.083, 0.056);
  d = sm(d, ell(p, [0.22, 0.112, 0.10], [0.17, 0.072, 0.07]), 0.05);
  d = sm(d, ell(p, K, [0.052, 0.05, 0.058]), 0.03);
  return sm(d, ell(p, [0.472, 0.124, 0.10], [0.027, 0.012, 0.023]), 0.012);
}
function shank(p) {
  let d = cap(p, K, A, 0.05, 0.031);
  d = sm(d, ell(p, [0.60, 0.052, 0.10], [0.13, 0.046, 0.05]), 0.04);
  d = sm(d, ell(p, [0.495, 0.098, 0.10], [0.03, 0.022, 0.03]), 0.02);
  d = sm(d, ell(p, [0.892, 0.05, 0.097], [0.034, 0.033, 0.03]), 0.02);
  d = sm(d, cap(p, [0.895, 0.07, 0.097], [0.925, 0.19, 0.099], 0.03, 0.026), 0.025);
  return sm(d, ell(p, [0.918, 0.20, 0.10], [0.022, 0.03, 0.04]), 0.02);
}
const leg = (p) => sm(thigh(p), shank(p), 0.02);
const pelvis = (p) => sm(ell(p, [-0.02, 0.098, 0], [0.13, 0.098, 0.172]), ell(mz(p), [0.04, 0.098, 0.1], [0.07, 0.085, 0.09]), 0.05);
const armL = (p) => (p[2] < 0 ? arm(mz(p)) : 1);
const torsoArm = (p) => sm(sm(torso(p), armL(p), 0.03), pelvis(p), 0.06);

function handOnly(q) {
  let d = ell(q, [0.035, 0.142, 0.262], [0.058, 0.017, 0.044]);
  for (const [z, l] of [[0.232, 0.075], [0.25, 0.092], [0.27, 0.085], [0.289, 0.066]]) d = sm(d, cap(q, [0.08, 0.142, z], [0.08 + l, 0.128, z - 0.002], 0.0098, 0.0082), 0.006);
  return sm(d, cap(q, [0.015, 0.146, 0.228], [0.085, 0.138, 0.205], 0.0125, 0.0095), 0.012);
}
const upper = (p) => sm(cap(p, S, E, 0.052, 0.041), ell(p, [-0.54, 0.108, 0.218], [0.07, 0.058, 0.056]), 0.03);
const fore = (p) => sm(sm(cap(p, E, W, 0.041, 0.029), sph(p, E, 0.04), 0.012), handOnly(p), 0.012);

const SKIN = [206, 160, 126], HAIR = [72, 64, 58], LIP = [178, 104, 92];
const SHIRT = [62, 120, 96], COLLAR = [236, 236, 228], SHORTS = [52, 56, 66];

const parts = [
  { name: 'head', f: (p) => Math.max(head(p), p[0] + 0.625), n: head, min: [-0.93, 0.0, -0.115], max: [-0.6, 0.28, 0.115], h: 0.0048,
    attr(p) {
      const q = mz(p);
      const lipD = Math.min(ell(q, [-0.7055, 0.2145, 0.009], [0.0068, 0.0075, 0.019]), ell(p, [-0.6935, 0.2125, 0], [0.0078, 0.0085, 0.0215]));
      const lip = 1 - ss(0.0005, 0.004, lipD);
      const hair = Math.max(ss(-0.838, -0.852, p[0] + 0.05 * (0.21 - p[1]) * (p[1] > 0.05 ? 1 : 0)), p[1] < 0.115 && p[0] < -0.74 ? ss(0.115, 0.09, p[1]) : 0);
      return { col: SKIN.map((c, i) => c + (LIP[i] - c) * lip).map((c, i) => c + (HAIR[i] - c) * hair), mask: [0, 0, 0, 0] };
    } },
  { name: 'torso', f: (p) => Math.max(torsoArm(p), Math.max(-0.64 - p[0], p[0] - 0.13)), n: torsoArm, min: [-0.7, -0.03, -0.36], max: [0.15, 0.27, 0.36], h: 0.0125,
    attr(p) {
      const q = mz(p); const isArm = p[2] < 0 && arm(q) < torso(p) - 0.004 && q[2] > 0.2;
      const sleeve = isArm && p[0] < -0.40;
      const shorts = !isArm && p[0] > -0.12;
      const collar = !isArm && p[0] < -0.582 && Math.abs(p[2]) < 0.075 && p[1] > 0.1;
      const col = isArm && !sleeve ? SKIN : shorts ? SHORTS : collar ? COLLAR : SHIRT;
      const breath = !isArm && !shorts ? ss(-0.62, -0.48, p[0]) * (1 - ss(-0.15, 0, p[0])) * ss(0.05, 0.14, p[1]) : 0;
      return { col, mask: [0, 0, breath, 0] };
    } },
  { name: 'handL', f: (p) => Math.max(p[2] > -0.1 ? 1 : hand(mz(p)), -0.02 - p[0]), n: (p) => hand(mz(p)), min: [-0.03, 0.09, -0.34], max: [0.19, 0.19, -0.15], h: 0.0058,
    attr() { return { col: SKIN, mask: [0, 0, 0, 0] }; } },
  { name: 'upperR', f: (p) => Math.max(upper(p), p[0] - (E[0] + 0.015)), n: upper, min: [-0.63, 0.02, 0.13], max: [-0.24, 0.19, 0.36], h: 0.0062,
    attr(p) { return { col: p[0] < -0.40 ? SHIRT : SKIN, mask: [0, 0, 0, 0] }; } },
  { name: 'foreR', f: (p) => Math.max(fore(p), E[0] - 0.035 - p[0]), n: fore, min: [-0.34, 0.03, 0.17], max: [0.19, 0.19, 0.35], h: 0.006,
    attr() { return { col: SKIN, mask: [0, 0, 0, 0] }; } },
  { name: 'legs', f: (p) => leg(mz(p)), n: (p) => leg(mz(p)), min: [-0.08, -0.02, -0.21], max: [0.97, 0.25, 0.21], h: 0.0095,
    attr(p) { return { col: p[0] < 0.25 - 0.06 * (0.11 - p[1]) ? SHORTS : SKIN, mask: [0, 0, 0, 0] }; } },
];

const gradOf = (f) => (p) => { const e = 0.0012; const g = [f([p[0] + e, p[1], p[2]]) - f([p[0] - e, p[1], p[2]]), f([p[0], p[1] + e, p[2]]) - f([p[0], p[1] - e, p[2]]), f([p[0], p[1], p[2] + e]) - f([p[0], p[1], p[2] - e])]; const l = Math.hypot(...g) || 1; return g.map((x) => x / l); };

const out = {};
for (const pt of parts) {
  const g = gradOf(pt.n);
  const { pos, idx } = surfaceNets(pt.f, g, pt.min, pt.max, pt.h);
  const nv = pos.length / 3;
  if (nv > 65535) throw new Error(pt.name + ' demasiados vértices ' + nv);
  const N = [], Col = [], M = [];
  for (let i = 0; i < pos.length; i += 3) {
    const p = [pos[i], pos[i + 1], pos[i + 2]];
    N.push(...g(p).map((x) => Math.round(x * 127)));
    const a = pt.attr(p); Col.push(...a.col.map(Math.round)); M.push(...a.mask.map((x) => Math.round(clamp(x, 0, 1) * 255)));
  }
  const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
  for (let i = 0; i < pos.length; i++) { mn[i % 3] = Math.min(mn[i % 3], pos[i]); mx[i % 3] = Math.max(mx[i % 3], pos[i]); }
  const q = new Uint16Array(nv * 3); for (let i = 0; i < nv * 3; i++) q[i] = Math.round(((pos[i] - mn[i % 3]) / (mx[i % 3] - mn[i % 3] || 1)) * 65535);
  const hd = new Float32Array([nv, idx.length, ...mn, ...mx]);
  const buf = Buffer.concat([Buffer.from(hd.buffer), Buffer.from(q.buffer), Buffer.from(Int8Array.from(N).buffer), Buffer.from(Uint8Array.from(Col).buffer), Buffer.from(Uint8Array.from(M).buffer), Buffer.from(new Uint16Array(idx).buffer)]);
  out[pt.name] = zlib.deflateRawSync(buf, { level: 9 }).toString('base64');
  console.log(pt.name, nv, 'vértices', idx.length / 3, 'triángulos', 'x', mn[0].toFixed(3), mx[0].toFixed(3));
}
fs.writeFileSync('dist-mesh-hombro.json', JSON.stringify(out));
console.log('total', (JSON.stringify(out).length / 1024) | 0, 'KB');
