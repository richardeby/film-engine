/* ============================================================================
   scenes/explain-neuro-intro.js [explain-lab]: "How a thought travels", the
   proof of the flat explainer style. Silent; it follows
   explain/neuro-intro/script.json sentence by sentence.
   ----------------------------------------------------------------------------
   Timing: every beat is tied to a WORD of its sentence (TL.at(id, word)), and a
   word's time is its place in the sentence's span (character-weighted). The
   spans come from timing.json when the audio lab has written it, else from the
   default durations (words / 2.4 per second + 0.4 s between sentences), so the
   visuals re-time themselves when the real narration arrives.
   Cues for the sound lab: window.SCENE.cues() (scripts/explain_film.py writes
   them to explain/neuro-intro/cues.json).
   Levels: head and brain (s01-s04) -> one neuron (s05-s07) -> a synapse (s07).
   ========================================================================== */
(function () {
  'use strict';
  const F = FLAT, EX = EXPLAIN, C = F.C, W = 1280, H = 720;
  const B = EX.brain, NR = EX.neuron, SY = EX.synapse;
  const TL = EX.timeline('neuro-intro');
  const at = TL.at, st = TL.start, en = TL.end;
  const cue = EX.cues(TL);

  /* ---------- beat times (all from words) ---------- */
  const T = {
    // s01
    title0: 0.15, head0: 0.1, brain0: 0.45, sparks0: at('s01', 'runs', 0) - 0.4, elec: at('s01', 'electrical', 0) - 0.15,
    // s02
    zoom0: st('s02'), zoom1: at('s02', 'billion', 1), count0: at('s02', 'about', 0), count1: at('s02', 'neurons', 1),
    net0: at('s02', 'wired', 0), net1: at('s02', 'networks', 1), light: at('s02', 'light', 0),
    think: at('s02', 'think', 0), see: at('s02', 'see', 0), remember: at('s02', 'remember', 0),
    // s03
    back0: st('s03') - 0.3, reg0: at('s03', 'different', 0), reg1: at('s03', 'jobs', 1),
    behind: at('s03', 'behind', 0), forehead: at('s03', 'forehead', 0.3), pfc: at('s03', 'prefrontal', 0) - 0.1, plans: at('s03', 'plans', 0),
    above: at('s03', 'above', 0), eyes: at('s03', 'eyes', 0.3), ofc: at('s03', 'orbitofrontal', 0) - 0.1, weighs: at('s03', 'weighs', 0),
    // s04
    atBack: at('s04', 'back', 0) - 0.35, occ: at('s04', 'occipital', 0) - 0.1, signals: at('s04', 'signals', 0), sight: at('s04', 'sight', 0),
    deep: at('s04', 'deep', 0), inside: at('s04', 'inside', 1), hippo: at('s04', 'hippocampus', 0) - 0.1, memories: at('s04', 'memories', 0),
    amyg: at('s04', 'amygdala', 0) - 0.1, danger: at('s04', 'danger', 0),
    // s05
    dive0: st('s05') - 0.15, dive1: at('s05', 'neuron', 1) + 0.25, branching: at('s05', 'branching', 0), dendrites: at('s05', 'dendrites', 0),
    gather: at('s05', 'gather', 0), when: at('s05', 'when', 0), enough: at('s05', 'enough', 0), fire: at('s05', 'fires', 0.25),
    // s06
    races: at('s06', 'races', 0), axon: at('s06', 'axon', 0) - 0.1, gap: at('s06', 'gap', 0) - 0.1, myelin: at('s06', 'myelin', 0) - 0.1,
    // s07
    theEnd: at('s07', 'end', 0), reaches: at('s07', 'reaches', 0), syn: at('s07', 'synapse', 0), where: at('s07', 'where', 0),
    chemical: at('s07', 'chemical', 0) - 0.1, gapS: at('s07', 'gap', 0) - 0.1, next: at('s07', 'next', 0), picks: at('s07', 'picks', 0),
  };
  T.dive = [T.dive0, T.dive1];
  T.synZoom = [T.syn - 0.25, T.syn + 1.05];
  const DT = (T.theEnd + 0.1 - T.fire) / (NR.N.SITES.length - 1);   // seconds per jump, so the impulse reaches the end on "end"
  const PAN6 = [st('s06') - 0.4, en('s06') + 0.2];

  /* ---------- the brain world (s01-s04) ---------- */
  const NET = EX.network.make({ seed: 5, n: 135, box: [0.02, 0.0, 0.99, 0.66], inside: B.inside, k: 3 });
  const CASC = [
    { at: [0.13, 0.26], t0: T.think - 0.35, speed: 0.32, depth: 6, word: 'think', wt: T.think },
    { at: [0.92, 0.37], t0: T.see - 0.3, speed: 0.32, depth: 5, word: 'see', wt: T.see },
    { at: [0.57, 0.50], t0: T.remember - 0.3, speed: 0.32, depth: 5, word: 'remember', wt: T.remember },
  ];
  const BG_CASC = [[0.35, 0.12], [0.70, 0.22], [0.42, 0.40], [0.80, 0.50], [0.25, 0.45]].map((p, i) => ({ at: p, t0: T.light + i * 0.22, speed: 0.3, depth: 2, seed: i + 3 }));
  const V01 = F.view(0.45, 0.55, 430), VNET = F.view(0.5, 0.30, 880), VREG = F.view(0.48, 0.36, 760);
  const VFRONT = F.view(0.14, 0.45, 600), VBACK = F.view(0.78, 0.45, 600), VDEEP = F.view(0.60, 0.47, 800);
  const KEYS = [
    [0, V01], [T.zoom0, V01], [T.net1, VNET], [en('s02') + 0.1, VNET], [T.reg0 + 0.2, VREG], [T.behind - 0.1, VREG], [T.pfc + 0.3, VFRONT],
    [T.atBack, VFRONT], [T.atBack + 1.1, VBACK], [T.deep - 0.1, VBACK], [T.inside + 0.3, VDEEP],
  ];
  const camOf = (t, keys) => {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      if (t <= keys[i][0]) {
        const [t0, A] = keys[i - 1], [t1, Bv] = keys[i], p = F.ease.inOut(F.seg(t, t0, t1));
        return A.s === Bv.s ? F.panView(A, Bv, p) : F.zoomView(A, Bv, p);
      }
    }
    return keys[keys.length - 1][1];
  };
  /* the cortex as tissue: as the dive closes in, the surface resolves into many small cells (then the lens opens on one) */
  const TISSUE = EX.network.make({ seed: 17, n: 150, box: [0.455, 0.555, 0.545, 0.645], inside: (x, y) => Math.hypot(x - 0.5, y - 0.6) < 0.045, k: 3 });
  const ELEC = F.sample([[0.50, 0.12], [0.56, 0.17], [0.62, 0.15], [0.69, 0.21]], false, 8);

  function brainWorld(ctx, t, V, opt = {}) {
    // the head: builds on in s01, fades while we dive into the brain (s02), returns for the regions (s03)
    const headA = Math.min(F.ease.out(F.seg(t, T.head0, T.head0 + 0.9)), 1 - F.ease.inOut(F.seg(t, T.zoom0, T.net0)) + F.ease.inOut(F.seg(t, T.back0, T.reg0 + 0.4)));
    const netOn = Math.min(F.ease.out(F.seg(t, T.net0 - 0.2, T.net1)), 1 - F.ease.inOut(F.seg(t, en('s02'), T.reg0 + 0.2)));
    const brainIn = F.ease.back(F.seg(t, T.brain0, T.brain0 + 0.9), 1.4);
    const xray = Math.min(F.ease.inOut(F.seg(t, T.deep, T.inside)), 1 - F.ease.inOut(F.seg(t, T.dive0, T.dive0 + 0.5)));
    const out04 = F.ease.inOut(F.seg(t, T.atBack, T.atBack + 0.8));
    const pop = {};
    ['frontal', 'parietal', 'temporal', 'occipital'].forEach((lobe, i) => { pop[lobe] = F.bump(t, F.lerp(T.reg0 + 0.25, T.reg1 - 0.15, i / 3), 0.42); });
    const light = {
      pfc: F.ease.out(F.seg(t, T.pfc, T.pfc + 0.7)) * (1 - 0.45 * F.ease.inOut(F.seg(t, T.ofc, T.ofc + 0.6))) * (1 - out04),
      ofc: F.ease.out(F.seg(t, T.ofc, T.ofc + 0.7)) * (1 - out04),
      occipital: F.ease.out(F.seg(t, T.occ, T.occ + 0.7)) * (0.75 + 0.25 * F.ease.out(F.seg(t, T.sight, T.sight + 0.5))) * (1 - F.ease.inOut(F.seg(t, T.deep, T.inside))),
    };
    if (headA > 0) {
      ctx.save(); const hc = F.pt([0.45, 0.6], V), hs = 0.92 + 0.08 * F.ease.back(F.seg(t, T.head0, T.head0 + 0.9), 1.6);
      ctx.translate(hc[0], hc[1]); ctx.scale(hs, hs); ctx.translate(-hc[0], -hc[1]);
      B.drawHead(ctx, V, {
        t, alpha: headA,
        foreheadGlow: F.bump(t, T.forehead, 0.9),
        eyeGlow: Math.max(F.bump(t, T.eyes, 1.0), F.env(t, T.signals - 0.3, T.sight + 0.6, 0.4, 0.6) * 0.8),
      });
      ctx.restore();
    }
    if (brainIn > 0) {
      ctx.save(); const bc = F.pt([0.5, 0.35], V), bs = 0.9 + 0.1 * brainIn;
      ctx.translate(bc[0], bc[1]); ctx.scale(bs, bs); ctx.translate(-bc[0], -bc[1]);
      B.draw(ctx, V, {
        t, alpha: F.clamp(brainIn) * (1 - 0.78 * netOn), pop, light, xray,
        deep: { hippocampus: F.ease.out(F.seg(t, T.hippo, T.hippo + 0.6)), amygdala: F.ease.out(F.seg(t, T.amyg, T.amyg + 0.6)) },
        visual: t > T.signals - 0.2 ? F.clamp((t - (T.signals - 0.2)) / 1.4) + Math.max(0, t - T.signals - 1.2) * 0.7 : 0,
        visualAlpha: 1 - F.ease.inOut(F.seg(t, T.deep - 0.2, T.deep + 0.4)),
        sparks: Math.min(F.seg(t, T.sparks0, T.sparks0 + 1.5), 1 - F.seg(t, T.net0, T.net1)) + 0.4 * F.env(t, T.reg0, T.behind, 0.5, 0.6),
      });
      // the one signal the s01 callout points at
      if (t > T.elec - 0.6 && t < T.zoom0 + 0.6) { const P = F.poly(F.map(ELEC, V)); const u = F.mod((t - T.elec + 0.6) / 0.9, 1) * 1.3; F.spark(ctx, P, u, 0.4, C.amber, Math.max(2.5, V.s * 0.006), 1 - F.seg(t, T.zoom0, T.zoom0 + 0.6)); }
      ctx.restore();
    }
    if (netOn > 0) EX.network.draw(ctx, V, NET, { t, alpha: netOn, build: F.seg(t, T.net0 - 0.2, T.net1 + 0.3), cascades: CASC.concat(BG_CASC) });
  }

  /* ---------- the neuron world (s05-s07) ---------- */
  const NEU = {
    inputs: (() => {
      const leaves = NR.pickLeaves(6), first = T.gather + 0.85, dur = 0.85;
      return leaves.map((leaf, i) => ({ leaf, dur, t0: F.lerp(first, T.fire, i / 5) - dur }));
    })(),
    fire: T.fire, dt: DT,
  };
  const U1 = F.view(200, 0, 1.1), U6 = F.view(1330, 0, 1.25), U7 = F.view(1880, 10, 1.45);
  const NKEYS = [[T.dive1, U1], [PAN6[0], U1], [PAN6[1], U6], [T.reaches + 0.2, U7]];
  const camN = (t) => {
    if (t <= NKEYS[0][0]) return NKEYS[0][1];
    for (let i = 1; i < NKEYS.length; i++) if (t <= NKEYS[i][0]) {
      const [t0, A] = NKEYS[i - 1], [t1, Bv] = NKEYS[i], p = F.smooth(F.seg(t, t0, t1));
      return F.panView(A, Bv, p);
    }
    return NKEYS[NKEYS.length - 1][1];
  };
  function neuronWorld(ctx, t, V) {
    const grow = F.lerp(0.3, 1, F.ease.inOut(F.seg(t, T.branching - 0.1, T.dendrites + 0.9)));
    NR.draw(ctx, V, Object.assign({ t, grow, next: F.ease.out(F.seg(t, T.races, T.reaches)) }, NEU));
  }
  function neuronLabels(ctx, t, V) {
    // dendrites
    const d = NR.anchor('dendrite', V);
    F.callout(ctx, { x: d[0], y: d[1], lx: 70, ly: 96, side: 'right', text: 'dendrites', sub: 'gather signals', subP: F.seg(t, T.gather, T.gather + 0.6), p: F.seg(t, T.dendrites, T.dendrites + 0.9), out: F.seg(t, T.fire + 0.4, T.fire + 0.9), t });
    // the threshold gauge
    const gIn = Math.min(F.ease.back(F.seg(t, T.when - 0.3, T.when + 0.4), 1.4), 1 - F.ease.inOut(F.seg(t, T.fire + 0.9, T.fire + 1.4)));
    if (gIn > 0) {
      const L = NR.level(NEU, t), gx = 880, gy0 = 290, gh = 200, gw = 30, frac = F.clamp(L.v / L.theta * 0.82);
      ctx.save(); ctx.globalAlpha = F.clamp(gIn);
      ctx.fillStyle = F.rgba(C.ink, 0.6); ctx.beginPath(); F.rrect(ctx, gx - 6, gy0 - gh - 6, gw + 12, gh + 12, 18); ctx.fill();
      const fh = gh * frac, col = L.fired ? C.amberCore : C.amber;
      ctx.fillStyle = F.rgba(col, 0.95); ctx.beginPath(); F.rrect(ctx, gx, gy0 - fh, gw, Math.max(1, fh), 12); ctx.fill();
      if (L.fired) F.glow(ctx, gx + gw / 2, gy0 - fh, 90, C.amber, 0.6 * Math.exp(-(t - T.fire) / 0.6));
      const ty = gy0 - gh * 0.82;
      ctx.strokeStyle = C.coral; ctx.lineWidth = 4; ctx.setLineDash([10, 7]); ctx.beginPath(); ctx.moveTo(gx - 16, ty); ctx.lineTo(gx + gw + 16, ty); ctx.stroke(); ctx.setLineDash([]);
      F.label(ctx, 'threshold', gx + gw + 26, ty + 13, F.seg(t, T.enough, T.enough + 0.6), { size: 38, color: C.coral });
      F.label(ctx, 'input', gx + gw + 26, gy0 - 4, F.seg(t, T.when, T.when + 0.6), { size: 36, color: C.textDim, weight: 400 });
      ctx.restore();
    }
    if (t > T.fire - 0.05 && t < T.fire + 1.6) F.chip(ctx, 'fires!', 600, 230, F.seg(t, T.fire - 0.05, T.fire + 0.35), { out: F.seg(t, T.fire + 1.1, T.fire + 1.6), color: C.amber });
    // s06: axon, nodes of Ranvier, myelin sheath (each pinned to its part, so it rides with the pan)
    const pinned = (name, k, t0, dx, dy, text, sub, side) => {
      const a = NR.anchor(name, V, k);
      F.callout(ctx, { x: a[0], y: a[1], lx: a[0] + dx, ly: a[1] + dy, side, text, sub, p: F.seg(t, t0, t0 + 0.9), out: F.seg(t, t0 + 3.0, t0 + 3.6), t });
    };
    const kAt = (t0) => { const v = camN(t0 + 0.6); return Math.max(0, Math.min(8, Math.round(((v.cx + 60) - NR.N.SEG0) / (NR.N.SEG_L + NR.N.GAP)))); };
    if (t > T.axon - 0.1 && t < T.axon + 4) pinned('axon', kAt(T.axon), T.axon, -40, -150, 'axon', null, 'right');
    if (t > T.gap - 0.1 && t < T.gap + 4) pinned('node', kAt(T.gap), T.gap, 30, 160, 'node of Ranvier', 'a gap in the myelin', 'right');
    if (t > T.myelin - 0.1 && t < T.myelin + 4) pinned('myelin', kAt(T.myelin) + 1, T.myelin, 40, -140, 'myelin sheath', 'fatty insulation', 'right');
    if (t > T.races && t < en('s06') + 0.6) F.label(ctx, 'shown slowed down', 1240, 690, F.seg(t, T.races, T.races + 0.6) * (1 - F.seg(t, en('s06'), en('s06') + 0.6)), { size: 36, align: 'right', color: C.textDim, weight: 400 });
    // s07: the axon terminals
    // (the next neuron is named in the synapse view: "receptors / on the next neuron"; s07's first words are too quick for two labels)
    if (t > st('s07') - 0.4 && t < T.synZoom[0]) {
      const b = NR.anchor('bouton', V, 0);
      F.callout(ctx, { x: b[0], y: b[1], lx: b[0] - 120, ly: b[1] - 90, side: 'left', text: 'axon terminals', p: F.seg(t, st('s07') - 0.35, st('s07') + 0.55), out: F.seg(t, T.synZoom[0] - 0.4, T.synZoom[0]), t });
    }
  }

  /* ---------- the synapse (s07) ---------- */
  const SYN = { arrive: T.where - 0.35 };
  SYN.speed = (() => { const fb0 = SY.firstBind({ arrive: 0, speed: 1 }); return fb0 / Math.max(0.8, T.next + 0.2 - SYN.arrive); })();
  const S0 = F.view(0, 0, 0.12), S1 = F.view(0, 0, 1.0);
  function synapseWorld(ctx, t, V) { SY.draw(ctx, V, Object.assign({ t }, SYN)); }
  function synapseLabels(ctx, t, V) {
    F.chip(ctx, 'synapse', 640, 64, F.seg(t, T.synZoom[1] - 0.3, T.synZoom[1] + 0.3), { color: C.tealLt });
    const v = SY.anchor('vesicle', V); F.callout(ctx, { x: v[0], y: v[1], lx: 40, ly: 628, side: 'right', text: 'neurotransmitters', sub: 'chemical messengers', p: F.seg(t, T.chemical, T.chemical + 0.9), t });
    const c = SY.anchor('cleft', V); F.callout(ctx, { x: c[0], y: c[1], lx: 700, ly: 610, side: 'right', text: 'synaptic cleft', sub: 'a gap of 20–40 nm', p: F.seg(t, T.gapS, T.gapS + 0.9), t, color: C.tealLt });
    const r = SY.anchor('receptor', V); F.callout(ctx, { x: r[0], y: r[1], lx: 820, ly: 150, side: 'right', text: 'receptors', sub: 'on the next neuron', p: F.seg(t, T.next - 0.2, T.next + 0.7), t });
  }

  /* ---------- overlays in the brain world ---------- */
  function brainLabels(ctx, t, V) {
    F.label(ctx, 'How a thought travels', 52, 86, F.seg(t, T.title0, T.title0 + 0.8) * (1 - F.seg(t, en('s01') - 0.2, en('s01') + 0.4)), { size: 46 });
    if (t < T.zoom0 + 0.5) {
      const a = F.pt([0.59, 0.16], V);
      F.callout(ctx, { x: a[0], y: a[1], lx: 930, ly: 120, side: 'right', text: 'electrical', sub: 'signals', subP: F.seg(t, T.elec + 0.3, T.elec + 0.9), p: F.seg(t, T.elec, T.elec + 0.9), out: F.seg(t, T.zoom0, T.zoom0 + 0.5), t });
    }
    // s02: about 86 billion neurons
    const cIn = F.seg(t, T.count0, T.count1), cOut = F.seg(t, en('s02') - 0.2, en('s02') + 0.4);
    if (cIn > 0 && cOut < 1) {
      ctx.save(); ctx.globalAlpha = 1 - cOut;
      const e = F.ease.back(F.seg(t, T.count0, T.count0 + 0.5), 1.4);
      ctx.fillStyle = F.rgba(C.ink, 0.6 * e); ctx.beginPath(); F.rrect(ctx, 640 - 330, 18, 660, 84, 42); ctx.fill();
      F.text(ctx, '≈ ' + F.count(86e9, cIn), 640 - 18, 78, { size: 52, align: 'right', color: C.amberCore, alpha: F.clamp(e) });
      F.text(ctx, 'neurons', 640 + 2, 76, { size: 42, align: 'left', alpha: F.clamp(e) * F.seg(t, T.count0 + 0.4, T.count0 + 0.9) });
      ctx.restore();
    }
    // s02: the cascades, each named by its word
    for (const c of CASC) {
      const p = EX.network.startPoint(NET, c, V), pin = F.seg(t, c.wt - 0.05, c.wt + 0.45), po = F.seg(t, en('s02'), en('s02') + 0.5);
      if (pin > 0 && po < 1) F.chip(ctx, c.word, p[0], p[1] - 62, pin, { out: po });
    }
    // s03: prefrontal and orbitofrontal (labels on the left; the head is on the right)
    const outA = F.seg(t, T.atBack, T.atBack + 0.6);
    if (t > T.pfc - 0.1 && outA < 1) {
      const a = B.anchor('pfc', V); F.callout(ctx, { x: a[0], y: a[1], lx: 56, ly: 128, side: 'right', text: 'prefrontal cortex', sub: 'plans and decides', subP: F.seg(t, T.plans, T.plans + 0.6), p: F.seg(t, T.pfc, T.pfc + 0.9), out: outA, t });
    }
    if (t > T.ofc - 0.1 && outA < 1) {
      const b = B.anchor('ofc', V); F.callout(ctx, { x: b[0], y: b[1], lx: 56, ly: 470, side: 'right', text: 'orbitofrontal cortex', sub: 'weighs reward', subP: F.seg(t, T.weighs, T.weighs + 0.6), p: F.seg(t, T.ofc, T.ofc + 0.9), out: outA, t, color: C.coral });
    }
    if (t > T.forehead - 0.6 && t < T.forehead + 1.6) { const f = B.anchor('forehead', V); F.chip(ctx, 'forehead', f[0] - 120, f[1] - 70, F.seg(t, T.behind, T.behind + 0.5), { out: F.seg(t, T.pfc + 0.4, T.pfc + 0.9), color: C.tealLt, size: 36 }); }
    if (t > T.eyes - 0.6 && t < T.eyes + 1.6) { const e = B.anchor('eye', V); F.chip(ctx, 'eye', e[0] - 110, e[1] + 50, F.seg(t, T.above, T.above + 0.5), { out: F.seg(t, T.ofc + 0.4, T.ofc + 0.9), color: C.tealLt, size: 36 }); }
    // s04: occipital lobe (labels on the right; the head is on the left)
    const outO = F.seg(t, T.deep, T.deep + 0.6);
    if (t > T.occ - 0.1 && outO < 1) {
      const o = B.anchor('occipital', V); F.callout(ctx, { x: o[0], y: o[1], lx: 870, ly: 190, side: 'right', text: 'occipital lobe', sub: 'turns signals into sight', subP: F.seg(t, T.sight - 0.4, T.sight + 0.3), p: F.seg(t, T.occ, T.occ + 0.9), out: outO, t, subSize: 36 });
    }
    const outD = F.seg(t, T.dive0 - 0.5, T.dive0);
    if (t > T.hippo - 0.1 && outD < 1) {
      const h = B.anchor('hippocampus', V); F.callout(ctx, { x: h[0], y: h[1], lx: 860, ly: 470, side: 'right', text: 'hippocampus', sub: 'forms new memories', subP: F.seg(t, T.memories, T.memories + 0.6), p: F.seg(t, T.hippo, T.hippo + 0.9), out: outD, t });
    }
    if (t > T.amyg - 0.1 && outD < 1) {
      const a = B.anchor('amygdala', V); F.callout(ctx, { x: a[0], y: a[1], lx: 60, ly: 600, side: 'right', text: 'amygdala', sub: 'flags danger', subP: F.seg(t, T.danger, T.danger + 0.5), p: F.seg(t, T.amyg, T.amyg + 0.9), out: outD, t, color: C.coral });
    }
    if (t > T.deep - 0.2 && t < T.inside + 1.0) F.chip(ctx, 'deep inside', 640, 650, F.seg(t, T.deep - 0.1, T.deep + 0.4), { out: F.seg(t, T.inside + 0.4, T.inside + 1.0), color: C.tealLt, size: 38 });
  }

  /* ---------- the film ---------- */
  function draw(ctx, t) {
    const sec = t < T.dive[0] ? 'brain' : t < T.dive[1] ? 'dive' : t < T.synZoom[0] ? 'neuron' : t < T.synZoom[1] ? 'dive2' : 'synapse';
    const camB = camOf(t, KEYS);
    const GROUND = { motes: { n: 70, seed: 11, dx: -camOf(Math.min(t, T.dive[0]), KEYS).cx * 40 }, pool: 0.45 };   // the same ground in every level, so a lens never swaps the motes
    F.ground(ctx, W, H, t, GROUND);
    if (sec === 'brain') {
      brainWorld(ctx, t, camB);
      brainLabels(ctx, t, camB);
    } else if (sec === 'dive') {
      const focus = [0.50, 0.60];
      EX.zoom.portal(ctx, W, H, F.seg(t, T.dive[0], T.dive[1]), {
        V0: camOf(T.dive[0], KEYS), V1: F.view(focus[0], focus[1], 9000), focusWorld: focus,
        outer: (c, V) => {
          brainWorld(c, t, V);
          const a = F.seg(Math.log(V.s), Math.log(1400), Math.log(4200));
          if (a > 0) EX.network.draw(c, V, TISSUE, { t, alpha: a, cascades: [{ at: [0.5, 0.6], t0: T.dive[0] + 0.55, speed: 0.022, depth: 6 }] });
        }, U0: F.view(200, 0, 0.1), U1: U1, inner: (c, V) => { F.ground(c, W, H, t, GROUND); neuronWorld(c, t, V); },
      });
      F.chip(ctx, 'one neuron', 640, 64, F.seg(t, T.dive[1] - 0.6, T.dive[1]), { color: C.tealLt });
    } else if (sec === 'neuron') {
      const V = camN(t);
      neuronWorld(ctx, t, V);
      F.chip(ctx, 'one neuron', 640, 64, 1, { out: F.seg(t, T.dendrites - 0.2, T.dendrites + 0.3), color: C.tealLt });
      neuronLabels(ctx, t, V);
    } else if (sec === 'dive2') {
      const V0 = camN(T.synZoom[0]), b = NR.N.BOUTONS[1], focus = [b[0] + 24, b[1]];
      EX.zoom.portal(ctx, W, H, F.seg(t, T.synZoom[0], T.synZoom[1]), {
        V0, V1: F.view(focus[0], focus[1], 60), focusWorld: focus,
        outer: (c, V) => neuronWorld(c, t, V), U0: S0, U1: S1, inner: (c, V) => { F.ground(c, W, H, t, GROUND); synapseWorld(c, t, V); },
      });
    } else {
      synapseWorld(ctx, t, S1);
      synapseLabels(ctx, t, S1);
    }
    F.vignette(ctx, W, H, 0.5);
  }

  /* ---------- cues for the sound lab ---------- */
  cue(T.head0 + 0.2, 'pop', 's01'); cue(T.brain0 + 0.3, 'pop', 's01'); cue(T.sparks0 + 0.4, 'pulse', 's01'); cue(T.elec + 0.25, 'click', 's01');
  cue(T.zoom0, 'whoosh', 's02'); cue(T.count0 + 0.2, 'click', 's02'); cue(T.net0, 'pop', 's02');
  for (const c of CASC) cue(c.t0, 'pulse', 's02');
  cue(T.back0, 'whoosh', 's03');
  for (let i = 0; i < 4; i++) cue(F.lerp(T.reg0 + 0.25, T.reg1 - 0.15, i / 3) - 0.2, 'pop', 's03');
  cue(T.pfc + 0.25, 'click', 's03'); cue(T.ofc + 0.25, 'click', 's03');
  cue(T.atBack, 'whoosh', 's04'); cue(T.occ + 0.25, 'click', 's04'); cue(T.sight, 'pulse', 's04'); cue(T.deep, 'whoosh', 's04');
  cue(T.hippo + 0.25, 'click', 's04'); cue(T.amyg + 0.25, 'click', 's04'); cue(T.danger, 'pulse', 's04');
  cue(T.dive[0], 'whoosh', 's05'); cue(T.dendrites + 0.25, 'click', 's05');
  for (const i of NEU.inputs) cue(i.t0 + i.dur, 'pop', 's05');
  cue(T.fire, 'pulse', 's05');
  for (let j = 1; j < NR.N.SITES.length; j++) { const tj = NR.siteT(NEU, j); cue(tj, 'pulse', TL.sentenceAt(tj)); }
  cue(T.axon + 0.25, 'click', 's06'); cue(T.gap + 0.25, 'click', 's06'); cue(T.myelin + 0.25, 'click', 's06');
  cue(T.synZoom[0], 'whoosh', 's07');
  for (let vi = 0; vi < 4; vi++) cue(SY.fuseT(SYN, vi), 'pop', 's07');
  cue(T.chemical + 0.25, 'click', 's07'); cue(T.gapS + 0.25, 'click', 's07'); cue(SY.firstBind(SYN), 'pulse', 's07'); cue(T.next + 0.05, 'click', 's07');

  window.SCENE = {
    explain: true, name: 'explain-neuro-intro', fps: 24, duration: TL.total,
    timeline: TL, beats: T,
    cues: () => cue.list(),
    info: () => ({ source: TL.source, total: TL.total, spans: TL.spans, dt: DT, synapseSpeed: SYN.speed }),
    draw,
  };
})();
