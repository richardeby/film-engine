/* scenes/enginefilm/beat4-clip.js [enginefilm-lab, result beat, 2026-12-02, v3 "the player"]: the quantum gravity film
   (qgravity-lab, scenes/explain-qgravity.js, 640.195 s = 10:40) as the result beat's player shows it.
   The result builder owns this file and beat4-result.js. It loads just before beat4-result.js.

   Two things, both drawn by that film's own shot code, redrawn in look B:
   - THE OPENING, at real speed: its 'opening-ball' shot for its film time 0.5-6.1 s. "Why does a dropped ball fall?"
     (c1q): the ball falls to the Earth; "Isaac Newton's answer: the Earth pulls on it." (c1n01): the pull arrow
     rises on "pulls". clip.opening(ctx, tq) draws its frame at film time tq.
   - ELEVEN MOMENTS from across the whole film, for the race to 10:40 (clip.moments, in film order): each is that
     film's frame at its time tq (a keyframe of qgravity-lab/explain/qgravity/keyframes.json, but the last: 636.5 s,
     the closing image before the title), drawn by its own shot.

   Adapted only where it must be:
   - timing: the sentence spans these shots read, copied from qgravity-lab/explain/qgravity/timing.json, with their
     words from script.json; word times are computed exactly as EXPLAIN.timeline does (qgravity-lab explain/film.js);
   - the qgravity pack's pieces this lab lacks, kept private (never registered in EXPLAIN): qgravityObjects (modes
     drop, ball, hawking), gravityBlowUp and jitterScale, from qgravity-lab explain/pieces/qgravity/ (_helpers.js,
     objects.js, gravity-blow-up.js, jitter-scale.js). Their annotation titles and notes are skipped (labels: false,
     as in the film). The correction value is skipped while its alpha is 0 (BLUEPRINT.drawOn would record that
     invisible box as line art);
   - parts offsets (dx) are scaled with the plane, since the parts system moves parts in device pixels;
   - fills look B would lose on cream go in as colours it keeps: white-hot cores as amber, and the black holes' dark
     discs (C.ink, the film's black) as a deep violet the skin keeps dark;
   - the old look: the navy ground is one flat fill of its own colour, which the kit's skin turns cream; no motes,
     no vignette, no glows (the kit drops them). Every frame goes through BLUEPRINT.skin, or is recorded by
     BLUEPRINT.drawOn ({skin: false} not needed: the recorder maps the colours itself).
   None of these seconds is inside one of the film's shot transitions, so every frame here can be recorded by drawOn.
   It sets nothing global but ENGINEFILM.clip (never window.SCENE). Pure function of t; no clocks, no state. */
(function () {
  'use strict';
  const EF = window.ENGINEFILM = window.ENGINEFILM || { beats: {} };
  const EX = window.EXPLAIN, F = window.FLAT, P = EX.parts;
  const C = F.C, V = { ox: 0, oy: 0, s: 1 };

  /* ---------- 1. the quantum gravity film's timeline, for the sentences these shots read ---------- */
  const SENT = {   // timing.json spans (s) and script.json words
    c1q: { span: [1.0, 2.705], text: 'Why does a dropped ball fall?' },
    c1n01: { span: [3.105, 5.79], text: 'Isaac Newton\'s answer: the Earth pulls on it.' },
    c1n02: { span: [6.19, 10.675], text: 'Albert Einstein\'s answer, two centuries later: nothing pulls on it at all.' },
    c1n03: { span: [11.075, 17.33], text: 'The ball moves as straight as it can through space and time, and the Earth\'s mass has curved space and time around it.' },
    c1n05: { span: [19.725, 24.82], text: 'Einstein\'s works better, and it has passed every test we\'ve thrown at it for a hundred years.' },
    c2n04: { span: [57.165, 62.37], text: 'With that one rule he explained falling apples, the tides and the orbits of the planets.' },
    c2n05: { span: [63.17, 64.685], text: 'It worked almost perfectly.' },
    c2n16: { span: [127.065, 130.97], text: 'Massive objects whirling around each other should shake spacetime itself.' },
    c2n17: { span: [131.37, 138.915], text: 'In twenty fifteen, the LIGO detectors caught those ripples from two black holes merging one point three billion light-years away.' },
    c3n10: { span: [218.675, 225.37], text: 'Send electrons one at a time toward two slits, and they build an interference pattern, as if each went through both.' },
    c4n13: { span: [315.36, 322.595], text: 'But push to higher energies and the sums return infinities that can\'t be removed, though for the other three forces they can.' },
    c5n02: { span: [383.955, 385.58], text: 'The most studied is string theory.' },
    c5n08: { span: [420.855, 428.44], text: 'Space is woven from a network of links, and areas and volumes come in smallest possible steps, like the rungs of a ladder.' },
    c7n11: { span: [584.815, 588.29], text: 'Some physicists ask whether gravity needs to be quantum at all.' },
    c7n12: { span: [588.69, 595.545], text: 'Jonathan Oppenheim\'s theory, published in twenty twenty-three, keeps spacetime classical but lets it jitter at random.' },
    c7n13: { span: [595.945, 600.59], text: 'If he\'s right, a precise enough scale would show a mass\'s weight wobbling very slightly.' },
    c7n14: { span: [600.99, 608.725], text: 'And the size of that wobble is tied to how fast quantum superpositions fall apart, which gives experiments a way to corner the idea.' },
    c7n15: { span: [609.525, 611.18], text: 'Black holes hold a third clue.' },
    c7n16: { span: [611.58, 617.385], text: 'In nineteen seventy-four, Stephen Hawking showed they should glow very faintly and slowly evaporate.' },
    c7n17: { span: [617.785, 623.82], text: 'That raises a puzzle about what happens to everything that fell in, and answering it needs quantum gravity.' },
    c7n18: { span: [624.82, 626.175], text: 'So here\'s where it stands.' },
    c7n19: { span: [626.575, 631.53], text: 'Regular gravity is Einstein\'s curved spacetime, and it works everywhere we\'ve looked.' },
    c7n20: { span: [631.93, 638.995], text: 'Quantum gravity is the hunt for what that spacetime is made of, and it\'s one of the biggest open questions in physics.' },
  };
  const LENGTH = 638.995 + 1.2;   // timing.json total plus the scene's 1.2 s tail: 640.195 s, 10:40
  const norm = (w) => w.toLowerCase().replace(/[^a-z0-9-]/g, '');
  const weight = (w) => { let k = norm(w).length + 1; if (/[,;:]$/.test(w)) k += 3; if (/[.!?]$/.test(w)) k += 5; return k; };
  const WORDS = {};
  for (const id in SENT) {
    const w = SENT[id].text.trim().split(/\s+/), wt = w.map(weight), cum = [0];
    for (let i = 0; i < wt.length; i++) cum.push(cum[i] + wt[i]);
    WORDS[id] = { n: w.map(norm), wt, cum, sum: cum[cum.length - 1] };
  }
  const find = (id, word) => {
    const s = WORDS[id];
    if (typeof word === 'number') return Math.max(0, Math.min(s.n.length - 1, word));
    const [stem, nth] = String(word).split('#'); let k = +(nth || 1);
    for (let i = 0; i < s.n.length; i++) if (s.n[i].startsWith(norm(stem)) && --k === 0) return i;
    throw new Error('beat4-clip: no word "' + word + '" in ' + id);
  };
  const at = (id, word, f = 0) => { const s = WORDS[id], i = find(id, word), u = (s.cum[i] + F.clamp(f) * s.wt[i]) / s.sum; return SENT[id].span[0] + u * (SENT[id].span[1] - SENT[id].span[0]); };
  const T = {};
  for (const id in SENT) T[id] = at(id, 0);

  /* ---------- 2. the qgravity pack, private (qgravity-lab explain/pieces/qgravity) ---------- */
  const K = {};   // _helpers.js
  K.num = (n, d = 0) => Number.isFinite(n) ? n : d;
  K.unit = (n, d = 1) => F.clamp(K.num(n, d));
  K.stage = (ctx, V = {}, o = {}, fn) => {
    const s = { ...o, p: K.unit(o.p), t: K.num(o.t), labels: o.labels !== false, hot: 0 };
    ctx.save();
    try {
      ctx.translate(K.num(V.ox), K.num(V.oy));
      const z = K.num(V.s, 1); ctx.scale(z, z);
      ctx.globalAlpha *= K.unit(o.alpha); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      fn(s);
    } finally { ctx.restore(); }
  };
  K.part = (ctx, s, id, kind, fn) => P.part(ctx, id, kind, () => {
    const h = typeof s.highlight === 'string' ? +(s.highlight === id) :
      typeof s.highlight === 'number' ? s.highlight : (s.highlight && s.highlight[id]) || s.hot || 0;
    fn({ ...s, p: K.unit(P.progress(s.p)), hot: K.unit(P.hot(id, h), 0) });
  });
  K.paint = (ctx, s, fn) => {
    if (s.p <= 0) return;
    ctx.save(); try { ctx.globalAlpha *= F.smooth(s.p); fn(); } finally { ctx.restore(); }
  };
  K.col = (s, col) => F.mixHex(col, C.coral, s.hot);
  K.line = (ctx, s, pts, col = C.tealLt, width = 3, dash = []) => K.paint(ctx, s, () => {
    ctx.strokeStyle = K.col(s, col); ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, pts); ctx.stroke();
  });
  K.disc = (ctx, s, x, y, r, col = C.amber, stroke) => K.paint(ctx, s, () => {
    ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, F.TAU);
    ctx.fillStyle = K.col(s, col); ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.stroke(); }
  });
  K.box = (ctx, s, x, y, w, h, col = C.indigo) => K.paint(ctx, s, () => {
    ctx.fillStyle = col; ctx.beginPath(); F.rrect(ctx, x, y, w, h, 16); ctx.fill();
    if (s.hot) { ctx.strokeStyle = F.rgba(C.coral, s.hot); ctx.lineWidth = 3; ctx.stroke(); }
  });
  K.arrow = (ctx, s, pts, col = C.tealLt, width = 4) => K.paint(ctx, s, () =>
    F.arrow(ctx, pts, 1, { color: K.col(s, col), width, smooth: false, head: 15 }));
  K.text = (ctx, s, id, text, x, y, opt = {}) => K.part(ctx, s, id, opt.kind || 'label', (q) => {
    if (opt.annotation && !q.labels) return;
    K.paint(ctx, q, () => F.text(ctx, String(text), x, y, { size: Math.max(36, opt.size || 36), weight: opt.weight || 600, color: opt.color || C.text, align: opt.align || 'left' }));
  });
  // [adapted] title and note are annotations, and the film draws with labels: false: they draw nothing here
  K.title = () => {};
  K.note = () => {};

  /* objects.js: modes 'drop', 'ball' and 'hawking' (the ones these seconds use) */
  function objectsDraw(ctx, V, o = {}) {
    K.stage(ctx, V, o, (s) => {
      const mode = o.mode || 'drop', phase = K.unit(o.phase, 0);
      if (mode === 'hawking') {
        const r = 100 - 48 * phase;
        K.part(ctx, s, 'radiation', 'region', (q) => K.paint(ctx, q, () => {
          F.glow(ctx, 640, 350, r + 62, C.tealLt, 0.15 + 0.04 * phase);
          for (let j = 0; j < 12; j++) {
            const a = j * F.TAU / 12, rr = r + 26 + 10 * Math.sin(s.t * 0.5 + j);
            K.line(ctx, q, [[640 + Math.cos(a) * rr, 350 + Math.sin(a) * rr], [640 + Math.cos(a) * (rr + 17), 350 + Math.sin(a) * (rr + 17)]], C.tealLt, 2);
          }
        }));
        K.part(ctx, s, 'horizon', 'region', (q) => K.disc(ctx, q, 640, 350, r, C.ink, C.tealLt));
        return;
      }
      const x = K.num(o.x, 640), y = K.num(o.y, 140 + (o.object === 'apple' ? 400 : 392) * phase * phase), r = K.num(o.r, 24);
      if (o.track) K.part(ctx, s, 'path', 'edge', (q) => K.arrow(ctx, q, F.sample([[150, 240], [355, 250], [535, 280], [740, 345], [1080, 500]], false, 16), C.tealLt, 4));
      if (mode === 'drop' && o.earth !== false) K.part(ctx, s, 'earth', 'region', (q) => {
        K.disc(ctx, q, 640, 850, 290, C.blue); K.line(ctx, q, [[430, 630], [500, 594], [573, 598], [600, 627], [710, 618], [785, 653]], C.teal, 22);
      });
      if (mode === 'drop') K.part(ctx, s, 'pull', 'edge', (q) => {
        // [adapted] the arrow only when it shows (an alpha-0 paint would still be recorded by drawOn), and drawn
        // 11 px wide with a 28 px head instead of 6 and 15: at the player's scale (0.66) the film's arrow is a hairline
        if (K.unit(o.pull, 0) <= 0) return;
        ctx.save(); try {
          ctx.globalAlpha *= K.unit(o.pull, 0);
          const dy = 850 - y, u = dy > 0 ? F.clamp((690 - y) / dy) : 1;
          K.paint(ctx, q, () => F.arrow(ctx, [[x, y], [x + (640 - x) * u, y + dy * u]], 1, { color: K.col(q, C.coral), width: 11, smooth: false, head: 28 }));
        } finally { ctx.restore(); }
      });
      K.part(ctx, s, 'ball', 'region', (q) => {
        K.disc(ctx, q, x, y, r, C.amber, C.amberCore); K.line(ctx, q, [[x - r * 0.4, y - r * 0.5], [x + r * 0.15, y - r * 0.65]], C.amberCore, 3);
      });
      // [adapted] the correction value only when it shows
      if (K.unit(o.correction, 0) > 0) K.part(ctx, s, 'value', 'group', (q) => {
        ctx.save(); try {
          ctx.globalAlpha *= K.unit(o.correction, 0);
          K.box(ctx, q, 810, 550, 350, 95, C.indigo); K.text(ctx, q, 'correction', '1 in 10⁷⁰', 985, 613, { size: 48, align: 'center', color: C.amberCore });
        } finally { ctx.restore(); }
      });
    });
  }
  /* gravity-blow-up.js */
  const height = (u) => 8 + 600 * Math.pow(F.clamp((u - 0.36) / 0.64), 5);
  function blowUpDraw(ctx, V, o = {}) {
    K.stage(ctx, V, o, (s) => {
      const energy = K.unit(o.energy, 1), x = (u) => 155 + 920 * u, y = (u) => 540 - height(u);
      K.part(ctx, s, 'axes', 'axis', (q) => {
        K.arrow(ctx, q, [[155, 550], [155, 170]], C.blueLt, 3);
        K.arrow(ctx, q, [[155, 550], [1150, 550]], C.blueLt, 3);
      });
      K.part(ctx, s, 'planck', 'edge', (q) => K.line(ctx, q, [[1075, 210], [1075, 550]], C.blueLt, 3, [10, 10]));
      K.part(ctx, s, 'curve', 'edge', (q) => {
        const end = Math.min(energy, 0.94);
        K.line(ctx, q, Array.from({ length: 151 }, (_, i) => [x(i / 150 * end), Math.max(180, y(i / 150 * end))]), C.amber, 6);
        if (energy > 0.94) K.arrow(ctx, q, [[x(0.925), y(0.925)], [x(0.96), 164]], C.amber, 6);
      });
      K.part(ctx, s, 'cursor', 'mark', (q) => K.disc(ctx, q, x(Math.min(energy, 0.94)), Math.max(180, y(Math.min(energy, 0.94))), 9, C.amberCore));
    });
  }
  /* jitter-scale.js */
  function jitterSamples(seed = 2023) { const r = F.rng(Math.trunc(K.num(seed, 2023))); return Array.from({ length: 97 }, () => r() * 2 - 1); }
  function jitterDraw(ctx, V, o = {}) {
    K.stage(ctx, V, o, (s) => {
      const wobble = K.unit(o.wobble, 1), trace = K.unit(o.trace, 1);
      const phase = Number.isFinite(o.trace) ? trace : F.mod(s.t / 20, 1);
      const data = jitterSamples(o.seed), value = (u) => { const v = F.clamp(u) * 96, i = Math.min(95, Math.floor(v)); return F.lerp(data[i], data[i + 1], F.smooth(v - i)); };
      K.part(ctx, s, 'instrument', 'group', (q) => {
        K.part(ctx, q, 'body', 'region', (r) => { K.box(ctx, r, 75, 355, 340, 190, C.indigo); K.line(ctx, r, [[95, 355], [395, 355]], C.tealLt, 6); });
        K.part(ctx, q, 'mass', 'region', (r) => { K.box(ctx, r, 189, 274, 110, 81, C.tealDk); K.disc(ctx, r, 244, 274, 20, C.tealLt); });
      });
      K.part(ctx, s, 'axes', 'axis', (q) => {
        K.arrow(ctx, q, [[520, 530], [1190, 530]], C.blueLt, 3);
        K.arrow(ctx, q, [[520, 530], [520, 210]], C.blueLt, 3);
      });
      K.part(ctx, s, 'clean', 'edge', (q) => K.line(ctx, q, [[540, 350], [1160, 350]], C.tealLt, 3, [12, 9]));
      K.part(ctx, s, 'noisy', 'edge', (q) => {
        const pts = Array.from({ length: 385 }, (_, i) => { const u = i / 384 * trace; return [540 + 620 * u, 350 + 20 * wobble * value(u)]; });
        K.line(ctx, q, pts, C.amber, 4);
      });
      K.part(ctx, s, 'cursor', 'mark', (q) => K.disc(ctx, q, 540 + 620 * phase, 350 + 20 * wobble * value(phase), 6, C.amberCore));
    });
  }
  const PIECES = {
    qgravityObjects: P.attach({ draw: objectsDraw }, 'qgravityObjects'),   // parts-aware, but private
    gravityBlowUp: P.attach({ draw: blowUpDraw }, 'gravityBlowUp'),
    jitterScale: P.attach({ draw: jitterDraw }, 'jitterScale'),
  };
  const piece = (name) => PIECES[name] || EX[name];

  /* ---------- 3. the scene's shots, verbatim but for the lookups ---------- */
  const ramp = (t, a, b) => F.smooth(F.seg(t, a, b));
  const rise = (t, a, d = 0.8) => ramp(t, a, a + d);
  const pulse = (t, a, d = 2) => (t < a ? 0 : Math.sin(Math.PI * F.clamp((t - a) / d)) ** 2);
  const paint = (ctx, name, t, o = {}, v = V) => piece(name).draw(ctx, v, { p: 1, t, ...o, labels: false });
  /* [adapted] parts move in device pixels: scale a part's offset with the plane (1 in the film, the screen's scale here) */
  const zoomOf = (ctx) => { const m = ctx.getTransform(); return Math.hypot(m.a, m.b) || 1; };
  /* [adapted] the fills look B would lose on cream: white-hot cores (the skin makes them paper white) go in as amber,
     the film's black (C.ink: the black holes, which the skin makes cream) as a deep violet it keeps dark */
  const RECOLOR = { [C.amberCore]: C.amber, [C.ink]: '#3b2a66' };
  const recolor = (ctx) => new Proxy(ctx, {
    get: (c, k) => c[k],
    set: (c, k, v) => { c[k] = k === 'fillStyle' && typeof v === 'string' && RECOLOR[v] ? RECOLOR[v] : v; return true; },
  });
  function emphasize(ctx, name, t, o, weights, ids = Object.keys(weights)) {
    const amount = Math.max(0, ...Object.values(weights)), parts = { ...o.parts };
    for (const id of ids) parts[id] = { ...parts[id], alpha: 1 - 0.65 * (amount - (weights[id] || 0)) };
    const state = { p: 1, t, ...o, highlight: 0, parts, labels: false };
    paint(ctx, name, t, state);
    if (amount > 0) {
      const bounds = EX.parts.list(name, V, state);
      for (const [id, wgt] of Object.entries(weights)) if (wgt > 0) {
        const b = bounds.find((part) => part.id === id).box;
        ctx.save(); try {
          ctx.globalAlpha *= wgt; ctx.strokeStyle = C.tealLt; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
          ctx.strokeRect(b.x - 3, b.y - 3, b.w + 6, b.h + 6);
        } finally { ctx.restore(); }
      }
    }
    return state;
  }
  // chapter 1: the opening ball (drawn once during the handoff, not duplicated by a dissolve)
  const drop = at('c1q', 'dropped'), fall = at('c1q', 'fall', 1), pull = at('c1n01', 'pulls');
  const curve = at('c1n02', 'Einstein'), curveDone = at('c1n03', 'curved', 1), better = at('c1n05', 'better');
  const atEndC1 = at('c1n05', 'years', 1);
  const gridPath = F.poly(F.sample([[150, 240], [355, 250], [535, 280], [740, 345], [1080, 500]], false, 16));
  function openingBall(ctx, t) {
    const q = ramp(t, curve, curveDone), d = ramp(t, drop, fall);
    if (q < 1) paint(ctx, 'qgravityObjects', t, { mode: 'drop', phase: d, pull: rise(t, pull) * (1 - q), except: ['ball'], alpha: 1 - q });
    if (q > 0) {
      paint(ctx, 'spacetime', t * 0.15, { curvature: q, except: ['path'], alpha: q, highlight: { mass: 0.4 * pulse(t, better, 3) } });
      paint(ctx, 'qgravityObjects', t, { mode: 'ball', track: true, only: ['path'], alpha: q });
    }
    const phase = F.lerp(0.15, 0.85, ramp(t, T.c1n03, atEndC1));
    const a = F.at(gridPath, phase);
    paint(ctx, 'qgravityObjects', t, { mode: 'ball', x: F.lerp(640, a[0], q), y: F.lerp(140 + 392 * d * d, a[1], q), r: 24 });
  }
  // chapter 2
  const planets = at('c2n04', 'planets'), merge = at('c2n17', 'merging'), ripples = at('c2n17', 'ripples');
  // chapter 3
  const one = at('c3n10', 'one'), pattern = at('c3n10', 'pattern', 1);
  // chapter 4
  const highEnergy = at('c4n13', 'higher'), infinities = at('c4n13', 'infinities', 1);
  // chapter 5
  const rungs = at('c5n08', 'rungs');
  // chapter 7
  const jitter = at('c7n12', 'jitter'), wobbling = at('c7n13', 'wobbling'), corner = at('c7n14', 'corner');
  const glow = at('c7n16', 'glow'), evaporate = at('c7n16', 'evaporate'), fell = at('c7n17', 'fell');
  const closingCurve = at('c7n19', 'curved'), closingWorks = at('c7n19', 'works'), closingTitle = at('c7n20', 'open');
  function gridBall(ctx, t, { phase = 0.5, curvature = 1, view = V, correction = 0, glow = 0, ballAlpha = 1 } = {}) {
    paint(ctx, 'spacetime', t * 0.15, { curvature, phase, except: ['path'], highlight: { mass: glow } }, view);
    const a = F.at(gridPath, F.clamp(phase));
    paint(ctx, 'qgravityObjects', t, { mode: 'ball', track: true, x: a[0], y: a[1], r: 24, correction, alpha: ballAlpha }, view);
  }
  /* closing-scale-return. [adapted] the scale ladder it rises from (qgravityScale, not ported) has faded out by the
     time drawn here (v = 1), so only the ball and the grid are left: the film's closing image */
  function closingReturn(ctx, t) {
    const v = rise(t, closingCurve, 1.3);
    if (v < 1 || t >= closingTitle) throw new Error('beat4-clip: closing-scale-return is only ported for ' + (closingCurve + 1.3).toFixed(2) + '-' + closingTitle.toFixed(2) + ' s');
    gridBall(ctx, t, { phase: F.lerp(0.1, 0.75, ramp(t, closingCurve, closingWorks + 2.4)) });
  }

  /* the eleven moments, in film order: [shot name, its film time (a keyframe but the last), its draw at t] */
  const MOMENTS = [
    ['cold-early-universe', 30.42, (ctx, t) => paint(ctx, 'cosmicHistory', t * 0.15, { mode: 'early', phase: 0.1, highlight: 'plasma' })],
    ['solar-orbits', 64.17, (ctx, t) => paint(ctx, 'solarSystem', (t - planets) * 0.4, { scale: 'schematic', yearsPerSecond: 0.08, highlight: t >= T.c2n05 ? 'Mercury' : null })],
    ['black-hole-merger', 137.21, (ctx, t) => paint(recolor(ctx), 'blackholesMerger', (t - T.c2n16) * 0.5, { phase: ramp(t, T.c2n16, merge + 1.2), parts: { 'chirp/signal': { p: 0.12 + 0.88 * rise(t, ripples, 3) } } })],
    ['black-hole-shadow', 149.38, (ctx, t) => paint(recolor(ctx), 'blackholesEHT', t * 0.15, { target: 'm87', except: ['explanation'], parts: { observation: { dx: 270 * zoomOf(ctx) } } })],
    ['double-slit', 225.25, (ctx, t) => paint(ctx, 'doubleSlit', t * 0.15, { count: Math.floor(400 * ramp(t, one, pattern) ** 2), seed: 71, distinguishability: 0 })],
    ['corrections-blow-up', 320.04, (ctx, t) => paint(recolor(ctx), 'gravityBlowUp', t, { energy: 0.39 + 0.61 * ramp(t, highEnergy, infinities), highlight: t > infinities ? 'planck' : null })],
    ['open-strings', 392.29, (ctx, t) => paint(ctx, 'stringsModes', (t - T.c5n02) * 0.5, { kind: 'open' })],
    ['spin-network', 428.25, (ctx, t) => emphasize(ctx, 'stringsAlternatives', t * 0.15, { mode: 'loops' }, { area: 0.85 * pulse(t, rungs, 3), volume: 0.85 * pulse(t, rungs, 3) }, ['area', 'volume'])],
    ['jittering-weight', 608.25, (ctx, t) => paint(recolor(ctx), 'jitterScale', (t - T.c7n11) * 0.6, { seed: 2023, wobble: rise(t, jitter, 1.2), trace: ramp(t, T.c7n11, corner), highlight: t > wobbling ? 'noisy' : null })],
    ['hawking-evaporation', 623.25, (ctx, t) => paint(recolor(ctx), 'qgravityObjects', (t - T.c7n15) * 0.5, { mode: 'hawking', phase: ramp(t, evaporate, fell + 1.6), parts: { radiation: { alpha: rise(t, glow, 1.5) } } })],
    ['closing-scale-return (the ball on the grid again)', 636.5, (ctx, t) => closingReturn(ctx, t)],
  ];

  /* ---------- 4. the frame: the scene's draw(), with the look-B ground ---------- */
  const ground = (c) => { c.fillStyle = C.navy; c.fillRect(0, 0, 1280, 720); };   // F.ground's own colour, flat
  const frame = (ctx, t, fn, skin) => { const k = skin ? window.BLUEPRINT.skin(ctx) : ctx; ground(k); fn(k, t); };

  const clip = EF.clip = {};
  clip.length = LENGTH;                                   // the whole film, 640.195 s (10:40)
  clip.open = [0.5, 6.1];                                 // the opening the player plays: c1q and c1n01, before c1n02
  clip.times = { drop, fall, pull, voice: T.c1q };        // its events, in its film time
  /* clip.opening(ctx, tq, {skin: true}): the film's frame at its time tq (0..6.15: the opening-ball shot, before the
     curve), on the 1280x720 plane in ctx's current transform (the caller scales and clips it into the screen).
     skin: false when ctx already re-skins (inside BLUEPRINT.drawOn). */
  clip.opening = (ctx, tq, o = {}) => {
    if (!(tq < curve)) throw new Error('beat4-clip: the opening ends at ' + curve.toFixed(2) + ' s (asked ' + tq + ')');
    frame(ctx, tq, openingBall, o.skin !== false);
  };
  /* clip.moments[i] = {name, tq, draw(ctx, {skin})}: the film's frame at its time tq, same plane */
  clip.moments = MOMENTS.map(([name, tq, fn]) => ({ name, tq, draw: (ctx, o = {}) => frame(ctx, tq, fn, o.skin !== false) }));
})();
