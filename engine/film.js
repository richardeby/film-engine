/* ============================================================================
   FILM: scenes made of shots, for the painted engine (v3).
   ----------------------------------------------------------------------------
   A film spec is plain data:
     {
       duration,
       set: { name: 'shore-dawn', ...params },  // the place: a module in sets/<name>/ (see SETS.md)
       cast: [ actor specs ],                   // rigged figures; costume: '<name>' from costumes/
       crowd: { ... },                          // optional, see crowd.js
       props: [ {prop:'<name>', x, z, ...} ],   // props from props/ (or ready-made prop objects)
       shots: [ { start, end, at, cam } ]       // the cut list
     }
   Two clocks: FILM time (what the viewer sees, frame by frame) and SCENE time
   (what is happening in the world). Each shot maps film time to scene time:
   sceneT = at + (filmT - start). A cut with at < previous end replays a moment
   from a new angle (overlapping action); at = previous end is a straight
   continuity cut. The world is simulated once, in scene time, at 96 Hz and
   stored per frame, so any shot can look at any moment and see the same thing.
   A shot camera is {x, y, z, yaw, F, py} (py = horizon row: a lens shift, the
   camera never tilts), or {from, to, ease} for a move, or a function
   (sceneT, W, u) -> camera for a move driven by the action (follow, push in).

   v3: everything about the PLACE (world shader, terrain, dressing, light,
   palette and grade, atmosphere, shadows) comes from the set module; this file
   only runs the timeline, the cameras and the paint-layer order.
   ========================================================================== */
(function (SE) {
  'use strict';
  const { clamp, lerp } = SE;
  const FIG = SE.FIG;
  const LIB = SE.LIB;
  const TAU = Math.PI * 2;
  const FILM = {};

  /* convex hull (monotone chain) of 2D points */
  FILM.hull = function (P) {
    const p = P.map((q) => [q[0], q[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], up = [];
    for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  };

  /* legacy and convenience: descriptors that the loader resolves to prop modules */
  FILM.prop = (name, o) => Object.assign({ prop: name }, o || {});
  FILM.rock = (o) => FILM.prop('rock', o);
  FILM.hold = (name, o) => Object.assign({ prop: name, hand: 1 }, o || {});
  /* legacy engine-v2 helpers (the vehicle and effect staging scenes use them): the shore-dawn set's
     waterline and headland edge, the same formulas as sets/shore-dawn/set.js */
  FILM.shoreZ = (s) => (x) => s.z0 + 0.55 * Math.sin(0.23 * x + 0.9) + 0.30 * Math.sin(0.61 * x + 2.3);
  FILM.headX = (s) => (z) => s.headX + 0.20 * (z - 12.0) + 0.7 * Math.sin(z * 0.08 + 1.0);

  /* ======================================================================
     FILM.make: spec -> a scene object for SE.Renderer
     (index.html loads scene.needs, then calls scene.resolve(), then builds the renderer)
     ==================================================================== */
  FILM.make = function (spec) {
    const FPS = 24, DT = 1 / 96, SUB = 4;
    const setSpec = typeof spec.set === 'string' ? { name: spec.set } : Object.assign({}, spec.set || {});
    const setName = setSpec.name || 'shore-dawn';
    const scene = { fps: FPS, duration: spec.duration, focal: 1100, horizonY: 300, glsl: null };
    scene.needs = LIB.needsOf(spec, setName);
    const W = { actors: [], byName: {}, props: [], dress: {}, set: null, frames: Math.round(spec.duration * FPS) + 1 };
    W.get = (n) => W.byName[n];
    W.sceneFrames = 0;
    let SET = null;
    scene.resolve = function () {
      const def = LIB.set(setName);
      const set = Object.assign({}, def.params || {}, setSpec);
      SET = def.create(set, spec);
      /* [city-lab] a set may bring its own effects (the neon street's signs and lamps: their light,
         their glow in the emit layer, their mirror images). Optional; sets without it are unchanged. */
      if (SET.effects && window.FX) for (const e of SET.effects) if (e) FXL.push(e);
      scene.glsl = SET.glsl;
      scene.setInst = SET; scene.setDef = def;
      W.set = set; W.setInst = SET;
      W.ground = spec.ground || SET.ground || (() => 0);
      W.wind = SET.wind || (() => [0, 0, 0]);
      W.gravity = SET.gravity || 9.81;
      W.gait = SET.gait || null;   // default move options for everyone in this set (e.g. a low-gravity lope)
    };
    /* effects (engine/fx.js): instances made with FX.make in spec.effects; held items (rifles,
       pistols) may add their own after the simulation (muzzle flashes and tracers of their shots) */
    const FXL = (spec.effects || []).filter(Boolean).slice();
    const HAS_FX = () => !!(window.FX && FXL.length);
    scene.effects = FXL;
    let cam = null;
    const shots = spec.shots;
    const shotAt = (t) => { for (const s of shots) if (t < s.end - 1e-9) return s; return shots[shots.length - 1]; };

    scene.init = function (renderer) {
      if (!SET) scene.resolve();
      cam = renderer.cam;
      const r = SE.rng(spec.seed || 4242);
      W.props = (spec.props || []).map((p) => (p && p.prop && !p.draw ? LIB.makeProp(p) : p));
      // the cast
      const specs = (spec.cast || []).slice();
      if (spec.crowd && window.CROWD) for (const a of window.CROWD.build(spec.crowd, W)) specs.push(a);
      for (const a of specs) {
        a.ground = a.ground || W.ground;
        if (a.items) a.items = a.items.map((it) => (it && it.prop && !it.part ? LIB.heldProp(it) : it));
        // [animals-lab] an animal cast entry is built by its module (it may carry riders, named in W.byName)
        const A = a.animal ? LIB.makeAnimal(a, W) : new FIG.Actor(a); W.actors.push(A); W.byName[A.name] = A;
        for (const x of A.passengers || []) W.byName[x.name] = x;
      }
      // the scene timeline is simulated once, in order
      W.reportFrom = Math.min(...shots.map((s) => (s.at !== undefined ? s.at : s.start)));
      const sceneDur = spec.sceneDuration || Math.max(spec.duration, ...shots.map((s) => (s.at !== undefined ? s.at : s.start) + (s.end - s.start)));
      const N = Math.ceil(sceneDur / DT) + SUB;
      for (let i = 0; i <= N; i++) {
        const t = i * DT;
        if (spec.preStep) spec.preStep(t, W);
        for (const A of W.actors) {
          const S = A.update(t, W);
          if (i % SUB === 0) A.frames[i / SUB] = S;
        }
        for (const p of W.props) if (typeof p.step === 'function') { p.step(t, W, DT); if (i % SUB === 0 && p.store) p.store(i / SUB); }
      }
      W.sceneFrames = Math.floor(N / SUB);
      // held items that turn what happened into effects (a weapon's shots -> muzzle flashes, tracers)
      if (window.FX) for (const A of W.actors) for (const it of A.items) if (it && typeof it.effects === 'function') for (const e of it.effects(W, A, FXL) || []) if (e) FXL.push(e);
      // the set dresses itself (seeded; the same rng then goes to the scene's init)
      if (SET.build) SET.build(W, r);
      if (spec.init) spec.init(W, r);
      scene.W = W;
    };

    function camAt(filmT) {
      const s = shotAt(filmT);
      const at = s.at !== undefined ? s.at : s.start;
      const sceneT = at + (filmT - s.start);
      const u = clamp((filmT - s.start) / Math.max(s.end - s.start, 1e-6), 0, 1);
      let c;
      if (typeof s.cam === 'function') c = s.cam(sceneT, W, u, filmT - s.start);
      else if (s.cam.from) { const e = (FIG.EASE[s.cam.ease || 'io'])(u); c = {}; for (const k in s.cam.from) c[k] = lerp(s.cam.from[k], s.cam.to[k], e); }
      else c = s.cam;
      return { c: Object.assign({ x: 0, y: 1.7, z: 0, yaw: 0, F: 1100, py: 300 }, c), sceneT, shot: s };
    }
    FILM.camAt = camAt;

    /* the camera for this frame, then the set's light state (palette, sun, uniforms for the shaders) */
    scene.frame = function (t, camera) {
      const { c, sceneT, shot } = camAt(t);
      camera.set(c.x, c.y, c.z, c.yaw); camera.F = c.F; camera.py = c.py;
      if (c.shake) { const k = c.shake; camera.x += k * (SE.noise1(sceneT * 9.1) - 0.5) * 0.04; camera.y += k * (SE.noise1(sceneT * 8.3 + 5) - 0.5) * 0.04; }
      /* info.grade(pal): sets pass their palette through it before using it; it applies the scene's
         set.palFn (a regrade such as dusk or night) and the effects' grades (night, overcast, snow, dust) */
      const grade = (pal) => {
        if (W.set && typeof W.set.palFn === 'function') pal = W.set.palFn(pal) || pal;
        if (HAS_FX()) pal = FX.gradePal(FXL, pal, sceneT, { W, cam: camera, set: W.set });
        return pal;
      };
      const st = SET.light(camera, { t, sceneT, shot, W, spec, grade });
      // props that add local wind (rotor downwash bends the grass and reeds)
      const windProps = W.props.filter((p) => typeof p.windAt === 'function');
      if (windProps.length && st.windAt) { const base = st.windAt; st.windAt = (x, z, tt) => { let w = base(x, z, tt); for (const p of windProps) w = p.windAt(w, x, z, tt, W); return w; }; }
      // effect uniforms: off unless an effect turns them on (see engine/fx.js)
      const U = st.uniforms || (st.uniforms = {});
      if (U.uEmitK === undefined) U.uEmitK = 2.6;
      if (!U.uFxL) U.uFxL = new Array(32).fill(0);
      if (!U.uFxC) U.uFxC = new Array(24).fill(0);
      if (!U.uWx) U.uWx = [0, 0, 0, 0];
      if (!U.uFlashCol) U.uFlashCol = [0, 0, 0];
      if (!U.uFogCol) { const fc = st.pal && (st.pal.mist || st.pal.horizon || st.pal.veil); U.uFogCol = fc ? SE.toLin(fc) : [0.5, 0.5, 0.55]; }
      if (HAS_FX()) {
        /* the effects were written on the shore set: give any other set the palette keys and the
           (unused) sky uniforms they read, so rain, fog, smoke and grades work everywhere */
        const p = st.pal || {}, hz = p.horizon || p.low || p.upper || p.veil || [0.6, 0.6, 0.66];
        st.pal = Object.assign({ horizon: hz, mist: hz, smoke: SE.mix(hz, [0.3, 0.3, 0.34], 0.5), smokeSun: p.rim || hz, rim: [1, 0.8, 0.6], veil: [0.2, 0.2, 0.3], upper: hz, glow: p.rim || hz }, p);
        for (const k of ['uCloudA', 'uCloudB']) if (!U[k]) U[k] = [0, 0, 0, 0];
        for (const k of ['uMist', 'uRough']) if (U[k] === undefined) U[k] = 0;
        FX.frame(FXL, { t: sceneT, W, cam: camera, st, U, set: W.set });
      }
      return st;
    };

    /* light bundle for the figure painter */
    const figLight = (st) => ({ shade: st.shade, rim: st.pal.rim, rimA: st.rimA, sunXY: st.sunXY, upper: st.pal.upper, sunDir: st.sunDir, st });

    scene.draw = function (t, L, st) {
      const sceneT = st.sceneT;
      const fi = clamp(Math.round(sceneT * FPS), 0, W.sceneFrames);
      W.curFi = fi;   // the frame being drawn (moving world props read it)
      const mid = L.mid.ctx, refl = L.refl.ctx, near = L.near.ctx;
      const cull = (x, z, r) => { const q = cam.toCam(x, 0, z); return q[2] > 0.4 && Math.abs(q[0]) < q[2] * 0.75 + (r || 2); };
      // moving props (vehicles) take this frame's pose first, so they cull and sort where they are
      for (const p of W.props) if (typeof p.frame === 'function') p.frame(fi, W, sceneT, cam);
      /* effects: their drawables, and the additive emit layer. Anything painted in front of an
         emissive effect also erases the emit layer under it, so glows sit at the right depth. */
      const fxItems = HAS_FX() ? FX.items(FXL, { t: sceneT, W, cam, st, fi, set: W.set }) : [];
      const emit = L.emit ? L.emit.ctx : null;
      let emitOn = false;
      const drawEmit = (fx, c2, m) => { c2.save(); c2.setTransform(1, 0, 0, 1, 0, 0); c2.globalCompositeOperation = 'lighter'; fx.emit(c2, m); c2.restore(); };
      const occlude = (fn) => { emit.save(); emit.setTransform(1, 0, 0, 1, 0, 0); emit.globalCompositeOperation = 'destination-out'; fn(emit); emit.restore(); };
      /* ---- MID: things standing in or over the water (mirrored into the reflection layer) ---- */
      const items = [];
      const add = (x, z, fn, reflect) => { if (!cull(x, z, 6)) return; items.push({ d: cam.depthXZ(x, z), fn, reflect: reflect !== false }); };
      if (SET.mid) SET.mid(add, st, cam, W, fi);
      for (const p of W.props) if (p.layer === 'mid') add(p.x, p.z, (c, m) => p.draw(c, cam, st, m, fi, W), p.reflect);
      for (const it of fxItems) if (it.layer === 'mid') items.push({ d: it.d, fn: (c, m) => { if (it.draw) it.draw(c, m); }, reflect: it.reflect !== false, fx: it });
      items.sort((a, b) => b.d - a.d);
      for (const it of items) {
        mid.save(); it.fn(mid, false); mid.restore();
        if (it.reflect) { refl.save(); it.fn(refl, true); refl.restore(); }
        if (it.fx) { if (it.fx.emit && emit) { drawEmit(it.fx, emit, false); emitOn = true; if (it.reflect) drawEmit(it.fx, refl, true); } }
        else if (emitOn) occlude((c) => it.fn(c, false));
      }
      /* ---- NEAR: ground paint (scene, then set), shadows, then depth-sorted bodies ---- */
      if (spec.drawGround) { near.save(); spec.drawGround(near, cam, st, W, fi); near.restore(); }
      if (SET.drawGround) { near.save(); SET.drawGround(near, cam, st, W, fi); near.restore(); }
      const SH = SET.shadow || {};
      const tint = (c2d) => { if (!SH.color) return; c2d.save(); c2d.setTransform(1, 0, 0, 1, 0, 0); c2d.globalCompositeOperation = 'source-in'; c2d.fillStyle = SH.color; c2d.fillRect(0, 0, cam.W, cam.H); c2d.restore(); };
      const shc = L.shadow.ctx;
      shc.setTransform(1, 0, 0, 1, 0, 0);
      const tanE = Math.tan(SH.elev === undefined ? 0.36 : SH.elev);
      const sd = SH.dir || [0, 0, -1];
      for (const A of W.actors) { const S = A.frames[fi]; if (!S || !cull(S.root.x, S.root.z, 3)) continue; if (A.drawShadow) A.drawShadow(shc, cam, S, sd, tanE, SH.taper); else FIG.drawShadow(shc, cam, S, A.B, sd, tanE, A.ground, A.costume, SH.taper); }   // [animals-lab] actors may draw their own shadow
      for (const p of W.props) if (p.shadow && p.layer !== 'mid') { shc.save(); p.shadow(shc, cam, sd, tanE, fi, W); shc.restore(); }
      if (SET.shadows) { shc.save(); SET.shadows(shc, cam, st, W, fi, sd, tanE); shc.restore(); }
      tint(shc);
      near.save();
      near.globalAlpha = typeof SH.alpha === 'function' ? SH.alpha(st) : (SH.alpha === undefined ? 0.3 : SH.alpha); near.filter = SH.blur ? `blur(${SH.blur}px)` : 'none';
      near.drawImage(L.shadow.canvas, 0, 0);
      near.restore();
      near.save(); near.globalAlpha = 1;
      const cctx = L.shadow.ctx; cctx.setTransform(1, 0, 0, 1, 0, 0); cctx.clearRect(0, 0, cam.W, cam.H);
      for (const A of W.actors) { const S = A.frames[fi]; if (!S || !cull(S.root.x, S.root.z, 3)) continue; if (A.drawContact) A.drawContact(cctx, cam, S); else FIG.drawContact(cctx, cam, S, A.B, A.ground); }   // [animals-lab]
      // props add contact shadows too (ground occlusion under a chassis, tyre contact)
      for (const p of W.props) if (typeof p.contact === 'function' && p.layer !== 'mid') { cctx.save(); p.contact(cctx, cam, fi, W); cctx.restore(); }
      tint(cctx);
      near.globalAlpha = SH.contactAlpha === undefined ? 0.55 : SH.contactAlpha; near.filter = SH.contactBlur ? `blur(${SH.contactBlur}px)` : 'none'; near.drawImage(L.shadow.canvas, 0, 0); near.restore();
      /* effect light casts shadows too: each figure throws one away from the strongest effect light
         on it (long radial shadows round a campfire, a flash throwing shadows for a frame). The
         shadow is the missing effect light, so its strength follows that light. */
      const fxL = HAS_FX() && st.fxLights && st.fxLights.length ? st.fxLights : null;
      /* [animals-lab port] actors that draw themselves (animals) have no chest or body widths: effect
         light is measured at S.mid, the lit pass works in their own padded box, the rim scales with R.size */
      const fxAt = (A, S) => S.chest || S.mid || [S.root.x, 0.5, S.root.z];
      const fxH = (A) => (A.B && A.B.H) || (A.R && A.R.size) || 1;
      const fxBox = (A, S, k) => { const b = A.box(S, cam), pad = 0.3 * fxH(A) * k + 8; return [b[0] - pad, b[1] - pad, b[2] + pad, b[3] + pad]; };
      if (fxL) {
        for (const A of W.actors) {
          const S = A.frames[fi]; if (!S || !cull(S.root.x, S.root.z, 3)) continue;
          const li = FX.lightAt(fxL, fxAt(A, S)); if (!li.best || li.best.far || li.k < 0.04) continue;
          const Lp = li.best.p, dx = S.root.x - Lp[0], dz = S.root.z - Lp[2], dist = Math.hypot(dx, dz);
          if (dist < 0.25) continue;
          const tanE2 = clamp((Lp[1] + 0.15) / dist, 0.1, 4);
          cctx.setTransform(1, 0, 0, 1, 0, 0); cctx.clearRect(0, 0, cam.W, cam.H);
          if (A.drawShadow) A.drawShadow(cctx, cam, S, [dx / dist, 0, dz / dist], tanE2, false);   // [animals-lab port]
          else FIG.drawShadow(cctx, cam, S, A.B, [dx / dist, 0, dz / dist], tanE2, A.ground, A.costume);
          near.save(); near.globalAlpha = clamp((1 - Math.exp(-li.k * 1.3)) * 0.7, 0, 0.7); near.filter = 'blur(2px)'; near.drawImage(L.shadow.canvas, 0, 0); near.restore();
        }
      }
      const nItems = [];
      const lightF = figLight(st);
      for (const A of W.actors) {
        const S = A.frames[fi]; if (!S || !cull(S.root.x, S.root.z, 3)) continue;
        const extras = [];
        for (const it of A.items) if (it.part) { const p = it.part(S, cam, st, fi, A, false); if (p) extras.push(p); }
        const drawA = (c, mirror, ex) => (A.draw ? A.draw(c, cam, S, lightF, mirror, ex) : FIG.draw(c, cam, S, A.look, A.B, lightF, mirror, ex, A.costume));   // [animals-lab]
        const fn = (c) => drawA(c, false, extras);
        const item = { d: cam.depthXZ(S.root.x, S.root.z) + (A.o.depthBias || 0), fn, occ: true };
        if (fxL && !A.draw) {   // effect light on the figure: a wash and a rim toward the light
          const li = FX.lightAt(fxL, S.chest);
          if (li.k > 0.012) { const box = FX.figBox(cam, S, A.B); const kC = cam.pk(S.chest[0], S.chest[1], S.chest[2])[3]; item.lit = (c) => FX.litDraw(c, L, fn, box, li, cam, S.chest, { rimW: 0.016 * A.B.H * kC }); }
        } else if (fxL && A.box) {   // [animals-lab port] the same for an actor that draws itself
          const at = fxAt(A, S), li = FX.lightAt(fxL, at);
          if (li.k > 0.012) { const kC = cam.pk(at[0], at[1], at[2])[3]; const box = fxBox(A, S, kC); item.lit = (c) => FX.litDraw(c, L, fn, box, li, cam, at, { rimW: 0.016 * fxH(A) * kC }); }
        }
        nItems.push(item);
        if (A.o.reflect) refl.save(), drawA(refl, true, A.items.filter((it) => it.part).map((it) => it.part(S, cam, st, fi, A, true)).filter(Boolean)), refl.restore();
      }
      for (const p of W.props) if (p.layer !== 'mid' && cull(p.x, p.z, p.cullR || 4)) {
        const fn = (c) => p.draw(c, cam, st, false, fi, W);
        const item = { d: p.depth(cam, fi) + (p.depthBias || 0), fn, occ: true };
        if (fxL && typeof p.box === 'function') {   // effect light on props that give a screen box
          const c3 = typeof p.litAt === 'function' ? p.litAt() : [p.x, (p.h || 0.5) * 0.5, p.z], li = FX.lightAt(fxL, c3);
          if (li.k > 0.012) { const bx = p.box(cam); if (bx) { const k = cam.pk(c3[0], c3[1], c3[2])[3]; item.lit = (c) => FX.litDraw(c, L, fn, bx, li, cam, c3, { rimW: 0.03 * k }); } }
        }
        nItems.push(item);
        // near props can also mirror into the reflection layer (seen in wet sand)
        if (p.reflectNear) { refl.save(); refl.setTransform(1, 0, 0, 1, 0, 0); p.draw(refl, cam, st, true, fi, W); refl.restore(); }
      }
      for (const it of fxItems) if (it.layer !== 'mid') nItems.push({ d: it.d, fn: (c) => { if (it.draw) it.draw(c, false); }, fx: it });
      if (SET.near) {
        /* [space-lab] an optional 6th argument emit(ctx) draws additive light for the item into the emit layer (it blooms;
           figures and props in front erase it, as for effects). Without it nothing changes. */
        const addN = (x, z, fn, r, bias, emitFn) => { if (!cull(x, z, r === undefined ? 1 : r)) return; const d = cam.depthXZ(x, z) + (bias || 0); nItems.push(emitFn ? { d, fn, fx: { emit: emitFn } } : { d, fn }); };
        addN.at = (d, fn) => nItems.push({ d, fn });   // an item at an explicit camera depth
        SET.near(addN, st, cam, W, fi);
      }
      nItems.sort((a, b) => b.d - a.d);
      for (const it of nItems) {
        near.save(); near.setTransform(1, 0, 0, 1, 0, 0); (it.lit || it.fn)(near); near.restore();
        if (it.fx) { if (it.fx.emit && emit) { drawEmit(it.fx, emit, false); emitOn = true; } }
        else if (emitOn && it.occ) occlude(it.fn);
      }
      if (SET.drawOver) { near.save(); SET.drawOver(near, cam, st, W, fi); near.restore(); }
      if (spec.drawOver) { near.save(); spec.drawOver(near, cam, st, W, fi, L); near.restore(); }
      /* ---- FG: optional out-of-focus foreground ---- */
      if (spec.drawFg || SET.drawFg) {
        const fs = L.fgSharp.ctx; fs.save();
        if (SET.drawFg) SET.drawFg(fs, cam, st, W, fi);
        if (spec.drawFg) spec.drawFg(fs, cam, st, W, fi);
        fs.restore();
        const fg = L.fg.ctx; fg.filter = 'blur(4px)'; fg.drawImage(L.fgSharp.canvas, 0, 0); fg.filter = 'none';
      }
    };

    /* numbers for the review: how far planted feet drifted, IK misses */
    scene.report = function () {
      const out = {};
      for (const A of W.actors) out[A.name] = { slide: +A.report.maxSlide.toFixed(4), ikMiss: +A.report.maxErr.toFixed(4), at: A.report.errT !== undefined ? +A.report.errT.toFixed(2) : null };
      return out;
    };
    /* screen boxes of actors at a film frame (for crops) */
    scene.boxes = function (frame) {
      const { sceneT } = camAt(frame / FPS);
      const fi = clamp(Math.round(sceneT * FPS), 0, W.sceneFrames);
      const out = {};
      for (const A of W.actors) {
        const S = A.frames[fi]; if (!S) continue;
        if (A.box) { out[A.name] = A.box(S, cam); continue; }   // [animals-lab]
        const pts = [S.head, S.legs[0].g.toe, S.legs[1].g.toe, S.legs[0].g.heel, S.arms[0].hand, S.arms[1].hand, S.pel].map((p) => cam.p(p[0], p[1], p[2]));
        out[A.name] = [Math.min(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1]))].map(Math.round);
      }
      return out;
    };
    return scene;
  };

  /* A camera operator: follow a value per scene frame with a damped spring (so pans and
     dollies lag and settle the way a real operator's do). raw(fi) -> number or array. */
  FILM.smoothTrack = function (W, raw, hz, zeta, from) {
    const n = W.sceneFrames + 1, out = new Array(n), dt = 1 / 24, w = TAU * hz, z = zeta === undefined ? 1 : zeta;
    let x = raw(from || 0), v = Array.isArray(x) ? x.map(() => 0) : 0;
    for (let i = 0; i < n; i++) {
      const tg = raw(i);
      for (let s = 0; s < 4; s++) {
        const h = dt / 4;
        if (Array.isArray(x)) { for (let k = 0; k < x.length; k++) { const a = w * w * (tg[k] - x[k]) - 2 * z * w * v[k]; v[k] += a * h; x[k] += v[k] * h; } }
        else { const a = w * w * (tg - x) - 2 * z * w * v; v += a * h; x += v * h; }
      }
      out[i] = Array.isArray(x) ? x.slice() : x;
    }
    return (sceneT) => out[clamp(Math.round(sceneT * 24), 0, n - 1)];
  };
  FILM.rootOf = (W, name) => (fi) => { const S = W.get(name).frames[Math.min(fi, W.sceneFrames)]; return [S.root.x, S.pel[1], S.root.z]; };

  SE.FILM = FILM;
  window.FILM = FILM;
})(window.SE);
