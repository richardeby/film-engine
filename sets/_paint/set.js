/* ============================================================================
   PAINTER KIT (sets/_paint)  -  shared helpers that make a coded set read as painted.
   ----------------------------------------------------------------------------
   Not a place: the catalog skips names that start with '_'. A set loads it the way costumes load
   costumes/_cloth.js:
       LIB.registerSet('my-set', { deps: { sets: ['_paint'] }, ...,
         create(set) { const PK = LIB.set('_paint'); return { glsl: PK.glsl + MY_GLSL, ... }; } });
   Then the GLSL helpers below (all named pk*) are available in the set's shader, and the canvas
   helpers (PK.foliage, PK.shaftC, PK.rough, PK.rockFace, PK.occlude, PK.massPath, PK.rng) in its
   near / mid / drawOver painting. Reference and recipes: PAINTER.md and SETS.md ("The painter kit").
   Where each technique comes from (the sets that read as painted):
     pkPasses     broad warm and cool brush passes over an albedo      walled-market stoneAlb
     pkSteps(C)   light pushed into a few painted values, edges brushed  (new: the beach's value grouping)
     pkGrid(K)    a grid (tiles, panels, flags) whose joints come and go walled-market's broken joints
     pkGrime      a damp foot, streaks running down                       neon-street facade, walled-market
     pkPool       a pool of light with a brushed edge                     walled-market's brushed shadow edge
     pkStone      painted stone in courses                                walled-market stoneAlb (colours as args)
     pkShaft      a light shaft as a shape (edges, streaks), not a glow   (new; station-corridor)
     pkHazeLayer  smoke or mist drifting in strokes                       (new; casino-hall)
     pkFg         the foreground falls into cool shade                    shore-dawn, walled-market groundM
   Built while redoing subway-station (surfaces, occlude), jungle-river (foliage, shaftC),
   station-corridor (pkShaft), pass-night (rough, rockFace), casino-hall (pkHazeLayer), moon-surface. [painter-lab]
   Everything is a pure function of its inputs (no time sources), so frames stay deterministic.
   ========================================================================== */
(function () {
  'use strict';

  const GLSL = `
/* ---------------- painter kit (sets/_paint) ---------------- */
// a brush stroke field (0..1): value noise stretched along the stroke; len = stroke length and width (m)
float pkStroke(vec2 q, vec2 len, float seed){ return vnoise(q / len + vec2(seed * 7.31, seed * 3.17)); }

// broad brush passes over an albedo: value +-amt, and warm and cool passes (q in metres on the surface)
vec3 pkPasses(vec3 a, vec2 q, float amt, float seed){
  float bs = vnoise(vec2(q.x * 0.45 + seed, q.y * 1.6));
  float bw = vnoise(vec2(q.x * 0.22 - seed, q.y * 0.5 + 4.0));
  a *= 1.0 - amt + 2.0 * amt * bs;
  a = mix(a, a * vec3(1.12, 0.96, 0.86), smoothstep(0.45, 0.8, bw) * 0.8);
  a = mix(a, a * vec3(0.88, 0.92, 1.12), smoothstep(0.55, 0.2, bw) * 0.6);
  return a;
}

// a value pushed into n painted steps; wob moves the step edges (in steps; feed it a stroke), soft = edge width
float pkSteps(float x, float n, float wob, float soft){
  float y = max(x, 0.0) * n + wob;
  float i = floor(y), f = fract(y);
  return max((i + smoothstep(0.5 - soft, 0.5 + soft, f)) / n, 0.0);
}
// the same for a light colour: the hue kept, the value stepped; k blends from smooth (0) to stepped (1)
vec3 pkStepsC(vec3 L, float n, float wob, float soft, float k){
  float v = max(max(L.r, L.g), L.b);
  float s = pkSteps(sqrt(v), n, wob, soft); s *= s;   // stepped in a perceptual (square-root) scale
  return mix(L, L * (s / max(v, 1e-4)), k);
}

// a pool of light on a surface (0..1): centre c, radii r, its edge broken by a brush (brk ~ 0.2..0.5)
float pkPool(vec2 p, vec2 c, vec2 r, float brk, float seed){
  float d = length((p - c) / r) + (vnoise(p * 1.7 + seed) - 0.5) * brk;
  return 1.0 - smoothstep(0.55, 1.0, d);
}

// a grid (tiles, panels, flags) painted, not drawn: the joint mask (0..1) is lost where the brush passed,
// and joints narrower than a pixel melt away. cell = cell size (m), stag = row offset (0..1), w = joint
// width (m), aa = the pixel footprint (m), id = the cell's index (for per-cell tone); pkGridK: keep = how much
// of the area keeps its joints (0..1)
float pkGridK(vec2 uv, vec2 cell, float stag, float w, vec2 aa, float seed, float keep, out vec2 id){
  float row = floor(uv.y / cell.y);
  vec2 g = vec2(uv.x / cell.x + stag * mod(row, 2.0), uv.y / cell.y);
  id = floor(g);
  vec2 f = fract(g);
  vec2 e = min(f, 1.0 - f) * cell;
  float px = max(aa.x, aa.y);
  float j = 1.0 - smoothstep(w * 0.5, w * 0.5 + px * 1.2, min(e.x, e.y));
  float lose = smoothstep(keep - 0.12, keep + 0.12, vnoise(uv * vec2(0.7, 1.4) + seed * 5.0));
  float far = clamp(px / w - 0.6, 0.0, 1.0);
  return j * (1.0 - 0.92 * lose) * (1.0 - far);
}
// the same keeping about half the joints
float pkGrid(vec2 uv, vec2 cell, float stag, float w, vec2 aa, float seed, out vec2 id){ return pkGridK(uv, cell, stag, w, aa, seed, 0.5, id); }

// grime and wear on a wall (0..1 darkening): a damp foot up to 'foot' metres, streaks running down
float pkGrime(vec2 q, float foot, float streaks, float seed){
  float g = (1.0 - smoothstep(0.0, foot, q.y)) * (0.55 + 0.45 * vnoise(vec2(q.x * 0.9, seed)));
  g += smoothstep(0.55, 0.85, vnoise(vec2(q.x * 2.4 + seed, q.y * 0.15))) * streaks;
  return clamp(g, 0.0, 1.0);
}

// painted stone in courses (walled-market's stoneAlb with the colours as arguments): q = (along, up) in
// metres, id = a per-face seed, detail 0..1 (fade it with distance), dk / lt = dark and light stone
vec3 pkStone(vec2 q, float id, float detail, vec3 dk, vec3 lt){
  float n = fbm3(q * vec2(0.16, 0.22) + id * 3.1);
  vec3 a = mix(dk, lt, smoothstep(0.15, 0.85, n));
  a = pkPasses(a, q, 0.16, id);
  float lip = smoothstep(0.78, 0.92, fract((q.y + 0.13 * vnoise(vec2(q.x * 0.4, id))) / 0.56)) * smoothstep(0.55, 0.8, vnoise(q * vec2(1.6, 0.8) + 9.0));
  a *= 1.0 + 0.22 * lip * detail;
  float row = (q.y + 0.13 * vnoise(vec2(q.x * 0.4, id))) / 0.56;
  float ri = floor(row), rf = fract(row);
  float bl = (q.x + hash12(vec2(ri, 3.7 + id)) * 2.0) / (0.8 + 0.6 * hash12(vec2(ri, 9.1 + id)));
  float bi = floor(bl), bf = fract(bl);
  float tone = hash12(vec2(bi, ri + id * 7.0));
  a *= mix(1.0, 0.86 + 0.26 * tone, 0.55 * detail);
  float jh = 1.0 - smoothstep(0.0, 0.09, min(rf, 1.0 - rf));
  float jv = 1.0 - smoothstep(0.0, 0.06, min(bf, 1.0 - bf));
  float broken = smoothstep(0.3, 0.72, vnoise(q * vec2(0.9, 1.8) + id));
  a *= 1.0 - (0.2 * jh + 0.12 * jv * step(0.35, tone)) * broken * detail;
  a *= 0.88 + 0.22 * vnoise(vec2(q.x * 2.7, q.y * 0.12 + id));
  a *= 1.0 - 0.25 * (1.0 - smoothstep(0.0, 1.6, q.y)) * (0.6 + 0.4 * vnoise(vec2(q.x * 1.1, 3.0)));
  return a;
}

// [places2-lab] pkStone with its marks scaled: k = 1 is pkStone; k ~ 2-2.5 keeps the courses, the joints and the
// stones' own tones readable on a wall in shade (a cottage's shadow side at dusk). The colours as in pkStone.
vec3 pkStoneK(vec2 q, float id, float detail, vec3 dk, vec3 lt, float k){   // [places2-lab]
  vec3 a = pkStone(q, id, detail, dk, lt);                                   // [places2-lab]
  vec3 m = mix(dk, lt, smoothstep(0.15, 0.85, fbm3(q * vec2(0.16, 0.22) + id * 3.1)));   // [places2-lab] the stone before its marks
  return max(m + (a - m) * k, vec3(0.0));                                    // [places2-lab]
}                                                                            // [places2-lab]

// a light shaft as a shape: a beam from o along dir (unit) of radius r, seen along the ray ro + rd * t,
// t in [0, tEnd]. Returns 0..1: hard-ish edges, brushed streaks along the beam, fading from its source
// over 'len' metres. Multiply by the light colour and add it.
float pkShaft(vec3 ro, vec3 rd, float tEnd, vec3 o, vec3 dir, float r, float len, float seed){
  vec3 w0 = ro - o;
  float a = dot(rd, rd), b = dot(rd, dir), d = dot(rd, w0), e = dot(dir, w0);
  float den = a - b * b;
  float t = den > 1e-6 ? (b * e - d) / den : 0.0;
  t = clamp(t, 0.0, tEnd);
  vec3 P = ro + rd * t;
  float s = dot(P - o, dir);
  if (s < 0.0 || s > len) return 0.0;
  vec3 Q = o + dir * s;
  vec3 off = P - Q;
  float dist = length(off);
  // the beam's cross-section: a side axis for streaks
  vec3 sideA = normalize(cross(dir, abs(dir.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
  float u = dot(off, sideA) / max(r, 1e-3);
  float wob = (vnoise(vec2(s * 0.35, seed)) - 0.5) * 0.35;
  float edge = 1.0 - smoothstep(0.7, 1.0, dist / r + wob);
  float streak = 0.55 + 0.45 * smoothstep(0.3, 0.7, vnoise(vec2(u * 2.2 + seed, s * 0.08)));
  float fade = smoothstep(0.0, 0.08 * len, s) * (1.0 - smoothstep(0.35 * len, len, s));
  return edge * streak * fade;
}

// a layer of smoke or mist at height y, painted as long drifting strokes (0..1 density where the ray ro + rd * t
// crosses it before tEnd). scale = stroke length (m). Light it yourself: col += smokeColour * light * density
float pkHazeLayer(vec3 ro, vec3 rd, float tEnd, float y, float scale, float seed){
  if (abs(rd.y) < 1e-4) return 0.0;
  float t = (y - ro.y) / rd.y;
  if (t <= 0.0 || t >= tEnd) return 0.0;
  vec2 q = (ro + rd * t).xz;
  float a = pkStroke(q, vec2(scale, scale * 0.18), seed);
  float b = pkStroke(q + 13.0, vec2(scale * 0.5, scale * 0.12), seed + 2.0);
  return smoothstep(0.5, 0.8, a * 0.7 + b * 0.45) * (1.0 - exp(-t * 0.25));
}
// the foreground falls into cool shade: k (0..1) of darkening and cooling for a surface at distance D
vec3 pkFg(vec3 col, float D, float near, float far, vec3 cool, float k){
  float f = 1.0 - smoothstep(near, far, D);
  return mix(col, col * mix(vec3(1.0), cool, 0.6), f * k) * (1.0 - 0.35 * f * k);
}
/* ---------------- end of the painter kit ---------------- */
`;

  /* ---------------- canvas helpers (near / mid / drawOver painting) ---------------- */

  /* a deterministic little rng from a seed (mulberry32) */
  function rng(seed) {
    let a = (seed * 2654435761) >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  /* a painted mass: a lobed blob outline around (cx, cy), radii (rx, ry), n lobes; returns a Path2D */
  function massPath(cx, cy, rx, ry, n, seed, lobe) {
    const R = rng(seed), p = new Path2D(), pts = [];
    const L = lobe === undefined ? 0.22 : lobe;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + (R() - 0.5) * 0.4;
      const k = 1 - L + L * 2 * R();
      pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
    }
    // round lobes: quadratic curves through the midpoints
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const m0 = mid(pts[n - 1], pts[0]);
    p.moveTo(m0[0], m0[1]);
    for (let i = 0; i < n; i++) { const c = pts[i], m = mid(c, pts[(i + 1) % n]); p.quadraticCurveTo(c[0], c[1], m[0], m[1]); }
    p.closePath();
    return p;
  }

  /* a foliage mass with a rim: dark core, mid body, a lit edge toward the light (lx, ly: screen
     direction to the light, ly up-positive), soft edges from two offset passes (no canvas blur).
     o = { cx, cy, rx, ry, seed, dark, mid, lit, rim, rimA, lobes, clumps } (css colours) */
  function foliage(ctx, o) {
    const R = rng(o.seed || 1);
    const n = o.clumps || 5, lobes = o.lobes || 9;
    const lx = o.lx === undefined ? 0 : o.lx, ly = o.ly === undefined ? 1 : o.ly;
    const clumps = [];
    for (let i = 0; i < n; i++) {
      const a = R() * Math.PI * 2, d = Math.sqrt(R()) * 0.55;
      clumps.push({ x: o.cx + Math.cos(a) * d * o.rx, y: o.cy + Math.sin(a) * d * o.ry * 0.8, r: (0.45 + 0.35 * R()), s: Math.floor(R() * 1e6) });
    }
    // the soft halo (an edge that is not a cut line)
    ctx.save();
    ctx.globalAlpha = (o.alpha || 1) * 0.35;
    ctx.fillStyle = o.dark;
    for (const c of clumps) ctx.fill(massPath(c.x, c.y, c.r * o.rx * 1.08, c.r * o.ry * 1.08, lobes, c.s + 7, 0.28));
    ctx.globalAlpha = o.alpha || 1;
    // the body
    ctx.fillStyle = o.dark;
    for (const c of clumps) ctx.fill(massPath(c.x, c.y, c.r * o.rx, c.r * o.ry, lobes, c.s, 0.24));
    // the mid value, offset toward the light
    ctx.fillStyle = o.mid;
    for (const c of clumps) ctx.fill(massPath(c.x + lx * c.r * o.rx * 0.16, c.y - ly * c.r * o.ry * 0.16, c.r * o.rx * 0.78, c.r * o.ry * 0.72, lobes, c.s + 3, 0.26));
    // the lit side: a smaller mass pushed further toward the light
    if (o.lit) {
      ctx.fillStyle = o.lit;
      for (const c of clumps) ctx.fill(massPath(c.x + lx * c.r * o.rx * 0.34, c.y - ly * c.r * o.ry * 0.34, c.r * o.rx * 0.48, c.r * o.ry * 0.42, lobes - 2, c.s + 5, 0.3));
    }
    // leaf flecks breaking the silhouette: small blades standing off the edge (o.flecks per clump)
    if (o.flecks) {
      for (const c of clumps) {
        const RF = rng(c.s + 11);
        for (let i = 0; i < o.flecks; i++) {
          const a = RF() * Math.PI * 2, rr = 0.92 + 0.22 * RF();
          const fx = c.x + Math.cos(a) * c.r * o.rx * rr, fy = c.y + Math.sin(a) * c.r * o.ry * rr;
          const sz = c.r * Math.min(o.rx, o.ry) * (0.1 + 0.08 * RF());
          const lit = (Math.cos(a) * lx - Math.sin(a) * ly) > 0.6 && o.rim;
          ctx.fillStyle = lit ? o.rim : o.dark;
          ctx.globalAlpha = (o.alpha || 1) * (lit ? (o.rimA === undefined ? 0.8 : o.rimA) * 0.8 : 1);
          ctx.beginPath(); ctx.ellipse(fx, fy, sz, sz * 0.38, a + 1.2 + (RF() - 0.5) * 0.8, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.globalAlpha = o.alpha || 1;
    }
    // the rim: a thin bright crescent on the light side of each clump
    if (o.rim) {
      ctx.globalAlpha = (o.alpha || 1) * (o.rimA === undefined ? 0.8 : o.rimA);
      ctx.fillStyle = o.rim;
      for (const c of clumps) {
        // only the clumps on the mass's light side: the rim belongs to the silhouette, not to every lump
        const side = ((c.x - o.cx) / o.rx) * lx - ((c.y - o.cy) / o.ry) * ly;
        if (side < 0.05) continue;
        const outer = massPath(c.x, c.y, c.r * o.rx, c.r * o.ry, lobes, c.s, 0.24);
        // the clump minus itself shifted away from the light: a crescent on the light side (no erasing, so
        // nothing under it is touched)
        const cres = new Path2D();
        cres.addPath(outer);
        cres.addPath(massPath(c.x - lx * c.r * o.rx * 0.07, c.y + ly * c.r * o.ry * 0.07, c.r * o.rx, c.r * o.ry, lobes, c.s, 0.24));
        ctx.save(); ctx.clip(outer);
        ctx.fill(cres, 'evenodd');
        ctx.restore();
      }
    }
    ctx.restore();
  }

  /* a light shaft on canvas as a shape: a tapered quad from (x0, y0) of width w0 to (x1, y1) of
     width w1, filled with a linear fade, broken into a few streaks. For the emit or near layer. */
  function shaftC(ctx, o) {
    const R = rng(o.seed || 3);
    const dx = o.x1 - o.x0, dy = o.y1 - o.y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    const streaks = o.streaks || 4;
    ctx.save();
    for (let i = 0; i < streaks; i++) {
      const u0 = (i + 0.15 * R()) / streaks - 0.5, u1 = (i + 1 - 0.15 * R()) / streaks - 0.5;
      const a = (o.alpha || 0.2) * (0.45 + 0.55 * R());
      const g = ctx.createLinearGradient(o.x0, o.y0, o.x1, o.y1);
      g.addColorStop(0, `rgba(${o.rgb},0)`); g.addColorStop(0.12, `rgba(${o.rgb},${a})`); g.addColorStop(1, `rgba(${o.rgb},0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(o.x0 + nx * u0 * o.w0, o.y0 + ny * u0 * o.w0);
      ctx.lineTo(o.x0 + nx * u1 * o.w0, o.y0 + ny * u1 * o.w0);
      ctx.lineTo(o.x1 + nx * u1 * o.w1, o.y1 + ny * u1 * o.w1);
      ctx.lineTo(o.x1 + nx * u0 * o.w1, o.y1 + ny * u0 * o.w1);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  /* an occluder: erase what is already painted in the near layer inside 'path' (a Path2D or a polygon
     of screen points), so the world shader shows through. Added to the near list at a camera depth
     (add.at(depth, ...)), it hides every near item deeper than that depth inside the path: a figure
     stepping through a doorway drawn in the shader. holes = polygons left open (the doorway). */
  function occlude(ctx, poly, holes) {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const p = new Path2D();
    const addPoly = (q) => { q.forEach((v, i) => (i ? p.lineTo(v[0], v[1]) : p.moveTo(v[0], v[1]))); p.closePath(); };
    addPoly(poly);
    for (const h of holes || []) addPoly(h);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = '#000';
    ctx.fill(p, 'evenodd');
    ctx.restore();
  }

  /* a broken outline: each edge of a polygon (screen points) split at a jittered point pushed in or out by
     amp x its length, 'levels' times (amp shrinks each time). A convex hull stops looking low-poly. */
  function rough(poly, seed, amp, levels) {
    const R = rng(seed || 1);
    let pts = poly.slice(), a0 = amp === undefined ? 0.18 : amp;
    for (let l = 0; l < (levels || 2); l++) {
      const out = [];
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
        out.push(a);
        if (L < 3) continue;
        const t = 0.3 + 0.4 * R(), off = (R() - 0.5) * a0 * L;
        out.push([a[0] + dx * t - (dy / L) * off, a[1] + dy * t + (dx / L) * off]);
      }
      pts = out; a0 *= 0.6;
    }
    return pts;
  }

  /* painted rock: inside the current clip, the face laid in as slanted slabs (a flat brush's planes) in three
     values, the light side lighter, with broken edges and a few dark fissures between slabs.
     o = { x0, y0, x1, y1 (screen box), lx (screen x direction to the light), cols: [dark, mid, lit] (css),
           n (slabs, 7), lean (slant, as a fraction of the height), seed, alpha, fissure (css or null), fw (px) } */
  function rockFace(ctx, o) {
    const R = rng(o.seed || 5), W = o.x1 - o.x0, H = o.y1 - o.y0, n = o.n || 7, sg = Math.sign(o.lx || 1);
    const lean = (o.lean === undefined ? 0.15 : o.lean) * H;
    ctx.save();
    const edges = [];
    for (let i = 0; i < n; i++) {
      const u = (i + 0.2 + R() * 0.6) / n, x = o.x0 + u * W - W / n * 0.6, w = (W / n) * (0.9 + 0.9 * R());
      const top = o.y0 + R() * H * 0.3, bot = o.y1 + H * 0.05 - R() * H * 0.25;
      const side = (u - 0.5) * sg;
      const r = R();
      const v = side > 0.12 ? (r < 0.65 ? 2 : 1) : side < -0.12 ? (r < 0.7 ? 0 : 1) : (r < 0.45 ? 1 : 0);
      ctx.fillStyle = o.cols[v];
      ctx.globalAlpha = (o.alpha || 1) * (0.5 + 0.4 * R());
      const poly = rough([[x, top], [x + w, top + H * 0.06 * (R() - 0.5)], [x + w + lean, bot], [x + lean, bot]], Math.floor(R() * 1e6) + 1, 0.14, 2);
      ctx.beginPath(); poly.forEach((p, j) => (j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
      edges.push([x + (v === 2 ? 0 : w), top, x + (v === 2 ? 0 : w) + lean, bot]);
    }
    // a few horizontal breaks: the slabs are stacked, not single
    for (let i = 0; i < Math.round(n * 0.6); i++) {
      const y = o.y0 + H * (0.25 + 0.6 * R()), x = o.x0 + W * R(), w = W * (0.15 + 0.25 * R());
      ctx.fillStyle = o.cols[R() < 0.5 ? 0 : 1]; ctx.globalAlpha = (o.alpha || 1) * 0.5;
      const poly = rough([[x, y], [x + w, y + H * 0.02], [x + w * 0.9, y + H * 0.06], [x + w * 0.1, y + H * 0.05]], Math.floor(R() * 1e6) + 1, 0.2, 1);
      ctx.beginPath(); poly.forEach((p, j) => (j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
    }
    if (o.fissure) {
      ctx.strokeStyle = o.fissure; ctx.lineCap = 'round'; ctx.lineWidth = o.fw || 1;
      for (const e of edges) {
        if (R() < 0.45) continue;
        ctx.globalAlpha = (o.alpha || 1) * (0.35 + 0.35 * R());
        const yA = e[1] + (e[3] - e[1]) * 0.1 * R(), yB = e[3] - (e[3] - e[1]) * 0.3 * R();
        const xA = e[0] + (e[2] - e[0]) * ((yA - e[1]) / (e[3] - e[1] || 1)), xB = e[0] + (e[2] - e[0]) * ((yB - e[1]) / (e[3] - e[1] || 1));
        ctx.beginPath(); ctx.moveTo(xA, yA); ctx.quadraticCurveTo((xA + xB) / 2 + (R() - 0.5) * W * 0.04, (yA + yB) / 2, xB, yB); ctx.stroke();
      }
    }
    ctx.restore();
  }

  LIB.registerSet('_paint', {
    label: 'Painter kit',
    about: 'Shared helpers for painted sets: GLSL pk* functions and canvas masses, foliage, shafts, occluders, rough outlines, rock faces.',
    kit: true,
    glsl: GLSL,
    rng, massPath, foliage, shaftC, occlude, rough, rockFace,
  });
})();
