/* ============================================================================
   The CATALOG scene: one library module shown on its own, for scripts/catalog.py.
     index.html?scene=_catalog&kind=set&name=<set>&view=establish   wide establishing frame, no cast
     index.html?scene=_catalog&kind=set&name=<set>&view=action      2-3 figures acting at the set's stage
     index.html?scene=_catalog&kind=costume&name=<costume>          lineup: front, 3/4, side, back
     index.html?scene=_catalog&kind=prop&name=<prop>                the prop placed (or held) in its set
     (costume and prop views take &set=<name> to show them in another set than their catalog's;
      the set action view takes &costume=<name> to dress all three figures in one costume;
      a prop view takes &placed=1 to set a held prop down instead of putting it in a hand)
   Each module may carry a `catalog` entry that steers this (see SETS.md):
     set:     { set: {params}, establish: cam, stage: {x, z, cam}, costumes: [names] }
     costume: { set: '<set>' | {name, ...params}, setParams: {...} }
     prop:    { set, setParams, at: {x, z}, o: {...options}, cam, held: {costume, hand, th} }
   window.catalogFrame is the frame catalog.py renders.

   Loading: the module named in the URL is loaded first; then the pseudo-prop
   '_catalog' (registered below, never drawn) reports through its `deps` getter
   what that module's catalog entry needs (its set, costumes, props), so the
   loader fetches those too before resolve() builds the real FILM scene.
   ========================================================================== */
(function () {
  'use strict';
  const q = new URLSearchParams(location.search);
  const kind = q.get('kind') || 'set', name = q.get('name') || 'shore-dawn', view = q.get('view') || 'establish';
  const KIND = { set: 'sets', costume: 'costumes', prop: 'props' }[kind];
  if (!KIND) throw new Error('_catalog: kind must be set, costume or prop');
  const V = FIG.V;
  const PI = Math.PI;
  const setNameOf = (s) => (typeof s === 'string' ? s : s && s.name) || null;
  const mod = () => LIB[KIND][name];
  const cat = () => (mod() && mod().catalog) || {};

  /* which set the module is shown in, and with which parameters */
  function where() {
    const c = cat();
    if (kind === 'set') return { set: name, params: Object.assign({}, c.set || {}) };
    if (q.get('set')) return { set: q.get('set'), params: {} };   // &set=<name>: show it in another set
    const s = setNameOf(c.set) || 'shore-dawn';
    return { set: s, params: Object.assign({}, typeof c.set === 'object' ? c.set : {}, c.setParams || {}) };
  }
  /* the costumes the set's action view uses (&costume=<name> overrides the set's own list) */
  const stageCostumes = () => (q.get('costume') ? [q.get('costume')] : (cat().costumes || []));
  /* everything the catalog entry names (read once the module itself has loaded) */
  function deps() {
    const c = cat(), w = where();
    const D = { sets: [w.set], costumes: [], props: [] };
    if (kind === 'set' && view === 'action') for (const n of stageCostumes()) D.costumes.push(n);
    if (kind === 'prop' && c.held && c.held.costume && !q.has('placed')) D.costumes.push(c.held.costume);
    return D;
  }
  LIB.registerProp('_catalog', { draw() {} });
  Object.defineProperty(LIB.props._catalog, 'deps', { get: deps, configurable: true });

  /* a kneel (as in T1), heights taken from the actor's own body so any costume works */
  const kneel = (t) => ({
    type: 'keys', t, breathe: 1, breatheFrom: 1.3, breathT: 2.6,
    steps: [
      { foot: 0, t0: 0.06, t1: 0.40, rel: [0.5, 0.03], lift: 0.06, pStrike: -0.2 },
      { foot: 1, t0: 0.42, t1: 0.66, rel: [-0.12, -0.02], lift: 0.015, pOff: 0.25, pStrike: 0.5, hold: 1.2 },
    ],
    keys: [
      { t: 0.22, c: { ph: (A) => A.B.stand + 0.012, pf: 0.06, pitch: 0.1, bend: 0.12, nod: 0.05, lFlex: 0.25, rFlex: -0.05 } },
      { t: 0.55, c: { ph: (A) => A.B.stand * 0.8, pf: 0.24, pitch: 0.22, bend: 0.26, nod: 0.12, lFlex: 0.5, lElb: 0.6, rFlex: 0.1 }, e: 'in' },
      { t: 0.86, c: { ph: (A) => 0.272 * A.B.H, pf: 0.27, pitch: 0.14, bend: 0.28, nod: 0.22, lIK: 0.0, lFlex: 0.7, lElb: 0.9, rFlex: 0.25, rElb: 0.5 }, e: 'out' },
      { t: 0.98, c: { ph: (A) => 0.262 * A.B.H, pitch: 0.17, bend: 0.32, nod: 0.3 }, e: 'out' },
      { t: 1.18, c: { ph: (A) => 0.27 * A.B.H, pitch: 0.12, bend: 0.3, nod: 0.3, lIK: 1, lT: (A) => V.madd(A.skel.legs[0].knee, [0, 1, 0], 0.05 * A.B.H), rFlex: 0.35, rElb: 0.7 }, e: 'io' },
      { t: 1.9, c: { ph: (A) => 0.272 * A.B.H, pitch: 0.1, bend: 0.26, nod: 0.36, lIK: 1, rFlex: 0.4, rElb: 0.85 }, e: 'io' },
    ],
  });
  const standing = (dur, extra) => ({ type: 'hold', t: 0, dur, sway: 0.35, pose: extra || {} });

  /* the FILM spec for this view (built after every module has loaded) */
  function build() {
    const c = cat(), w = where();
    const setDef = LIB.set(w.set), sc = setDef.catalog || {};
    const setParams = Object.assign({ name: w.set }, kind === 'set' ? {} : (sc.set || {}), w.params);
    const stage = sc.stage || { x: 0, z: 9, cam: { x: 0, y: 1.5, z: 1.0, yaw: 0, F: 1150, py: 330 } };
    const spec = { duration: 3.0, set: setParams, cast: [], props: [], shots: [], uses: { sets: [w.set], costumes: [], props: [] } };
    let frame = 30;
    const shot = (cam) => spec.shots.push({ start: 0, end: spec.duration, at: 0, cam });
    if (kind === 'set' && view === 'establish') {
      shot(c.establish || { x: 0, y: 2.0, z: -4.0, yaw: 0, F: 900, py: 300 });
      frame = 24;
    } else if (kind === 'set') {
      const cs = stageCostumes().length ? stageCostumes() : [null];
      const pick = (i) => cs[i % cs.length];
      const X = stage.x, Z = stage.z;
      spec.cast.push(
        { name: 'kneeler', costume: pick(0), body: { height: 1.74 }, x: X - 1.45, z: Z - 0.2, th: -0.3, perf: [standing(0.3), kneel()] },
        { name: 'stander', costume: pick(1), body: { height: 1.68 }, x: X + 1.55, z: Z - 0.35, th: -PI * 0.75, perf: [standing(4, { turn: 0.28, nod: 0.06, lFlex: 0.14, rFlex: 0.1 })] },
        { name: 'walker', costume: pick(2), body: { height: 1.78 }, x: X - 3.2, z: Z + 1.4, th: 0, perf: [{ type: 'move', t: 0, path: [[X + 4.0, Z + 1.45]], speed: 1.3, v0: 1.3, accel: 2, decel: 1.6, stop: false }] },
      );
      for (const n of cs) if (n) spec.uses.costumes.push(n);
      shot(stage.cam || { x: X, y: 1.5, z: Z - 8, yaw: 0, F: 1150, py: 330 });
      frame = 58;
    } else if (kind === 'costume') {
      const X = stage.x, Z = stage.z;
      const faces = [['front', -PI / 2], ['three-quarter', -PI / 4], ['side', 0], ['back', PI / 2]];
      const looks = c.looks || null;   // [city-lab] a costume's catalog may list looks (garment variants), one per figure
      faces.forEach(([label, th], i) => spec.cast.push({ name: label, costume: name, body: { height: 1.74 }, x: X + (i - 1.5) * 1.15, z: Z, th, look: looks ? Object.assign({}, looks[i % looks.length]) : undefined, perf: [standing(4)] }));
      spec.uses.costumes.push(name);
      if (setParams.tuftAvoid === undefined) setParams.tuftAvoid = (x, z) => Math.abs(z - Z) < 1.0 && Math.abs(x - X) < 3.2;
      shot({ x: X, y: 1.0, z: Z - 5.4, yaw: 0, F: 1000, py: 330 });
      frame = 30;
    } else {
      const at = c.at || { x: 0, z: 6 }, o = Object.assign({}, c.o || {});
      if (c.held && !q.has('placed')) {
        const hand = c.held.hand === undefined ? 1 : c.held.hand;
        spec.cast.push({ name: 'holder', costume: c.held.costume || null, body: { height: 1.74 }, x: at.x, z: at.z, th: c.held.th === undefined ? -PI / 2 + 0.6 : c.held.th,
          items: [Object.assign({}, o, { prop: name, hand })],
          perf: (typeof c.held.perf === 'function' && c.held.perf()) || [standing(4, hand ? { rFlex: 0.05, rAbd: 0.16, rElb: 0.12 } : { lFlex: 0.05, lAbd: 0.16, lElb: 0.12 })] });   // held.perf: e.g. MOVES.idle for a weapon
        if (c.held.costume) spec.uses.costumes.push(c.held.costume);
      } else {
        spec.props.push(Object.assign({}, o, { prop: name, x: at.x, z: at.z }));
      }
      spec.uses.props.push(name);
      const placedCam = c.placedCam || { x: at.x + 0.3, y: 0.95, z: at.z - 3.4, yaw: 0, F: 1150, py: 300 };
      shot(c.held && q.has('placed') ? placedCam : (c.cam || { x: at.x, y: 1.3, z: at.z - 4.5, yaw: 0, F: 1100, py: 330 }));
      frame = 30;
    }
    return { spec, frame };
  }

  let real = null;
  const wrapper = {
    fps: 24, duration: 3.0, focal: 1100, horizonY: 300, glsl: null,
    needs: kind === 'set' ? { sets: [name], props: ['_catalog'] } : kind === 'costume' ? { costumes: [name], props: ['_catalog'] } : { props: [name, '_catalog'] },
    resolve() {
      const b = build();
      real = FILM.make(b.spec);
      for (const k of ['sets', 'costumes', 'props']) for (const n of real.needs[k]) if (!LIB[k][n]) throw new Error(`_catalog: ${k} '${n}' was not loaded`);
      real.resolve();
      Object.assign(wrapper, real, { needs: real.needs });
      wrapper.init = (R) => { real.init(R); wrapper.W = real.W; };
      window.catalogFrame = b.frame;
      window.catalogInfo = { kind, name, view, label: mod().label || name, about: mod().about || '', set: where().set };
    },
  };
  window.SCENE = wrapper;
})();
