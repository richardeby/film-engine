/* ============================================================================
   LIBRARY: swappable SETS (places), COSTUMES (outfits) and PROPS for the
   painted engine (v3).
   ----------------------------------------------------------------------------
   Every module is its own file and registers itself by name:
       sets/<name>/set.js        LIB.registerSet(name, def)
       costumes/<name>.js        LIB.registerCostume(name, def)
       props/<name>.js           LIB.registerProp(name, def)
   A scene names what it uses (set: {name}, cast[].costume, props [{prop}],
   items [{prop}] or uses: {sets, costumes, props}); before the renderer starts,
   index.html calls LIB.load(scene.needs), which loads each missing module from
   its folder by that convention. Nothing in the core lists the modules, so
   adding one never means editing the engine. See SETS.md for the formats.
   ========================================================================== */
(function (SE) {
  'use strict';
  const LIB = { sets: {}, costumes: {}, props: {}, animals: {} };   // [animals-lab] animals
  const KINDS = ['sets', 'costumes', 'props', 'animals'];
  const one = { sets: 'set', costumes: 'costume', props: 'prop', animals: 'animal' };
  const reg = (kind) => (name, def) => { LIB[kind][name] = Object.assign({ name }, def); return LIB[kind][name]; };
  LIB.registerSet = reg('sets');
  LIB.registerCostume = reg('costumes');
  LIB.registerProp = reg('props');
  LIB.registerAnimal = reg('animals');   // [animals-lab] animals/<name>.js; def.make(castSpec, W) -> an actor
  LIB.paths = { sets: (n) => `sets/${n}/set.js`, costumes: (n) => `costumes/${n}.js`, props: (n) => `props/${n}.js`, animals: (n) => `animals/${n}.js` };

  const pending = {};
  LIB.script = (src) => pending[src] || (pending[src] = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = src; s.onload = () => res(); s.onerror = () => rej(new Error('could not load ' + src));
    document.head.appendChild(s);
  }));
  const get = (kind) => (name) => {
    const d = LIB[kind][name];
    if (!d) throw new Error(`${one[kind]} '${name}' is not loaded (expected ${LIB.paths[kind](name)}; name it in the scene so the loader fetches it)`);
    return d;
  };
  LIB.set = get('sets'); LIB.costume = get('costumes'); LIB.prop = get('props'); LIB.animal = get('animals');
  /* [animals-lab] a cast entry with animal: '<name>' becomes that module's actor */
  LIB.makeAnimal = (a, W) => LIB.animal(a.animal).make(a, W);

  /* load every module in needs = {sets:[], costumes:[], props:[]} (and their deps) */
  LIB.load = async function (needs) {
    for (const kind of KINDS) {
      for (const n of (needs && needs[kind]) || []) {
        if (!n) continue;
        if (!LIB[kind][n]) await LIB.script(LIB.paths[kind](n));
        const def = LIB[kind][n];
        if (!def) throw new Error(`${LIB.paths[kind](n)} loaded but did not register ${one[kind]} '${n}'`);
        if (kind === 'sets' && def.files && !def._files) { for (const f of def.files) await LIB.script(`sets/${n}/${f}`); def._files = true; }
        if (def.deps && !def._deps) { def._deps = true; await LIB.load(def.deps); }
      }
    }
  };

  /* what a FILM spec uses: the set, costumes on the cast, props placed or held */
  LIB.needsOf = function (spec, setName) {
    const N = { sets: [setName], costumes: [], props: [], animals: [] };
    const addU = (k, v) => { if (v && typeof v === 'string' && !N[k].includes(v)) N[k].push(v); };
    for (const a of spec.cast || []) {
      addU('costumes', typeof a.costume === 'string' ? a.costume : null);
      for (const it of a.items || []) if (it && it.prop) addU('props', it.prop);
      addU('animals', typeof a.animal === 'string' ? a.animal : null);   // [animals-lab]
      if (a.rider) {   // [animals-lab] a rider carried by an animal is a person with its own costume and items
        addU('costumes', typeof a.rider.costume === 'string' ? a.rider.costume : null);
        for (const it of a.rider.items || []) if (it && it.prop) addU('props', it.prop);
      }
    }
    // [port-back 2] a crowd's costume may be one name or a list to mix (names or {costume, w, looks, look})
    if (spec.crowd && spec.crowd.costume) for (const e of [].concat(spec.crowd.costume)) addU('costumes', typeof e === 'string' ? e : e && e.costume);
    for (const p of spec.props || []) if (p && p.prop) addU('props', p.prop);
    const u = spec.uses || {};
    for (const k of KINDS) for (const v of u[k] || []) addU(k, v);
    return N;
  };

  /* ---------------- props: one painter kit for placed and held props ---------------- */
  /* Local prop frame: metres, x right, y up, z forward (away from the camera when yaw = 0).
     yaw turns the prop about the vertical axis (positive turns +z toward +x, like the camera). */
  const V3 = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
    madd: (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k],
  };
  LIB.poseAt = (x, y, z, yaw) => ({ o: [x, y, z], X: [Math.cos(yaw), 0, -Math.sin(yaw)], Y: [0, 1, 0], Z: [Math.sin(yaw), 0, Math.cos(yaw)], yaw });
  const toW = (pose, q) => [pose.o[0] + pose.X[0] * q[0] + pose.Y[0] * q[1] + pose.Z[0] * q[2],
    pose.o[1] + pose.X[1] * q[0] + pose.Y[1] * q[1] + pose.Z[1] * q[2],
    pose.o[2] + pose.X[2] * q[0] + pose.Y[2] * q[1] + pose.Z[2] * q[2]];
  /* the kit a prop's draw(P, o) receives */
  LIB.propKit = function (ctx, cam, st, pose, mirror, extra) {
    const P = Object.assign({ ctx, cam, st, pose, mirror: !!mirror, t: st.sceneT }, extra || {});
    P.w = (x, y, z) => toW(pose, [x, y, z]);
    P.p = (x, y, z) => { const w = toW(pose, [x, y, z]); return cam.pk(w[0], w[1], w[2], mirror); };
    const c0 = cam.pk(pose.o[0], pose.o[1], pose.o[2], mirror);
    P.k = c0[3]; P.depth = c0[2];
    P.shade = (c, k) => SE.css(st.shade(c, k));
    P.css = SE.css;
    P.mix = SE.mix;
    P.rimC = SE.css(st.pal.rim);
    const Lt = st.lightAt(pose.o[0], pose.o[1] + 0.5, pose.o[2]);
    P.light = Lt;
    P.rw = SE.clamp(0.02 * P.k, 0.8, 3.2);
    P.rimA = st.rimA * Lt.prox;
    /* path through local points (projected) */
    P.path = (pts) => (c) => { c.beginPath(); pts.forEach((q, i) => { const s = P.p(q[0], q[1], q[2]); if (i) c.lineTo(s[0], s[1]); else c.moveTo(s[0], s[1]); }); c.closePath(); };
    /* rim-lit gouache fill of a path (screen-space path function), body colour (hex or rgb) */
    P.fill = (path, col, k, rimK) => SE.Paint.rim(ctx, path, P.shade(col, k === undefined ? 1 : k), P.rimC, Lt.lx * P.rw, (mirror ? Lt.ly : -Lt.ly) * P.rw, P.rimA * (rimK === undefined ? 1 : rimK));   // lightAt's ly is up-positive; screen y runs down
    /* how much a local face normal faces the key light (0..1) and the sky (0..1) */
    P.lit = (n) => { const w = [pose.X[0] * n[0] + pose.Y[0] * n[1] + pose.Z[0] * n[2], pose.X[1] * n[0] + pose.Y[1] * n[1] + pose.Z[1] * n[2], pose.X[2] * n[0] + pose.Y[2] * n[1] + pose.Z[2] * n[2]]; const s = st.sunDir; return Math.max(0, w[0] * s[0] + w[1] * s[1] + w[2] * s[2]); };
    P.skyLit = (n) => Math.max(0, pose.Y[1] * n[1]);
    /* a straight stroke between local points, width in metres */
    P.line = (a, b, wm, col, alpha) => { const A = P.p(a[0], a[1], a[2]), B = P.p(b[0], b[1], b[2]); ctx.strokeStyle = typeof col === 'string' && col[0] !== '#' ? col : P.shade(col); ctx.globalAlpha = alpha === undefined ? 1 : alpha; ctx.lineWidth = Math.max(0.7, wm * (A[3] + B[3]) / 2); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.globalAlpha = 1; };
    return P;
  };
  /* the kit a prop's shadow(G, o) receives: G.pt projects a local point onto the ground away from the sun */
  LIB.shadowKit = function (ctx, cam, pose, sd, tanE, ground) {
    const G = { ctx, cam, pose };
    G.pt = (x, y, z) => { const w = toW(pose, [x, y, z]); return SE.FIG.shadowPt(cam, w[0], w[1], w[2], ground, sd, tanE); };
    G.hull = (pts) => { const q = (window.FILM ? FILM.hull : (x) => x)(pts.map((p) => G.pt(p[0], p[1], p[2]))); ctx.fillStyle = '#000'; ctx.beginPath(); q.forEach((s, i) => (i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]))); ctx.closePath(); ctx.fill(); };
    G.line = (a, b, wm) => { const A = G.pt(a[0], a[1], a[2]), B = G.pt(b[0], b[1], b[2]); const k = cam.pxPerMXZ(toW(pose, a)[0], toW(pose, a)[2]); ctx.strokeStyle = '#000'; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1, wm * k); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); };
    return G;
  };

  /* a placed prop: {prop:'name', x, z, y?, yaw?, layer?, depthBias?, ...options} -> the object the film draws */
  LIB.makeProp = function (desc) {
    const def = LIB.prop(desc.prop);
    if (def.make) return def.make(Object.assign({}, def.defaults || {}, desc));   // a prop that builds its own object
    const o = Object.assign({}, def.defaults || {}, desc);
    const obj = {
      kind: desc.prop, def, o, x: o.x, z: o.z, layer: o.layer || 'near', depthBias: o.depthBias || 0, reflect: o.reflect,
      pose(W) { const gy = W && W.ground ? W.ground(o.x, o.z) : 0; return LIB.poseAt(o.x, gy + (o.y || 0), o.z, o.yaw || 0); },
      depth(cam) { const c = (def.center || [0, 0, 0]); const p = this.pose(this.W); const w = toW(p, c); return cam.toCam(w[0], w[1], w[2])[2]; },
      draw(ctx, cam, st, mirror, fi, W) { this.W = W; ctx.setTransform(1, 0, 0, 1, 0, 0); def.draw(LIB.propKit(ctx, cam, st, this.pose(W), mirror, { fi, W }), o); },
      shadow: def.shadow ? function (ctx, cam, sd, tanE, fi, W) { this.W = W; def.shadow(LIB.shadowKit(ctx, cam, this.pose(W), sd, tanE, (W && W.ground) || (() => 0)), o); } : null,
      top: def.top ? (x, z) => def.top(o, x, z) : undefined,
    };
    return obj;
  };

  /* a held prop: an actor item {prop:'name', hand: 0|1, ...options}; drawn as one of the figure's parts
     (so it sorts with the limbs) at the hand. def.grip = the local point that sits in the hand. */
  LIB.heldProp = function (desc) {
    const def = LIB.prop(desc.prop);
    const o = Object.assign({}, def.defaults || {}, desc);
    if (o.follow && LIB.follow) return LIB.follow(def, o);   // [moves2-lab] opt-in: the prop follows the hand's rotation (moves/_grip.js)
    /* a prop with its own held behaviour (the rifle and pistol: state per frame, driven by the moves'
       weapon layer) supplies held(o) -> an actor item {update, store, part, effects ...} */
    if (typeof def.held === 'function') { const it = def.held(o); it.kind = it.kind || 'held-' + desc.prop; it.def = def; it.o = it.o || o; return it; }
    const hand = o.hand === undefined ? 1 : o.hand;
    return {
      kind: 'held-' + desc.prop, def, o,
      poseFor(S, A) {
        const arm = S.arms[hand];
        const g = V3.madd(arm.wr, arm.hd, A.B.hand * 0.55);
        const th = S.root.th, yaw = Math.PI / 2 - th + (o.yaw || 0);
        const pose = LIB.poseAt(0, 0, 0, yaw);
        const gp = def.grip || [0, 0, 0];
        const off = toW(pose, gp);
        pose.o = [g[0] - off[0], g[1] - off[1], g[2] - off[2]];
        return pose;
      },
      part(S, cam, st, fi, A, mirror) {
        if (o.from !== undefined && S.t < o.from) return null;
        if (o.until !== undefined && S.t >= o.until) return null;
        const pose = this.poseFor(S, A);
        const c = toW(pose, def.center || [0, 0, 0]);
        const d = cam.pk(c[0], c[1], c[2], mirror)[2] + (o.depthBias || 0);
        return { d, kind: 'prop', draw(ctx) { ctx.save(); def.draw(LIB.propKit(ctx, cam, st, pose, mirror, { fi, held: true, actor: A }), o); ctx.restore(); } };
      },
    };
  };

  SE.LIB = LIB;
  window.LIB = LIB;
})(window.SE);
