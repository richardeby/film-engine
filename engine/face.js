/* ============================================================================
   FACE  -  a painted face for medium and close shots  [closeup-lab]
   The figure painter (figure.js) calls FACE.draw for a head that is big on screen
   (FACE.wants). Below that size the old head (skin patch + hair oval) is drawn
   unchanged, so wide shots and every existing frame stay as they were.

   Everything is placed on the head in 3D (the head frame S.fh: F forward, U up,
   R right) and projected, so the face turns, nods and tilts with the head.
   Painting, back to front:
     neck stub -> head silhouette in the hair (or hood) colour with its rim ->
     the face mass in skin -> the planes as value masses (each plane's value from
     its normal against the key light: shadow, half, lit) -> sockets and
     under-plane accents -> ears -> eyes (white, dark iris, lids, lashes, a
     catchlight only where the light reaches the eye) -> brows -> nose -> mouth
     -> facial hair -> hairline masses -> folds -> the lit edge (a crescent of
     rim along the profile, the ear and the jaw on the light side).

   Parameters live in the actor's look (look.face = {...}) and on the look itself:
     look.skin            skin colour (any; FACE.SKINS has a range)
     look.hair            hair colour;  look.hairStyle  short | crop | long | tail |
                          bun | wrap | bald | curly   (and the costume's hood)
     look.face = {
       expr     'neutral' | 'fear' | 'anger' | 'grief' | 'resolve' | 'smile' |
                'surprise' | {fear: .6, resolve: .4} (blend) | [[t, expr], ...]
                (keys in scene seconds, eased) | (t) => expr
       say      [{ t, text, rate (chars/s, 13) }]  the mouth moves to the line
       gaze     null (follow lookAt, else ahead) | 'camera' | [x,y,z] | (t) => [x,y,z]
       blink    true (seeded blinks) | false | [t, t, ...] (blinks at these times)
       age      0 (young adult) .. 1 (old); -0.4 a teenager
       shape    { jaw, chin, cheek, long, nose, noseLen, eyes, brow, lips, ears } (1 = default)
       beard    null | 'stubble' | 'short' | 'full' | 'goatee' | 'mustache';  beardCol
       brows    brow colour (default from the hair);  iris  iris colour
       detail   'auto' (by size) | true (always) | false (never)
     }
   ========================================================================== */
(function (SE) {
  'use strict';
  const { clamp, lerp, smooth, css } = SE;
  const V = SE.FIG.V;
  const { add, sub, mul, madd, dot, norm, cross } = V;
  const TAU = Math.PI * 2;
  const FACE = {};

  /* ---------------- size gate ---------------- */
  FACE.MIN_PX = 30;    // head half-height on screen (px) where the painted face starts
  FACE.FULL_PX = 44;   // ... and where its small features are fully in
  /* A shot asks for the close-up detail with closeups: true (shots: [{ ..., closeups: true }]); without it
     nothing changes, so every existing scene renders exactly as before (the beach reference frames include
     close shots: t2-struggle f60 has a head 83 px high). look.face.detail: true / false forces it on / off. */
  FACE.wants = function (look, ryPx, mirror, L) {
    if (mirror) return false;
    const f = look.face;
    if (f && f.detail === false) return false;
    if (f && f.detail === true) return true;
    const shot = L && L.st && L.st.shot;
    if (!shot || !shot.closeups) return false;
    return ryPx >= FACE.MIN_PX;
  };

  /* ---------------- people ---------------- */
  FACE.SKINS = { porcelain: '#f2d0b8', fair: '#e6b898', light: '#d8a07c', olive: '#c08a60', tan: '#a87048',
    brown: '#8a5434', deep: '#64381f', ebony: '#43240f' };

  /* ---------------- expressions: action weights ----------------
     browUp both brows raise; browIn inner ends up(+)/down(-); browOut outer ends; knit pull together;
     lidUp upper lids open (+) / heavy (-); lidLow lower lids raise (squint); open mouth open; wide mouth
     stretch (+) / round (-); corner corners up (+) / down (-); press lips pressed; sneer upper lip raise;
     jaw jaw drop; cheek cheeks raised (smile folds); chin chin raised (grief) */
  const CH = ['browUp', 'browIn', 'browOut', 'knit', 'lidUp', 'lidLow', 'open', 'wide', 'corner', 'press', 'sneer', 'jaw', 'cheek', 'chin'];
  FACE.EXPR = {
    neutral: {},
    fear: { browUp: 0.75, browIn: 0.9, browOut: -0.25, knit: 0.45, lidUp: 0.7, lidLow: -0.05, open: 0.32, wide: 0.65, corner: -0.3, jaw: 0.2 },
    anger: { browUp: -0.45, browIn: -1.0, browOut: 0.25, knit: 1.0, lidUp: 0.2, lidLow: 0.5, press: 0.75, corner: -0.35, sneer: 0.35 },
    grief: { browUp: 0.15, browIn: 1.0, browOut: -0.65, knit: 0.6, lidUp: -0.45, lidLow: 0.2, open: 0.08, corner: -0.9, press: 0.2, chin: 0.6 },
    resolve: { browUp: -0.2, browIn: -0.45, knit: 0.45, lidUp: -0.15, lidLow: 0.35, press: 0.7, corner: -0.15 },
    smile: { browUp: 0.1, corner: 1.0, wide: 0.5, open: 0.12, lidLow: 0.55, cheek: 1.0 },
    surprise: { browUp: 1.0, browIn: 0.3, lidUp: 0.85, open: 0.7, wide: -0.3, jaw: 0.65 },
    disgust: { browIn: -0.5, knit: 0.6, lidLow: 0.5, sneer: 0.9, corner: -0.4, press: 0.2 },
  };
  function exprVec(e) {
    const out = {}; for (const k of CH) out[k] = 0;
    if (!e) return out;
    if (typeof e === 'string') e = { [e]: 1 };
    let tot = 0; for (const n in e) tot += Math.max(0, e[n]);
    const nk = tot > 1 ? 1 / tot : 1;
    for (const n in e) { const E = FACE.EXPR[n]; if (!E) continue; const w = Math.max(0, e[n]) * nk; for (const k in E) out[k] += E[k] * w; }
    return out;
  }
  function blendVec(a, b, u) { const o = {}; for (const k of CH) o[k] = lerp(a[k], b[k], u); return o; }
  FACE.exprAt = function (f, t) {
    const e = f && f.expr;
    if (!e) return exprVec(null);
    if (typeof e === 'function') return exprVec(e(t));
    if (Array.isArray(e)) {
      if (!e.length) return exprVec(null);
      if (t <= e[0][0]) return exprVec(e[0][1]);
      for (let i = 0; i < e.length - 1; i++) {
        const a = e[i], b = e[i + 1];
        if (t < b[0]) { const u = SE.easeInOut((t - a[0]) / Math.max(1e-6, b[0] - a[0])); return blendVec(exprVec(a[1]), exprVec(b[1]), u); }
      }
      return exprVec(e[e.length - 1][1]);
    }
    return exprVec(e);
  };

  /* ---------------- speech: the mouth to a line's timing ---------------- */
  const VIS = (ch) => {
    const c = (ch || ' ').toLowerCase();
    if ('a'.includes(c)) return [0.95, 0.15];
    if ('e'.includes(c)) return [0.6, 0.5];
    if ('iy'.includes(c)) return [0.4, 0.6];
    if ('o'.includes(c)) return [0.75, -0.55];
    if ('uw'.includes(c)) return [0.45, -0.75];
    if ('mbp'.includes(c)) return [0.0, 0.0];
    if ('fv'.includes(c)) return [0.14, 0.25];
    if ('r'.includes(c)) return [0.35, -0.3];
    if ('lntdszckgjqxh'.includes(c)) return [0.3, 0.2];
    if (c === ' ') return [0.1, 0];
    return [0.0, 0];   // punctuation: a pause
  };
  FACE.mouthAt = function (say, t) {
    if (!say) return null;
    for (const s of say) {
      const rate = s.rate || 13, txt = s.text || '', t0 = s.t, t1 = t0 + txt.length / rate;
      if (t < t0 - 0.12 || t > t1 + 0.18) continue;
      const u = (t - t0) * rate;
      let open = 0, wide = 0, wsum = 0;
      for (let j = Math.floor(u) - 2; j <= Math.floor(u) + 2; j++) {
        const w = Math.max(0, 1 - Math.abs(j + 0.5 - u) / 1.6);
        if (w <= 0) continue;
        const v = j < 0 || j >= txt.length ? [0, 0] : VIS(txt[j]);
        open += v[0] * w; wide += v[1] * w; wsum += w;
      }
      const env = smooth(t0 - 0.1, t0 + 0.04, t) * (1 - smooth(t1 - 0.02, t1 + 0.16, t));
      return { open: (wsum ? open / wsum : 0) * env, wide: (wsum ? wide / wsum : 0) * env, talking: env };
    }
    return null;
  };

  /* ---------------- blinks (seeded, deterministic) ---------------- */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const blinkShape = (d) => (d < 0 ? 0 : d < 0.055 ? d / 0.055 : d < 0.09 ? 1 : d < 0.22 ? 1 - (d - 0.09) / 0.13 : 0);
  FACE.blinkAt = function (f, t, seed) {
    if (f && f.blink === false) return 0;
    if (f && Array.isArray(f.blink)) { let c = 0; for (const tb of f.blink) c = Math.max(c, blinkShape(t - tb)); return c; }
    const s = (seed || 0) * 0.731;
    // one blink every 2.4 - 5.6 s, phase from the seed
    const per = 4.0, k0 = Math.floor((t - 0.3) / per) - 1;
    let c = 0;
    for (let k = k0; k <= k0 + 2; k++) { const tb = k * per + 0.6 + hash(k + s) * 2.6 + hash(s) * 1.7; c = Math.max(c, blinkShape(t - tb)); }
    return c;
  };

  /* ---------------- the head shape: rings (y, half width, front depth, back depth) ---------------- */
  function ringsFor(sh, jawDrop) {
    const jaw = sh.jaw || 1, chin = sh.chin || 1, cheek = sh.cheek || 1, long = sh.long || 1;
    const R = [
      [1.0, 0.0, 0.0, 0.0], [0.97, 0.3, 0.28, 0.38], [0.88, 0.6, 0.58, 0.74], [0.72, 0.82, 0.8, 0.97], [0.48, 0.95, 0.9, 1.05], [0.22, 0.99, 0.94, 1.03], [0.0, 1.0, 0.96, 0.98],
      [-0.2, 0.95 * cheek, 0.96, 0.82], [-0.48, 0.85 * jaw, 0.95, 0.5], [-0.7, 0.66 * jaw, 0.9, 0.26], [-0.86, 0.42 * chin * (0.7 + 0.3 * jaw), 0.85, 0.15], [-0.98, 0.2 * chin, 0.75, 0.15],
    ];
    for (const r of R) if (r[0] < 0) { r[0] = r[0] * long; if (r[0] < -0.45) r[0] -= jawDrop * 0.16 * smooth(-0.45, -0.9, r[0]); }
    return R;
  }
  function ringAt(R, y) {
    if (y >= R[0][0]) return R[0];
    for (let i = 0; i < R.length - 1; i++) {
      const a = R[i], b = R[i + 1];
      if (y >= b[0]) { const u = (a[0] - y) / Math.max(1e-6, a[0] - b[0]); return [y, lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u)]; }
    }
    return R[R.length - 1];
  }

  /* ---------------- drawing helpers ---------------- */
  const poly = (ctx, pts) => { ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); };
  const pathP = (pts) => (c) => { c.beginPath(); poly(c, pts); };
  const ch = (pts, n) => SE.FIG.chaikin(pts, n === undefined ? 1 : n);
  const mixC = (a, b, t) => SE.mix(a, b, t);
  const rgb = (c) => (typeof c === 'string' ? SE.hex(c) : c);
  function taper(ctx, pts, ws) {   // a stroke with a width per point (px), filled
    const n = pts.length; if (n < 2) return;
    const Lp = [], Rp = [];
    for (let i = 0; i < n; i++) {
      const a = pts[Math.max(i - 1, 0)], b = pts[Math.min(i + 1, n - 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      const w = ws[i] * 0.5;
      Lp.push([pts[i][0] - dy * w, pts[i][1] + dx * w]); Rp.push([pts[i][0] + dy * w, pts[i][1] - dx * w]);
    }
    ctx.beginPath(); ctx.moveTo(Lp[0][0], Lp[0][1]);
    for (let i = 1; i < n; i++) ctx.lineTo(Lp[i][0], Lp[i][1]);
    for (let i = n - 1; i >= 0; i--) ctx.lineTo(Rp[i][0], Rp[i][1]);
    ctx.closePath(); ctx.fill();
  }
  const quad = (a, c, b, n) => { const out = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; out.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]); } return out; };

  /* ======================================================================
     FACE.draw(ctx, K): K = { S, B, look, L, cam, mirror, col, rimC, ox, oy, ra, hc, rx, ry, ang, kH, hood, t, seed }
     ==================================================================== */
  FACE.draw = function (ctx, K) {
    const { S, B, look, L, cam } = K;
    const f = look.face || {};
    const sh = f.shape || {};
    const t = S.t || 0;
    const H = B.H;
    const fh = S.fh, Fw = fh.F, Uw = fh.U, Rw = fh.R;
    const hw = B.headW, hr = B.headR, hd = B.headW * 1.12;
    const pk = (p) => cam.pk(p[0], p[1], p[2], false);
    const W3 = (x, y, z) => [S.head[0] + Rw[0] * x * hw + Uw[0] * y * hr + Fw[0] * z * hd, S.head[1] + Rw[1] * x * hw + Uw[1] * y * hr + Fw[1] * z * hd, S.head[2] + Rw[2] * x * hw + Uw[2] * y * hr + Fw[2] * z * hd];
    const P = (x, y, z) => { const q = pk(W3(x, y, z)); return [q[0], q[1]]; };
    const camP = [cam.x, cam.y, cam.z];
    const toCam = norm(sub(camP, S.head));
    const facing = dot(Fw, toCam);
    const kH = K.kH, ryPx = K.ry;
    const fine = f.detail === true ? 1 : smooth(FACE.MIN_PX, FACE.FULL_PX, ryPx);   // small features fade in
    const lw = (m) => Math.max(0.6, m * hr * kH);   // a width in head-radius units -> px

    /* light: the key direction (toward the light), its screen offset for the rim */
    let toL = L.sunDir ? norm(L.sunDir) : norm(add(mul(toCam, -1), [0, 0.3, 0]));
    const rimW = clamp(0.011 * H * kH, 2.2, 9) * (look.rimK || 1);
    const oxF = K.ox / (Math.hypot(K.ox, K.oy) || 1) * rimW, oyF = K.oy / (Math.hypot(K.ox, K.oy) || 1) * rimW;
    const ra = K.ra;
    const rimRGB = rgb(L.rim);
    const shd = (c, k) => L.shade(c, k);
    const skin = look.skin || '#7a4c34';
    const hood = K.hood;
    const hoodK = hood ? 0.72 : 1;   // the face sits in the hood's shadow
    const age = f.age || 0;
    // a fill for deep skin in shadow, so its planes, brows and mouth keep a readable value structure
    const sRGBs = rgb(skin), lum = 0.2126 * sRGBs[0] + 0.7152 * sRGBs[1] + 0.0722 * sRGBs[2];
    const kFill = 1 + 0.9 * clamp((0.36 - lum) / 0.36, 0, 1);
    const skinS = shd(skin, kFill * hoodK);
    // a plane the key light reaches: the skin times the key's colour (not the ambient), so dark skin stays warm and deep
    const sl = SE.toLin(skin), rl = SE.toLin(rimRGB), KL = 2.6 * hoodK;
    const skinLit = SE.toSRGB([Math.min(1, sl[0] * rl[0] * KL + 0.02), Math.min(1, sl[1] * rl[1] * KL + 0.015), Math.min(1, sl[2] * rl[2] * KL + 0.01)]);
    const skinH = mixC(skinS, skinLit, 0.42);
    const hairCol = look.hairStyle === 'wrap' ? (look.wrap || look.hair) : look.hair;
    const greyHair = age > 0.45 ? mixC(rgb(hairCol), [0.62, 0.6, 0.58], smooth(0.45, 1.0, age) * 0.75) : rgb(hairCol);
    const hairS = shd(greyHair, 1.0);

    /* expression, speech, blink */
    const E = FACE.exprAt(f, t);
    const say = FACE.mouthAt(f.say, t);
    const blink = FACE.blinkAt(f, t, K.seed);
    const mOpen = clamp(E.open + (say ? say.open * 0.75 : 0) + E.jaw * 0.3, 0, 1.2);
    const mWide = clamp(E.wide + (say ? say.wide * 0.6 : 0), -1, 1);
    const jawDrop = clamp(E.jaw + mOpen * 0.45, 0, 1.2);
    const R = ringsFor(sh, jawDrop);

    /* the front surface: z on the face at (x, y), with the brow ridge, sockets, cheekbones, muzzle and chin */
    const surf = (x, y) => {
      const r = ringAt(R, y);
      const a = Math.max(r[1], 1e-3);
      const base = r[2] * Math.sqrt(Math.max(0, 1 - (x / a) * (x / a)));
      const ax = Math.abs(x);
      const g = (cx, cy, sx, sy) => Math.exp(-((ax - cx) * (ax - cx)) / (sx * sx) - ((y - cy) * (y - cy)) / (sy * sy));
      return base + 0.05 * (sh.brow || 1) * g(0.3, 0.16, 0.42, 0.07) - 0.075 * g(0.36, -0.02, 0.17, 0.11) + 0.04 * (sh.cheek || 1) * g(0.58, -0.22, 0.16, 0.13)
        + 0.05 * Math.exp(-(x * x) / 0.12 - ((y + 0.6) * (y + 0.6)) / 0.03) + 0.035 * Math.exp(-(x * x) / 0.05 - ((y + 0.88) * (y + 0.88)) / 0.012);
    };
    const S3 = (x, y, dz) => W3(x, y, surf(x, y) + (dz || 0));
    const SP = (x, y, dz) => { const q = pk(S3(x, y, dz)); return [q[0], q[1]]; };
    const vis = (x, y) => {   // does the surface at (x, y) face the lens?
      const e = 0.04, z0 = surf(x, y), zx = surf(x + e, y) - surf(x - e, y), zy = surf(x, y + e) - surf(x, y - e);
      const nl = norm([-zx / (2 * e) / hw, -zy / (2 * e) / hr, 1 / hd]);
      const n = norm(add(add(mul(Rw, nl[0]), mul(Uw, nl[1])), mul(Fw, nl[2])));
      return dot(n, norm(sub(camP, S3(x, y)))) + 0 * z0;
    };
    const normAt = (x, y) => {
      const e = 0.04, zx = surf(x + e, y) - surf(x - e, y), zy = surf(x, y + e) - surf(x, y - e);
      const nl = norm([-zx / (2 * e) / hw, -zy / (2 * e) / hr, 1 / hd]);
      return norm(add(add(mul(Rw, nl[0]), mul(Uw, nl[1])), mul(Fw, nl[2])));
    };

    /* ---------- silhouette: the hull of the rings ---------- */
    const ringPts = [];
    for (const r of R) for (let i = 0; i < 24; i++) {
      const a = i / 24 * TAU, ca = Math.cos(a), sa = Math.sin(a);
      ringPts.push(P(r[1] * sa, r[0], (ca > 0 ? r[2] : r[3]) * ca));
    }
    const headHull = ch(FILM.hull(ringPts), 1);
    // hair volume: the skull rings above the ears, a little bigger
    const hs = look.hood ? 'hood' : (look.hairStyle || 'short');
    const vol = hs === 'curly' ? 1.2 : hs === 'long' ? 1.09 : hs === 'crop' || hs === 'bald' ? 1.015 : hs === 'wrap' ? 1.1 : 1.06;
    const hairPts = [];
    for (const r of R) if (r[0] > -0.35) for (let i = 0; i < 24; i++) {
      const a = i / 24 * TAU, ca = Math.cos(a), sa = Math.sin(a);
      const back = ca < 0.25;
      const k = r[0] > 0.6 || back ? vol : 1.0;
      if (r[0] < 0.05 && !back) continue;
      ringPts && hairPts.push(P(r[1] * sa * k, r[0] * (r[0] > 0 ? (vol - 1) * 0.6 + 1 : 1), (ca > 0 ? r[2] : r[3] * (hs === 'long' ? 1.05 : 1)) * ca * k));
    }
    if (hs === 'long') { for (const s of [-1, 1]) { hairPts.push(P(s * 1.02, -0.75, -0.35)); hairPts.push(P(s * 0.9, -0.95, -0.55)); } }
    if (hs === 'curly') { hairPts.push(P(0, 1.22, -0.1)); }
    const hairHull = ch(FILM.hull(hairPts), 2);

    /* ---------- the face mask: skin region in front of the ears, below the hairline ---------- */
    const hairline = (x) => (hs === 'bald' ? 0.95 : 0.6 + 0.18 * Math.pow(Math.abs(x) / 0.8, 2) * 0 - 0.32 * smooth(0.45, 0.92, Math.abs(x))) - (sh.hairline || 0);
    const faceEdge = (y) => { const r = ringAt(R, y); return r[1] * (y > 0.25 ? 0.92 : y > -0.42 ? 0.9 : 1.0); };
    const faceSamp = [];
    for (let yi = 0; yi <= 14; yi++) {
      const y = lerp(0.75, -1.0, yi / 14);
      const e = faceEdge(y);
      for (let xi = 0; xi <= 8; xi++) {
        const x = lerp(-e, e, xi / 8);
        if (y > hairline(x) + 0.04) continue;
        faceSamp.push([x, y]);
      }
    }
    // only the part of the face that turns toward the lens (a head turned away shows just the cheek's edge)
    const faceVisSamp = faceSamp.filter(([x, y]) => vis(x, y) > -0.06);
    const faceVis = facing > -0.55 && faceVisSamp.length >= 8;
    const facePts = faceVisSamp.map(([x, y]) => SP(x, y));
    const faceHull = faceVis ? ch(FILM.hull(facePts), 1) : null;

    const cRim = css(rimRGB);
    const fillRim = (pts, body, k) => SE.Paint.rim(ctx, pathP(pts), css(body), cRim, oxF * (k || 1), oyF * (k || 1), ra * (k === undefined ? 1 : 1));

    /* ---------- 1. the neck under the jaw ---------- */
    {
      const n0 = W3(0, -0.45, -0.18), n1 = madd(S.neck, S.fc.U, -0.01 * H);
      const pts = [pk(n0), pk(vlerp3(n0, n1, 0.5)), pk(n1)];
      const w = 0.5 * hw * kH;
      const neck = ch(SE.FIG.ribbon(pts, [w * 0.95, w * 0.98, w * 1.05], 0.3, 0.3), 1);
      SE.Paint.rim(ctx, SE.FIG.pathOf([neck]), css(shd(skin, 0.82 * hoodK)), cRim, K.ox, K.oy, ra * 0.8);
    }

    /* ---------- 2. the head silhouette in the hair or hood colour ---------- */
    const outer = hs === 'bald' ? headHull : hairHull;
    const outerCol = hood ? shd(hood, 0.95) : hs === 'bald' ? skinS : hairS;
    if (hood) { ctx.fillStyle = css(outerCol); ctx.beginPath(); poly(ctx, outer); ctx.fill(); }   // under a hood the costume's shell carries the rim
    else SE.Paint.rim(ctx, pathP(outer), css(outerCol), cRim, oxF, oyF, ra);
    if (hs !== 'bald' && !hood) {   // a few painted masses in the hair: a lit mass toward the sky, a darker one at the nape
      ctx.save(); pathP(outer)(ctx); ctx.clip();
      const upLit = clamp(dot(Uw, [0, 1, 0]), 0, 1);
      ctx.fillStyle = css(shd(greyHair, 1.45), 0.55 * upLit);
      const top = [P(-0.75, 0.86, 0.35), P(-0.2, 1.08, 0.5), P(0.5, 1.02, 0.3), P(0.85, 0.7, 0.0), P(0.3, 0.8, 0.6)];
      ctx.beginPath(); poly(ctx, ch(top, 2)); ctx.fill();
      ctx.fillStyle = css(shd(greyHair, 0.7), 0.6);
      const nape = [P(-0.9, 0.0, -0.6), P(0, -0.3, -1.0), P(0.9, 0.0, -0.6), P(0.6, 0.45, -0.9), P(-0.6, 0.45, -0.9)];
      ctx.beginPath(); poly(ctx, ch(nape, 2)); ctx.fill();
      ctx.restore();
    }

    /* ---------- ears (behind the face mass, in front of the hair) ---------- */
    const earSide = (s) => {
      const en = mul(Rw, s);
      const v = dot(en, toCam);
      if (v < -0.25) return;
      if (hood || hs === 'long' || hs === 'wrap' || hs === 'curly') return;
      const es = sh.ears || 1;
      const pts = [P(s * 0.96, 0.12 * es, -0.02), P(s * 1.08, 0.08 * es, -0.12), P(s * 1.1, -0.12 * es, -0.2), P(s * 1.02, -0.36 * es, -0.12), P(s * 0.94, -0.36 * es, 0.0), P(s * 0.92, -0.1, 0.06)];
      const lit = dot(en, toL);
      const earC = mixC(shd(skin, 1.05), mixC([0.75, 0.22, 0.12], rimRGB, 0.5), clamp(lit + 0.35, 0, 1) * 0.55 * L.rimA);
      SE.Paint.rim(ctx, pathP(ch(pts, 2)), css(earC), cRim, oxF * 0.7, oyF * 0.7, ra);
      if (fine > 0.05 && v > 0.15) {   // the bowl of the ear
        ctx.fillStyle = css(shd(skin, 0.65), 0.6 * fine * smooth(0.15, 0.5, v));
        ctx.beginPath(); poly(ctx, ch([P(s * 1.0, 0.02, -0.08), P(s * 1.06, -0.1, -0.14), P(s * 1.0, -0.26, -0.1), P(s * 0.97, -0.12, -0.04)], 2)); ctx.fill();
      }
    };
    earSide(-1); earSide(1);

    if (!faceVis) { drawLitEdge(); return; }

    /* ---------- 3. the face mass ---------- */
    ctx.save();
    const facePath = pathP(faceHull);
    ctx.fillStyle = css(skinS); facePath(ctx); ctx.fill();
    facePath(ctx); ctx.clip();

    /* ---------- 4. planes as value masses ---------- */
    const planes = [];
    const Q = (pts) => planes.push(pts);
    Q([[-0.34, 0.62], [0.34, 0.62], [0.36, 0.2], [-0.36, 0.2]]);                       // forehead
    Q([[-0.14, -0.42], [0.14, -0.42], [0.14, -0.6], [-0.14, -0.6]]);                    // upper lip
    Q([[-0.13, -0.7], [0.13, -0.7], [0.1, -0.98], [-0.1, -0.98]]);                      // chin
    for (const s of [-1, 1]) {
      const M = (pts) => Q(pts.map(([x, y]) => [x * s, y]));
      M([[0.34, 0.62], [0.72, 0.42], [0.86, 0.12], [0.36, 0.2]]);                          // temple
      M([[0.06, 0.2], [0.62, 0.2], [0.68, 0.1], [0.1, 0.08]]);                             // brow ridge
      M([[0.62, 0.2], [0.86, 0.12], [0.92, -0.08], [0.68, 0.1]]);                          // outer brow / side
      M([[0.14, -0.14], [0.62, -0.16], [0.6, -0.42], [0.2, -0.4]]);                         // cheekbone front
      M([[0.62, -0.16], [0.92, -0.08], [0.86, -0.42], [0.6, -0.42]]);                       // cheek side
      M([[0.14, -0.42], [0.6, -0.42], [0.5, -0.72], [0.13, -0.7]]);                         // beside the mouth
      M([[0.6, -0.42], [0.86, -0.42], [0.66, -0.7], [0.5, -0.72]]);                         // jaw side
      M([[0.13, -0.7], [0.5, -0.72], [0.34, -0.9], [0.1, -0.98]]);                          // jaw under
    }
    const bands = [[], [], []], sky = [], down = [];
    for (const pl of planes) {
      const c3 = pl.map(([x, y]) => S3(x, y));
      // Newell normal of the plane
      let n = [0, 0, 0];
      for (let i = 0; i < c3.length; i++) { const a = c3[i], b = c3[(i + 1) % c3.length]; n[0] += (a[1] - b[1]) * (a[2] + b[2]); n[1] += (a[2] - b[2]) * (a[0] + b[0]); n[2] += (a[0] - b[0]) * (a[1] + b[1]); }
      n = norm(n); if (dot(n, Fw) < 0) n = mul(n, -1);
      { const cc = c3.reduce((a, q) => add(a, mul(q, 1 / c3.length)), [0, 0, 0]); if (dot(n, norm(sub(camP, cc))) < 0.02) continue; }   // a plane turned away from the lens is not seen
      const v = dot(n, toL);
      const scr = c3.map((p) => { const q = pk(p); return [q[0], q[1]]; });
      const sp = ch(scr, 2);
      const up = dot(n, [0, 1, 0]);
      bands[v > 0.38 ? 2 : v > 0.1 ? 1 : 0].push(sp);
      if (up > 0.25) sky.push(sp);
      if (up < -0.25) down.push(sp);
    }
    const fillUnion = (list, c, a) => { if (!list.length) return; ctx.fillStyle = css(c, a); ctx.beginPath(); for (const p of list) poly(ctx, SE.FIG.pathOf ? orientP(p) : p); ctx.fill(); };
    fillUnion(sky, mixC(shd(skin, 1.16 * kFill * hoodK), rgb(L.upper), 0.08), 1);  // planes facing the sky: a step up
    fillUnion(down, shd(skin, 0.84 * kFill * hoodK), 1);                                     // planes facing down: a step down
    fillUnion(bands[1].concat(bands[2]), skinH, 1);                                  // planes turned to the light
    fillUnion(bands[2], skinLit, clamp(0.3 + 0.6 * L.rimA, 0, 1) * (hood ? 0.8 : 1));

    /* ---------- 5. accents: sockets, under the nose, under the lip, under the chin, the hood's shadow ---------- */
    const dark = (pts, k, a) => { ctx.fillStyle = css(shd(skin, k * kFill * hoodK), a); ctx.beginPath(); poly(ctx, ch(pts.map(([x, y, dz]) => SP(x, y, dz || 0)), 2)); ctx.fill(); };
    for (const s of [-1, 1]) dark([[s * 0.12, 0.12], [s * 0.42, 0.17], [s * 0.66, 0.08], [s * 0.6, -0.14], [s * 0.36, -0.18], [s * 0.14, -0.1]], 0.74, 0.5 * fine + 0.12);
    dark([[-0.16, -0.43], [0.16, -0.43], [0.1, -0.5], [-0.1, -0.5]], 0.6, 0.6);           // under the nose
    dark([[-0.2, -0.73], [0.2, -0.73], [0.12, -0.8], [-0.12, -0.8]], 0.7, 0.5 * fine);   // under the lower lip
    if (hood) {
      const top = SP(0, 0.65), bot = SP(0, -0.4);
      const g = ctx.createLinearGradient(top[0], top[1], bot[0], bot[1]);
      g.addColorStop(0, css(shd(hood, 0.45), 0.6)); g.addColorStop(0.45, css(shd(hood, 0.5), 0.22)); g.addColorStop(1, css(shd(hood, 0.5), 0));
      ctx.fillStyle = g; facePath(ctx); ctx.fill();
    }

    /* ---------- 6. eyes ---------- */
    const gazeT = (() => {
      const g = f.gaze;
      if (g === 'camera') return camP;
      if (typeof g === 'function') return g(t);
      if (Array.isArray(g)) return g;
      if (S.lookAt && (S.lookW || 0) > 0.05) return S.lookAt;
      return null;
    })();
    let gx = 0, gy = 0;
    if (gazeT) {
      const d = norm(sub(gazeT, S.head));
      const lx = dot(d, Rw), ly = dot(d, Uw), lz = dot(d, Fw);
      const yaw = Math.atan2(lx, Math.max(lz, 0.05)), pit = Math.atan2(ly, Math.hypot(lx, lz));
      gx = clamp(yaw / 0.7, -1, 1); gy = clamp(pit / 0.6, -1, 1);
    }
    const eyeS = sh.eyes || 1;
    const open = clamp(1 + E.lidUp * 0.45 - (age > 0.5 ? (age - 0.5) * 0.3 : 0), 0.2, 1.6) * (1 - blink);
    const lowR = clamp(E.lidLow * 0.5 + E.cheek * 0.25, -0.2, 0.8) * (1 - blink * 0.5);
    const eyeA = fine;
    const drawEye = (s) => {
      const cx = s * 0.36, cy = -0.02;
      if (vis(cx, cy) < 0.02) return;
      const vv = smooth(0.02, 0.3, vis(cx, cy));
      const ew = 0.17 * eyeS, eh = 0.085 * eyeS;
      const inner = [cx - s * ew, cy - 0.005], outerC = [cx + s * ew, cy + 0.012 + (sh.tilt || 0) * 0.04];
      const up = (u) => [lerp(inner[0], outerC[0], u), lerp(inner[1], outerC[1], u) + Math.sin(u * Math.PI) * eh * open * (u < 0.5 ? 1.0 : 0.92)];
      const lo = (u) => [lerp(inner[0], outerC[0], u), lerp(inner[1], outerC[1], u) - Math.sin(u * Math.PI) * eh * (0.75 - lowR * 0.6) * (open > 0.05 ? 1 : 0.0)];
      const N = 8, upP = [], loP = [];
      for (let i = 0; i <= N; i++) { const u = i / N; const a = up(u), b = lo(u); upP.push(SP(a[0], a[1], -0.02)); loP.push(SP(b[0], b[1], -0.02)); }
      const almond = upP.concat(loP.slice(1, N).reverse());
      ctx.save(); ctx.globalAlpha = eyeA * vv;
      // the white: muted, in the face's light
      const white = mixC(shd('#e4dcd0', 0.95 * hoodK), skinS, 0.3);
      if (open > 0.06) {
        ctx.fillStyle = css(white); ctx.beginPath(); poly(ctx, almond); ctx.fill();
        ctx.save(); ctx.beginPath(); poly(ctx, almond); ctx.clip();
        // the iris: a dark disc that follows the gaze
        const ic = SP(cx + gx * 0.085 * eyeS, cy + gy * 0.045 + 0.004, 0.0);
        const ir = 0.072 * eyeS * hw * kH;
        ctx.fillStyle = css(shd(f.iris || '#2c1a10', 1.0)); ctx.beginPath(); ctx.ellipse(ic[0], ic[1], ir * (0.75 + 0.25 * vv), ir, K.ang, 0, TAU); ctx.fill();
        ctx.fillStyle = css(shd('#060404', 1)); ctx.beginPath(); ctx.ellipse(ic[0], ic[1], ir * 0.45, ir * 0.48, K.ang, 0, TAU); ctx.fill();
        // the upper lid's shadow across the top of the eye
        ctx.fillStyle = css(shd(skin, 0.45), 0.55); ctx.beginPath(); poly(ctx, upP.concat(upP.map((q) => [q[0], q[1] + ir * 0.55]).reverse())); ctx.fill();
        // a catchlight only where the light reaches the eye
        const en = normAt(cx, cy);
        const cl = smooth(-0.15, 0.35, dot(en, toL)) * (hood ? 0.6 : 1) + (f.catch || 0);
        if (cl > 0.03) {
          const lx = K.ox / (Math.hypot(K.ox, K.oy) || 1), ly = K.oy / (Math.hypot(K.ox, K.oy) || 1);
          ctx.fillStyle = css(mixC(rimRGB, [1, 1, 1], 0.5), clamp(cl, 0, 1) * 0.9);
          ctx.beginPath(); ctx.arc(ic[0] + lx * ir * 0.42, ic[1] + ly * ir * 0.42, Math.max(0.8, ir * 0.22), 0, TAU); ctx.fill();
        }
        ctx.restore();
      }
      // the lid: skin above the eye down to the lash line, then the lash line (thicker to the outside)
      const crease = [];
      for (let i = 0; i <= N; i++) { const u = i / N; const a = up(u); crease.push(SP(a[0], a[1] + eh * (0.55 + 0.35 * Math.max(open - 1, 0)) * Math.sin(u * Math.PI) + 0.01, -0.01)); }
      ctx.fillStyle = css(shd(skin, 0.9 * hoodK)); ctx.beginPath(); poly(ctx, upP.concat(crease.slice().reverse())); ctx.fill();
      ctx.fillStyle = css(shd('#140c0a', 1), 0.92);
      taper(ctx, upP, upP.map((q, i) => lw(0.022 + 0.03 * (s > 0 ? i / N : 1 - i / N)) * (0.6 + 0.4 * eyeS)));
      ctx.fillStyle = css(shd(skin, 0.6), 0.6);
      taper(ctx, crease, crease.map((q, i) => lw(0.012) * Math.sin(i / N * Math.PI)));
      if (open > 0.06) { ctx.fillStyle = css(shd(skin, 0.7), 0.55); taper(ctx, loP, loP.map((q, i) => lw(0.014) * Math.sin(i / N * Math.PI))); }
      if (age > 0.35) {   // bags and crow's feet
        ctx.fillStyle = css(shd(skin, 0.7), 0.35 * smooth(0.35, 0.9, age));
        const bag = []; for (let i = 0; i <= 6; i++) { const u = i / 6; const b = lo(u); bag.push(SP(b[0], b[1] - 0.07, -0.01)); }
        taper(ctx, bag, bag.map((q, i) => lw(0.016) * Math.sin(i / 6 * Math.PI)));
        for (const k of [-1, 0, 1]) { const a = SP(cx + s * (ew + 0.03), cy + k * 0.035), b = SP(cx + s * (ew + 0.12), cy + k * 0.07 - 0.01); ctx.fillStyle = css(shd(skin, 0.68), 0.4 * smooth(0.45, 1, age)); taper(ctx, [a, b], [lw(0.012), lw(0.004)]); }
      }
      ctx.restore();
    };
    drawEye(-1); drawEye(1);

    /* ---------- 7. brows ---------- */
    {
      const bc = shd(f.brows || (age > 0.55 ? mixC(rgb(hairCol), [0.6, 0.58, 0.55], 0.6) : hairCol), 0.85);
      ctx.fillStyle = css(bc, 0.95 * (0.35 + 0.65 * fine));
      for (const s of [-1, 1]) {
        const lift = E.browUp * 0.085, inn = E.browIn * 0.08, out = E.browOut * 0.06, kn = E.knit * 0.035;
        const p0 = [s * (0.12 - kn), 0.15 + lift + inn], p1 = [s * 0.33, 0.2 + lift + inn * 0.35 + out * 0.3 + Math.max(0, E.browUp) * 0.02], p2 = [s * 0.58, 0.14 + lift * 0.8 + out];
        if (vis(p1[0], p1[1]) < -0.05) continue;
        const pts = [p0, p1, p2].map(([x, y]) => SP(x, y, 0.025));
        const sm = quad(pts[0], [2 * pts[1][0] - (pts[0][0] + pts[2][0]) / 2, 2 * pts[1][1] - (pts[0][1] + pts[2][1]) / 2], pts[2], 6);
        const th = (sh.browW || 1) * (age > 0.6 ? 0.8 : 1);
        taper(ctx, sm, sm.map((q, i) => lw(lerp(0.07, 0.03, i / 6) * th)));
      }
      if (E.knit > 0.25 && fine > 0.2) {   // the knit between the brows
        ctx.fillStyle = css(shd(skin, 0.62 * hoodK), 0.6 * smooth(0.25, 0.9, E.knit) * fine);
        for (const s of [-1, 1]) taper(ctx, [SP(s * 0.05, 0.2), SP(s * 0.035, 0.08)], [lw(0.016), lw(0.008)]);
      }
      if ((E.browUp > 0.3 || age > 0.5) && fine > 0.2) {   // forehead lines
        ctx.fillStyle = css(shd(skin, 0.7 * hoodK), 0.42 * Math.max(smooth(0.3, 1, E.browUp), smooth(0.5, 1, age) * 0.8) * fine);
        for (const y of [0.34, 0.44]) { const pts = [SP(-0.34, y - 0.01), SP(0, y + 0.02), SP(0.34, y - 0.01)]; taper(ctx, quad(pts[0], [2 * pts[1][0] - (pts[0][0] + pts[2][0]) / 2, 2 * pts[1][1] - (pts[0][1] + pts[2][1]) / 2], pts[2], 6), [0.3, 0.8, 1, 1, 1, 0.8, 0.3].map((k) => lw(0.012) * k)); }
      }
    }

    /* ---------- 8. folds: smile lines, age ---------- */
    {
      const fa = clamp(E.cheek * 0.7 + Math.max(E.corner, 0) * 0.3 + age * 0.5 + E.sneer * 0.4, 0, 1);
      if (fa > 0.08 && fine > 0.2) {
        for (const s of [-1, 1]) {
          const pts = [SP(s * 0.2, -0.36), SP(s * 0.32, -0.52), SP(s * (0.3 + 0.04 * E.corner), -0.7)];
          if (vis(s * 0.3, -0.5) < 0) continue;
          ctx.fillStyle = css(shd(skin, 0.62 * hoodK), 0.55 * fa * fine);
          taper(ctx, quad(pts[0], pts[1], pts[2], 6), [0.4, 1, 1, 0.9, 0.7, 0.5, 0.2].map((k) => lw(0.02) * k));
        }
      }
    }

    /* ---------- 9. nose ---------- */
    {
      const nz = sh.nose || 1, nl = sh.noseLen || 1;
      const ty = -0.34 * nl - 0.04, tz = 0.24 * nz;
      const bridge = S3(0, 0.0, 0.0), tip = S3(0, ty, tz), base = S3(0, ty - 0.08, tz * 0.45);
      const wingL = S3(-0.15 * nz, ty - 0.04, 0.06), wingR = S3(0.15 * nz, ty - 0.04, 0.06);
      const pts3 = [bridge, wingR, base, wingL];
      const q = (p) => { const r = pk(p); return [r[0], r[1]]; };
      // the side planes: each its own value
      for (const [w, sgn] of [[wingL, -1], [wingR, 1]]) {
        const n = norm(cross(sub(tip, bridge), sub(w, bridge))); const nn = dot(n, mul(Rw, sgn)) < 0 ? mul(n, -1) : n;
        const v = dot(nn, toL), fv = dot(nn, toCam);
        if (fv < -0.2) continue;
        const c = v > 0.4 ? skinLit : v > 0.05 ? skinH : shd(skin, (dot(nn, [0, 1, 0]) > 0.2 ? 1.08 : 0.86) * hoodK);
        ctx.fillStyle = css(c, v > 0.4 ? clamp(0.25 + 0.45 * L.rimA, 0, 1) : 1);
        ctx.beginPath(); poly(ctx, ch([q(bridge), q(tip), q(base), q(w)], 1)); ctx.fill();
      }
      // the nose as a mass over the cheek in three-quarter and profile (rim-lit edge)
      const side = Math.abs(dot(Rw, toCam));
      if (side > 0.25) {
        const sg = dot(Rw, toCam) > 0 ? -1 : 1;   // the far wing hides behind the nose
        const prof = [q(S3(0, 0.12, 0.0)), q(tip), q(base), q(S3(sg * 0.15 * nz, ty - 0.04, 0.05)), q(S3(sg * 0.1, 0.0, 0.0))];
        ctx.restore(); ctx.save();   // out of the face clip: the nose may stick out of the silhouette
        SE.Paint.rim(ctx, pathP(ch(prof, 1)), css(skinS), cRim, oxF * 0.8, oyF * 0.8, ra * smooth(0.25, 0.6, side));
        facePath(ctx); ctx.clip();
      }
      // nostrils
      if (fine > 0.1 && facing > 0.1) {
        ctx.fillStyle = css(shd(skin, 0.4), 0.75 * fine);
        for (const s of [-1, 1]) { const c = SP(s * 0.075 * nz, ty - 0.065, tz * 0.4); ctx.beginPath(); ctx.ellipse(c[0], c[1], lw(0.035 * nz), lw(0.018), K.ang + s * 0.4, 0, TAU); ctx.fill(); }
      }
    }

    /* ---------- 10. mouth ---------- */
    if (vis(0, -0.62) > -0.02) {
      const lips = (sh.lips || 1) * (1 - age * 0.3);
      const my = -0.62, mw = 0.25 * (1 + 0.28 * mWide + 0.12 * Math.max(E.corner, 0)) * (1 - 0.15 * E.press);
      const cornerY = 0.07 * E.corner - 0.02 * E.press, sneer = 0.05 * E.sneer;
      const op = mOpen * 0.16 * (1 - 0.6 * E.press);
      const lipCol = mixC(rgb(skin), [0.36, 0.1, 0.08], 0.3);   // lips: the skin, deeper and redder (never lighter than it)
      const L1 = [-mw, my + cornerY], R1 = [mw, my + cornerY];
      const upLine = (u) => [lerp(L1[0], R1[0], u), my + cornerY * Math.pow(Math.abs(u - 0.5) * 2, 1.6) + 0.012 * Math.sin(u * Math.PI) + sneer * Math.sin(u * Math.PI)];
      const loLine = (u) => [lerp(L1[0], R1[0], u), my + cornerY * Math.pow(Math.abs(u - 0.5) * 2, 1.6) - op * Math.sin(u * Math.PI) * (0.85 + 0.15 * (1 - Math.abs(mWide)))];
      const N = 10, upP = [], loP = [], upT = [], loB = [];
      for (let i = 0; i <= N; i++) {
        const u = i / N, a = upLine(u), b = loLine(u);
        upP.push(SP(a[0], a[1], 0.02)); loP.push(SP(b[0], b[1], 0.02));
        upT.push(SP(a[0] * 0.92, a[1] + (0.045 + 0.02 * lips) * Math.sin(u * Math.PI) * (1 - 0.5 * E.press) + 0.005, 0.03));
        loB.push(SP(b[0] * 0.85, b[1] - (0.05 + 0.03 * lips) * Math.sin(u * Math.PI) * (1 - 0.55 * E.press) - 0.005, 0.02));
      }
      const mf = 0.4 + 0.6 * fine;
      // upper lip (faces down: in shadow), lower lip (faces up: catches light)
      ctx.fillStyle = css(shd(lipCol, 0.78 * kFill * hoodK), 0.9 * mf); ctx.beginPath(); poly(ctx, ch(upT.concat(upP.slice().reverse()), 1)); ctx.fill();
      ctx.fillStyle = css(shd(lipCol, 1.0 * kFill * hoodK), 0.8 * mf); ctx.beginPath(); poly(ctx, ch(loP.concat(loB.slice().reverse()), 1)); ctx.fill();
      if (op > 0.012) {   // the open mouth: dark, with a hint of teeth under the upper lip
        const hole = upP.concat(loP.slice(1, N).reverse());
        ctx.fillStyle = css(shd('#1a0c0a', 1), mf); ctx.beginPath(); poly(ctx, hole); ctx.fill();
        if (E.corner > 0.3 || mOpen > 0.5) {
          ctx.save(); ctx.beginPath(); poly(ctx, hole); ctx.clip();
          ctx.fillStyle = css(shd('#d8d0c4', 0.75 * hoodK), 0.7 * mf);
          ctx.beginPath(); poly(ctx, upP.concat(upP.map((q) => [q[0], q[1] + lw(0.05)]).reverse())); ctx.fill();
          ctx.restore();
        }
      }
      ctx.fillStyle = css(shd('#1c0e0c', 1), 0.85 * mf);   // the parting line
      taper(ctx, upP, upP.map((q, i) => lw(0.016 + 0.008 * Math.sin(i / N * Math.PI))));
      if (E.corner < -0.2 && fine > 0.2) {   // corners pulled down
        ctx.fillStyle = css(shd(skin, 0.62 * hoodK), 0.5 * smooth(0.2, 0.9, -E.corner) * fine);
        for (const s of [-1, 1]) taper(ctx, [SP(s * mw, my + cornerY), SP(s * (mw + 0.03), my + cornerY - 0.1)], [lw(0.016), lw(0.004)]);
      }
      if (E.chin > 0.2 && fine > 0.2) {   // the chin puckers (grief)
        ctx.fillStyle = css(shd(skin, 0.7 * hoodK), 0.4 * E.chin * fine);
        ctx.beginPath(); poly(ctx, ch([SP(-0.1, -0.82), SP(0.1, -0.82), SP(0.06, -0.9), SP(-0.06, -0.9)], 2)); ctx.fill();
      }
    }

    /* ---------- 11. facial hair ---------- */
    if (f.beard) {
      const bcol = rgb(f.beardCol || (age > 0.5 ? mixC(rgb(hairCol), [0.62, 0.6, 0.58], 0.65) : hairCol));
      const bd = f.beard;
      const mouthHole = [];
      for (let i = 0; i <= 8; i++) { const u = i / 8, a = Math.PI * 2 * u; mouthHole.push(SP(Math.cos(a) * 0.3, -0.64 + Math.sin(a) * (0.09 + mOpen * 0.08), 0.03)); }
      const region = bd === 'goatee' ? [[-0.26, -0.55], [0.26, -0.55], [0.22, -0.95], [0, -1.02], [-0.22, -0.95]]
        : bd === 'mustache' ? [[-0.3, -0.5], [0.3, -0.5], [0.33, -0.62], [-0.33, -0.62]]
          : [[-0.9, -0.12], [-0.86, -0.44], [-0.68, -0.74], [-0.38, -0.95], [0, -1.04], [0.38, -0.95], [0.68, -0.74], [0.86, -0.44], [0.9, -0.12], [0.74, -0.38], [0.42, -0.6], [0, -0.66], [-0.42, -0.6], [-0.74, -0.38]];
      const pts = ch(region.map(([x, y]) => SP(x, y, bd === 'full' ? 0.06 : 0.02)), 2);
      const a = bd === 'stubble' ? 0.3 : bd === 'short' ? 0.78 : 0.95;
      ctx.save();
      ctx.beginPath(); poly(ctx, pts);
      if (bd !== 'mustache' && bd !== 'stubble') { poly(ctx, mouthHole.slice().reverse()); }
      ctx.fillStyle = css(shd(bcol, 0.95), a); ctx.fill('evenodd');
      if (bd !== 'stubble' && bd !== 'mustache') {   // the mustache over the lip
        ctx.beginPath(); poly(ctx, ch([SP(-0.32, -0.6), SP(-0.12, -0.5), SP(0, -0.52), SP(0.12, -0.5), SP(0.32, -0.6), SP(0, -0.58)], 1)); ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();   // out of the face clip

    /* ---------- 12. the hairline over the forehead and temples ---------- */
    if (hs !== 'bald' && !hood) {
      const front = [];
      const n = 10;
      for (let i = 0; i <= n; i++) { const x = lerp(-0.95, 0.95, i / n); const y = hairline(x) - (hs === 'curly' ? 0.04 : 0); front.push([x, y]); }
      const pts = front.map(([x, y]) => P(x * vol, y, Math.max(0, surf(x, y)) * vol + 0.015));
      for (let i = n; i >= 0; i--) { const x = lerp(-0.95, 0.95, i / n) * 0.8; pts.push(P(x * vol, 1.0, 0.1)); }
      const fr = ch(pts, 1);
      ctx.fillStyle = css(hairS); ctx.beginPath(); poly(ctx, fr); ctx.fill();   // no rim: its top edge is inside the hair
      // locks: a few tapered masses from the crown to the hairline, in two values, breaking the hairline
      if (hs !== 'crop' && fine > 0.05) {
        const part = (sh.part === undefined ? 0.25 : sh.part);
        const L2 = hs === 'curly' ? [[-0.75, 0.42], [-0.45, 0.58], [-0.15, 0.62], [0.15, 0.62], [0.45, 0.58], [0.75, 0.42]] : [[-0.82, 0.3], [-0.5, 0.5], [-0.16, 0.58], [part + 0.08, 0.6], [0.48, 0.52], [0.8, 0.32]];
        L2.forEach(([x, y], j) => {
          const z = Math.max(0, surf(x, y)) * vol + 0.02;
          const a = P(part * 0.6 + x * 0.25, 1.02, 0.15), b = P(x * 0.92, (y + 1.0) * 0.5 + 0.06, 0.7 * vol), c = P(x * 1.02, y - 0.06 - 0.03 * (j % 2), z);
          ctx.fillStyle = css(shd(greyHair, j % 2 ? 1.3 : 0.72), j % 2 ? 0.55 : 0.6);
          taper(ctx, quad(a, b, c, 6), [0.15, 0.55, 0.85, 1, 0.9, 0.6, 0.15].map((k) => lw(hs === 'curly' ? 0.16 : 0.1) * k));
        });
      }
    }
    if (hood) {   // the hood's front edge around the face, rim-lit
      // the lip follows the face's own edge: just off the skin at the sides and the brow
      const edge = (a, k) => { const x = Math.cos(a) * 0.99 * k, y = -0.4 + Math.sin(a) * 1.04 * k; return P(x, y, Math.max(0, surf(x * 0.97, y)) + 0.07 * k); };
      const lip = [], inner = [];
      for (let i = 0; i <= 14; i++) lip.push(edge(lerp(-0.15, Math.PI + 0.15, i / 14), 1.0));
      for (let i = 14; i >= 0; i--) inner.push(edge(lerp(-0.15, Math.PI + 0.15, i / 14), 0.92));
      ctx.fillStyle = css(shd(hood, 1.12)); ctx.beginPath(); poly(ctx, ch(lip.concat(inner), 1)); ctx.fill();   // no rim of its own: the hood shell carries it
    }

    drawLitEdge();

    /* the lit edge: a crescent of rim on the light side of the head's outer silhouette only
       (where it runs over the face it is skin-tinted: the profile, the cheek and the jaw) */
    function drawLitEdge() {
      if (ra < 0.01) return;
      ctx.save();
      const sil = hs === 'bald' ? headHull : ch(FILM.hull(hairPts.concat(ringPts)), 2);   // the true outline of the whole head
      const cres = (c) => { c.beginPath(); poly(c, sil); poly(c, sil.map((q) => [q[0] - oxF, q[1] - oyF]).reverse()); };
      pathP(sil)(ctx); ctx.clip();
      if (!hood) { cres(ctx); ctx.fillStyle = css(rimRGB, clamp(ra * 0.9, 0, 1)); ctx.fill('evenodd'); }
      // the face's own profile edge (jaw, cheek, chin) where it is the outline against the background
      if (faceHull) {
        ctx.save(); pathP(faceHull)(ctx); ctx.clip();
        // only where the outline's crescent runs over the face
        cres(ctx); ctx.save(); ctx.clip('evenodd');
        cres(ctx); ctx.fillStyle = css(skinLit, clamp(ra, 0, 1)); ctx.fill('evenodd');
        ctx.restore(); ctx.restore();
      }
      ctx.restore();
    }
  };

  function vlerp3(a, b, u) { return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  function orientP(p) { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return s > 0 ? p.slice().reverse() : p; }

  SE.FACE = FACE;
  window.FACE = FACE;
})(window.SE);
