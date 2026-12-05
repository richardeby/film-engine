/* scenes/musicvideo-crowd.js [action-potential-lab, Claude, 2026-12-04]: CROWDS, the demo and review scene of
   scenes/musicvideo/crowd.js (the contract is FIGURE-CROWDS.md). Six crowds, 4 bars each, on the "Action Potential"
   beat grid from hook 1's first downbeat (film time START), each a finished shot with a small label in its corner:
     concert   a concert crowd from behind, facing a lit stage: bounce, hype, crowdjump, crowdwave, phonesway, clap,
               fistpump, each on its own whole-beat shift (the accents stay on the beats); the swayers ripple across
     stadium   a stadium wave: tiered rows clap, bounce and nod; a pulse rolls across them twice and each person blends
               into cheer (arms up, a hop) as it passes
     street    a street at dusk: lanes both ways at their own speeds (walk, walking while texting, run, tiptoe, sneak),
               wrapping round past the frame; people standing on their phones by the wall
     queue     a queue: waiting its own way (shiftweight, idle, texting, lookaround, sigh); the front person walks off and
               the line shuffles up one place, a ripple from the front
     gym       a grid of stations: squat, pushup, jumpingjacks, curls, lunge, plank, jabcross, each turned to its best
               view, each on its mat
     party     milling about: conversation circles (talkhands, laugh, nodyes, shrug, drinkcoffee), pairs shaking hands,
               high-fiving and hugging (FIGURE.drawPair), people walking through
   index.html?scene=musicvideo-crowd                   all six (24 bars, about 42 s)
   index.html?scene=musicvideo-crowd&scenario=street   one alone (4 bars)
     &labels=0  no labels;  &debug=1  bones;  &lod=N  the far look below N px tall (0: every figure in full detail)
   Everything is a pure function of the frame (FIGURE's rules). SCENE.info().test.from = START, so scripts/musicvideo/stills_at.py
   and scripts/musicvideo/check_frames.py take film times. Test hooks (they never change a frame): SCENE.bench(name, frame, lod)
   draws only that frame's crowd (for timing); SCENE.check(name, step) runs FIGURE.crowdCheck over a scenario's 4 bars. */
(function () {
  'use strict';
  const q = new URLSearchParams(location.search);
  const ONLY = q.get('scenario'), DEBUG = q.get('debug') === '1', LABELS = q.get('labels') !== '0';
  const LODQ = q.get('lod') !== null ? +q.get('lod') : null;
  const FPS = 24, W = 1280, H = 720, START = 363 / 24, BARS = 4;
  const ORDER = ['concert', 'stadium', 'street', 'queue', 'gym', 'party'];
  window.AP_DEFER_SCENE = true;
  const load = (src) => new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = src; s.onload = () => ok(); s.onerror = () => no(new Error('musicvideo-crowd: could not load ' + src));
    document.body.appendChild(s);
  });
  let PROG = null;
  const K = () => window.AP.kit;
  const TAU = Math.PI * 2;
  const lodOf = (sc) => (LODQ === null ? sc.lod : LODQ);
  const beatIndexAt = (T, t) => { let i = 0; while (i + 1 < T.beats.length && T.beats[i + 1] <= t + 0.02) i++; return i; };
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };

  /* ---------------------------------------------------------------- shared stage pieces (one camera: FIGURE.stageCam) */
  const rgba = (c, a) => K().rgba(c, a);
  /* a polygon on the stage, through the camera */
  function stagePoly(ctx, cam, pts) {
    ctx.beginPath();
    pts.forEach((p, i) => { const s = cam(p); i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]); });
    ctx.closePath();
  }
  function stageLine(ctx, cam, a, b) { const p = cam(a), e = cam(b); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(e[0], e[1]); ctx.stroke(); }
  /* a soft pool of light on the floor at (x, z), radius r (units), additive */
  function pool(ctx, cam, x, z, r, col, a, y = 0) {
    if (a <= 0.003) return;
    const c = cam([x, y, z]), ex = cam([x + r, y, z]), ez = cam([x, y, z + r]);
    const rx = Math.max(2, Math.hypot(ex[0] - c[0], ex[1] - c[1])), ry = Math.max(1.5, Math.abs(ez[1] - c[1]));
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(c[0], c[1]); ctx.scale(1, ry / rx);
    ctx.fillStyle = K().rad(ctx, 0, 0, 0, rx, [[0, rgba(col, a)], [0.45, rgba(col, a * 0.45)], [1, rgba(col, 0)]]);
    ctx.fillRect(-rx, -rx, 2 * rx, 2 * rx); ctx.restore();
  }
  /* a light beam from screen point a toward b, w0 wide at a and w1 at b, fading along it (additive) */
  function beam(ctx, a, b, w0, w1, col, alpha) {
    if (alpha <= 0.003) return;
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = K().lin(ctx, a[0], a[1], b[0], b[1], [[0, rgba(col, alpha)], [0.55, rgba(col, alpha * 0.35)], [1, rgba(col, 0)]]);
    ctx.beginPath(); ctx.moveTo(a[0] + nx * w0, a[1] + ny * w0); ctx.lineTo(b[0] + nx * w1, b[1] + ny * w1);
    ctx.lineTo(b[0] - nx * w1, b[1] - ny * w1); ctx.lineTo(a[0] - nx * w0, a[1] - ny * w0); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  /* the corner label: what the crowd is, how many, what they do (review text in a corner, never on the figures) */
  function label(ctx, sc, n, bar) {
    if (!LABELS) return;
    const BP = window.BLUEPRINT, x = 34, y = H - 58;
    ctx.save();
    ctx.translate(250, H + 30); ctx.scale(1, 0.32);
    ctx.fillStyle = K().rad(ctx, 0, 0, 0, 720, [[0, 'rgba(4,0,14,0.72)'], [0.5, 'rgba(4,0,14,0.42)'], [1, 'rgba(4,0,14,0)']]);
    ctx.fillRect(-720, -720, 1440, 1440);
    ctx.restore();
    ctx.save();
    ctx.shadowColor = 'rgba(4,0,14,0.8)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2;
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = 'rgba(255,255,255,0.94)'; ctx.font = BP.font(22, 800); ctx.fillText(sc.title, x, y);
    ctx.font = BP.font(14, 600); ctx.fillStyle = rgba(sc.accent || '#ffd34d', 0.96); ctx.fillText(n + ' people  ·  ' + sc.what, x, y + 22);
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.font = BP.font(12, 600); ctx.fillText('FIGURE crowds  ·  ' + sc.name + '  ·  bar ' + bar + ' of ' + BARS, x, y + 40);
    ctx.restore();
  }
  /* the bar's beats as four small dots, top right (the downbeat bigger), lit on the beat */
  function beatDots(ctx, b) {
    if (!LABELS) return;
    for (let k = 0; k < 4; k++) {
      const on = k === b.beat.n, r = (k === 0 ? 6 : 4.5) + (on ? 3 * b.beat.kick : 0);
      ctx.fillStyle = on ? K().mix('#ffffff', window.AP.SIGNAL, 0.6) : 'rgba(255,255,255,0.25)';
      ctx.beginPath(); ctx.arc(W - 118 + k * 24, 40, r, 0, TAU); ctx.fill();
    }
  }
  /* a person's look mixed toward a colour by f (haze, shadow): clothes, skin, hair, shoes */
  function tint(F, S, col, f) {
    if (f <= 0.002) return S;
    const m = (c) => F.U.mix(c, col, f);
    return Object.assign(S, { skin: m(S.skin), hair: m(S.hair), shirt: m(S.shirt), pants: m(S.pants), shoes: m(S.shoes) });
  }

  /* ---------------------------------------------------------------- the six crowds */
  const SC = {};
  /* ---- (a) a concert, from behind the crowd: the front rows jump and pump, the middle hypes and sways, the back holds
     phones up, sways and claps; each person on a whole-beat shift of their own, the swayers in step with a ripple
     across. Backlit: rims from the stage, the near rows in shadow, the far rows in the stage's haze */
  SC.concert = {
    pal: 'finalhook', title: 'Concert', accent: '#ff7ae0', lod: 210,
    what: 'bounce · hype · crowdjump · crowdwave · phonesway · clap · fistpump, each on its own beat shift',
    build(F, seg) {
      const P = F.crowdLayout('audience', 21, 84, { cols: 14, gap: 0.56, rowGap: 0.55, z: -3.4, toward: -1, focus: [0, -9], fan: 0.3, jitter: 0.4, turn: 0.18,
        palette: ['#ff4f8a', '#3db8ff', '#ffd34d', '#b05bff', '#3dffb5', '#ff7a3d', '#f2f4ff', '#ff3f6c'] });
      F.crowdMoves(P, (p) => {
        const h = F.U.hash(p.i, 501);
        if (p.row <= 1) return h < 0.4 ? 'crowdjump' : h < 0.7 ? 'hype' : 'fistpump';
        if (p.row <= 3) return h < 0.3 ? 'crowdwave' : h < 0.6 ? 'hype' : h < 0.8 ? 'bounce' : 'fistpump';
        return h < 0.3 ? 'phonesway' : h < 0.55 ? 'crowdwave' : h < 0.78 ? 'fistpump' : h < 0.9 ? 'clap' : 'bounce';
      }, { seed: 3 });
      const sway = P.filter((p) => p.move === 'crowdwave');
      F.crowdMoves(sway, 'crowdwave', { seed: 4, shift: false });
      F.crowdWave(sway, { speed: 4 });
      const relax = F.crowdRelax(P);
      const band = [
        { x: 0, y: 0.55, z: -7.1, face: Math.PI / 2, style: { shirt: '#ffffff', pants: '#16102e', skin: '#8f5a3e', hair: '#120a20', hairStyle: 'crop', shoes: '#ffd34d' } },
        { x: -1.7, y: 0.55, z: -7.5, face: Math.PI / 2 + 0.45, style: { shirt: '#ff3f6c', sleeves: 'long', pants: '#16102e', skin: '#e0a680', hair: '#2a1830', hairStyle: 'long', shoes: '#16102e' } },
        { x: 1.8, y: 0.55, z: -7.5, face: Math.PI / 2 - 0.5, style: { shirt: '#3db8ff', pants: '#16102e', skin: '#c98a6a', hair: '#e8c27a', hairStyle: 'short', shoes: '#16102e' } },
      ];
      band.forEach((p, i) => { p.i = 1000 + i; p.seed = 7 + i; });
      F.crowdMoves([band[0]], 'micrap', { seed: 9, shift: false, humanize: 0 });
      F.crowdMoves([band[1], band[2]], 'guitar', { seed: 9, shift: false, humanize: 0 });
      return { people: P, band, relax };
    },
    cam(rel) {
      const k = smooth(rel / 16);
      return { x: 640 + 14 * Math.sin(TAU * rel / 32), y: 772 - 18 * k, h: 185 + 12 * k, angle: 0.05 * Math.sin(TAU * rel / 40), tilt: 0.47 - 0.025 * k, dist: 9 };
    },
    draw(F, ctx, b, st, rel, cam) {
      const AP = window.AP, pal = AP.PAL.finalhook, kit = K(), hit = b.hit, kick = b.beat.kick, barN = Math.floor(rel / 4);
      const cols = ['#ff4fd8', '#3de0ff', '#ffd34d', '#b05bff'], hue = cols[barN % 4], hue2 = cols[(barN + 1) % 4];
      kit.sky(ctx, pal);
      /* the screen behind the stage: bands of light that slide and flash on the beat */
      const scr = [[-5.6, 0.7, -9.4], [5.6, 0.7, -9.4], [5.6, 3.7, -9.4], [-5.6, 3.7, -9.4]];
      ctx.fillStyle = kit.lin(ctx, 0, cam([0, 3.7, -9.4])[1], 0, cam([0, 0.7, -9.4])[1], [[0, rgba(hue2, 0.45)], [0.5, rgba(pal.deep, 0.92)], [1, rgba(hue, 0.5)]]);
      stagePoly(ctx, cam, scr); ctx.fill();
      ctx.save(); stagePoly(ctx, cam, scr); ctx.clip();
      for (let k = 0; k < 9; k++) {
        const x = -5.6 + ((k * 1.37 + rel * 0.45) % 12.3), a = cam([x, 0.7, -9.4]), c = cam([x + 0.35, 3.7, -9.4]);
        ctx.fillStyle = rgba(k % 2 ? hue : hue2, 0.14 + 0.2 * kick);
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + 24, a[1]); ctx.lineTo(c[0] + 24, c[1]); ctx.lineTo(c[0], c[1]); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      kit.glow(ctx, 640, cam([0, 2.0, -9])[1], 560, hue, 0.36 + 0.3 * hit);
      /* the stage top, the band on it (backlit), its front and its glowing lip */
      ctx.fillStyle = '#100626'; stagePoly(ctx, cam, [[-6.5, 0.55, -9.4], [6.5, 0.55, -9.4], [6.5, 0.55, -6.4], [-6.5, 0.55, -6.4]]); ctx.fill();
      pool(ctx, cam, 0, -7.3, 2.8, hue, 0.5 + 0.3 * kick, 0.55);
      F.drawCrowd(ctx, st.band, b, cam, { look: { rim: '#ffffff', rimA: 1, rimW: 1.6, light: [0, -1], shade: pal.deep }, lod: lodOf(this), debug: DEBUG });
      ctx.fillStyle = '#0a0418'; stagePoly(ctx, cam, [[-6.5, 0.55, -6.4], [6.5, 0.55, -6.4], [6.5, 0, -6.4], [-6.5, 0, -6.4]]); ctx.fill();
      ctx.save(); ctx.strokeStyle = rgba(hue, 0.95); ctx.lineWidth = 3; ctx.shadowColor = hue; ctx.shadowBlur = 18;
      stageLine(ctx, cam, [-6.5, 0.55, -6.4], [6.5, 0.55, -6.4]); ctx.restore();
      /* the floor: dark, the stage's spill of light on it */
      const lip = cam([0, 0, -6.4]);
      ctx.fillStyle = kit.lin(ctx, 0, lip[1], 0, H, [[0, rgba(pal.deep, 0.8)], [1, '#04010c']]);
      stagePoly(ctx, cam, [[-10, 0, -6.4], [10, 0, -6.4], [10, 0, 2.5], [-10, 0, 2.5]]); ctx.fill();
      pool(ctx, cam, 0, -5.4, 3.6, hue, 0.4 + 0.25 * hit);
      /* the lamps above, out of frame, and their beams sweeping the crowd on the bar, flashing on the beat */
      for (let k = 0; k < 7; k++) {
        const lx = -4.8 + k * 1.6, src = cam([lx, 3.6, -7.6]);
        const sw = Math.sin(TAU * (rel / 8 + k * 0.17)) * 3.4, dst = cam([lx * 0.55 + sw, 0, -2.4 + 1.3 * Math.cos(TAU * (rel / 16 + k * 0.11))]);
        const col = k % 2 ? hue : hue2;
        beam(ctx, src, dst, 5, 74, col, 0.12 + 0.16 * kick);
        kit.glow(ctx, src[0], Math.max(4, src[1]), 40, col, 0.7 + 0.25 * kick);
      }
      kit.glow(ctx, 640, cam([0, 0.6, -6.6])[1], 720, pal.glow, 0.15 + 0.22 * hit);
      /* the crowd: backlit; the near rows in shadow, the far rows lit by the stage's haze */
      const res = F.drawCrowd(ctx, st.people, b, cam, {
        look: { rim: F.U.mix(hue, '#ffffff', 0.55), rimA: 1, rimW: 1.5, light: [0, -1], shade: pal.deep }, lod: lodOf(this), debug: DEBUG,
        style: (p, S, v) => { const d = clamp((v.depth - 0.4) / 3); return tint(F, S, F.U.mix(pal.deep, hue, 0.55 * d), 0.5 - 0.12 * d); },
      });
      /* confetti in front */
      kit.field(ctx, { seed: 77, n: 46, t: b.t, x0: 0, y0: -20, w: W, h: H, vx: 14, vy: 46, col: '#ffffff', alpha: 0.5, size: [1, 2.6], wobble: 22 });
      kit.field(ctx, { seed: 78, n: 30, t: b.t, x0: 0, y0: -20, w: W, h: H, vx: -10, vy: 38, col: hue, alpha: 0.7, size: [1.2, 3], wobble: 26 });
      kit.vignette(ctx, 0.42);
      return res;
    },
  };

  /* ---- (b) a stadium wave: tiered rows facing the pitch clap, bounce, nod and stand easy; a pulse rolls across them
     every 8 beats and each person blends into cheer (arms up, a hop) as it reaches them (FIGURE.crowdWave 'pulse') */
  SC.stadium = {
    pal: 'hook3', title: 'Stadium wave', accent: '#7fe0ff', lod: 210,
    what: 'clap · bounce · headnod · idle, blending into cheer as a pulse rolls across the rows (every 8 beats)',
    build(F, seg) {
      const P = F.crowdLayout('stadium', 33, 84, { rows: 6, cols: 14, gap: 0.53, rowDepth: 0.62, rise: 0.3, z: 0.2,
        palette: ['#2f7bff', '#2f7bff', '#f2f4ff', '#ffd34d', '#2f7bff', '#1f4fc4', '#f2f4ff'], pants: ['#1c2a5e', '#23334f', '#2b1d5c'] });
      F.crowdMoves(P, { clap: 4, bounce: 3, headnod: 2, idle: 2 }, { seed: 5 });
      const wave = { mode: 'pulse', speed: 1.5, width: 3, every: 8, at: seg.beat0 + 1, to: { move: 'cheer', opts: { up: 1, hop: 0.75 } } };
      F.crowdWave(P, wave);
      const relax = F.crowdRelax(P);
      return { people: P, relax, wave, from: Math.min(...P.map((p) => p.x)), to: Math.max(...P.map((p) => p.x)) };
    },
    cam(rel) {
      const k = rel / 16;
      return { x: 640 - 24 + 48 * k, y: 690, h: 154, angle: -0.06 + 0.12 * k, tilt: 0.3, dist: 12 };
    },
    draw(F, ctx, b, st, rel, cam) {
      const AP = window.AP, pal = AP.PAL.hook3, kit = K(), hit = b.hit;
      kit.sky(ctx, pal);
      const rows = 6, rd = 0.62, rise = 0.3, z0 = 0.2, x0 = -5.6, x1 = 5.6, zBack = z0 - rows * rd + rd / 2, yTop = rows * rise;
      /* the roof and its floodlights, the back wall of the stand */
      ctx.fillStyle = '#06102c'; stagePoly(ctx, cam, [[x0 - 2, yTop - rise, zBack], [x1 + 2, yTop - rise, zBack], [x1 + 2, yTop + 2.2, zBack], [x0 - 2, yTop + 2.2, zBack]]); ctx.fill();
      const roofY = cam([0, yTop + 2.2, zBack])[1];
      ctx.fillStyle = 'rgba(2,6,22,0.95)'; ctx.fillRect(0, 0, W, Math.max(0, roofY));
      ctx.fillStyle = rgba('#7fe0ff', 0.4); ctx.fillRect(0, roofY - 2, W, 2);
      for (let k = 0; k < 9; k++) { const s = cam([-6 + k * 1.5, yTop + 1.9, zBack + 0.1]); kit.glow(ctx, s[0], s[1], 110, '#cfe6ff', 0.32 + 0.15 * hit); kit.glow(ctx, s[0], s[1], 10, '#ffffff', 0.95); }
      /* the tiers: scenery sorted in with the rows (FIGURE.drawCrowd items), so each row stands in front of the tiers
         behind it and behind the ones in front */
      const items = [];
      for (let r = rows - 1; r >= 0; r--) {
        const zf = z0 - r * rd + rd / 2, zb = zf - rd, y = r * rise;
        items.push({ at: [0, y, zb + 0.02], draw(c, cm) {
          const tone = 0.15 + 0.04 * r;
          c.fillStyle = kit.mix('#0b1c46', '#21468a', tone); stagePoly(c, cm, [[x0, y, zb], [x1, y, zb], [x1, y, zf], [x0, y, zf]]); c.fill();
          c.fillStyle = kit.mix('#060f2c', '#0f2558', tone); stagePoly(c, cm, [[x0, y, zf], [x1, y, zf], [x1, Math.max(0, y - rise), zf], [x0, Math.max(0, y - rise), zf]]); c.fill();
          c.strokeStyle = rgba('#7fe0ff', 0.28); c.lineWidth = 1.5; stageLine(c, cm, [x0, y, zf], [x1, y, zf]);
          for (let s = -5; s <= 5; s++) { c.strokeStyle = 'rgba(160,210,255,0.08)'; stageLine(c, cm, [s, y, zb], [s, y, zf]); }
        } });
      }
      /* a light that travels with the wave: where the pulse peaks now (its lag behind o.at, times its speed) */
      const wv = st.wave, peak = (F.beatPos(b) - wv.at - 0.47 * wv.width), lagNow = peak - wv.every * Math.floor(peak / wv.every), wx = st.from + wv.speed * lagNow;
      if (wx > st.from - 1 && wx < st.to + 1) {
        const c = cam([wx, 0.9, -1.4]), fade = smooth((wx - st.from + 1) / 1.2) * smooth((st.to + 1 - wx) / 1.2);
        ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(c[0], c[1]); ctx.scale(0.55, 1);
        ctx.fillStyle = kit.rad(ctx, 0, 0, 0, 330, [[0, rgba('#7fe0ff', 0.32 * fade)], [0.5, rgba('#2f7bff', 0.14 * fade)], [1, rgba('#2f7bff', 0)]]);
        ctx.fillRect(-330, -330, 660, 660); ctx.restore();
      }
      const res = F.drawCrowd(ctx, st.people, b, cam, {
        look: { rim: '#d8ecff', rimA: 0.9, light: [-0.3, -0.95], shade: pal.deep }, items, lod: lodOf(this), debug: DEBUG,
        style: (p, S, v) => tint(F, S, '#0b2466', clamp((v.depth - 0.2) * 0.07, 0, 0.28)),
      });
      /* the pitch's edge in front, the rail */
      const rail = cam([0, 0, 0.75]);
      ctx.fillStyle = kit.lin(ctx, 0, rail[1], 0, H, [[0, '#0b2a6e'], [1, '#020820']]); ctx.fillRect(0, rail[1], W, H - rail[1]);
      ctx.strokeStyle = rgba('#7fe0ff', 0.5); ctx.lineWidth = 2; stageLine(ctx, cam, [-8, 0, 0.75], [8, 0, 0.75]);
      kit.field(ctx, { seed: 91, n: 30, t: b.t, x0: 0, y0: 0, w: W, h: H * 0.7, vx: 6, vy: -4, col: '#d8ecff', alpha: 0.28, size: [0.8, 1.8], wobble: 12 });
      kit.vignette(ctx, 0.38);
      return res;
    },
  };

  /* ---- (c) a street at dusk: lanes both ways at their own speeds, wrapping round past the frame's edges, so they
     never collide: walkers, walkers texting (an upper body layered on the walk), tiptoe and sneak, a jogger lane; a
     few people by the wall on their phones */
  SC.street = {
    pal: 'verse2', title: 'Street', accent: '#ffcf5a', lod: 100,
    what: 'walk · walking while texting · run · tiptoe · sneak, wrapping at the edges; texting · phonecall · leanwall by the wall',
    build(F, seg) {
      const looks = { palette: ['#ff9a3d', '#7fd8ff', '#ff6b5a', '#ffcf5a', '#a87bff', '#2fd2c4', '#ff7fb0'] };
      const lanes = [
        { z: -1.75, dir: 1, move: 'walk', speed: 0.27, n: 5 },
        { z: -1.2, dir: -1, move: 'walk', speed: 0.3, n: 4, upper: { move: 'texting' } },
        { z: -0.65, dir: 1, move: 'tiptoe', n: 2, size: 0.98 },
        { z: -0.1, dir: -1, move: 'sneak', n: 2, size: 1.0 },
        { z: 0.45, dir: 1, move: 'run', speed: 0.5, n: 3 },
        { z: 1.0, dir: -1, move: 'walk', speed: 0.25, n: 5 },
      ];
      const P = F.crowdLayout('street', 41, 26, Object.assign({ len: 16, lanes, stand: { n: 5, z: -2.45, gap: 1.7, x: 0.3 } }, looks));
      const standers = P.filter((p) => p.standing), walkers = P.filter((p) => !p.standing);
      F.crowdMoves(walkers, 'walk', { seed: 6 });
      F.crowdMoves(standers, (p) => ['texting', 'phonecall', 'leanwall', 'texting', 'phonecall'][p.col % 5], { seed: 7 });
      standers.forEach((p) => { if (p.move === 'leanwall') { p.face = 0; p.z = -2.75 + 0.27; } });
      const relax = F.crowdRelax(P);
      return { people: P, relax };
    },
    cam(rel) {
      const k = rel / 16;
      return { x: 640 + 40 - 80 * k, y: 600, h: 172, angle: 0.0, tilt: 0.22, dist: 10 };
    },
    draw(F, ctx, b, st, rel, cam) {
      const AP = window.AP, pal = AP.PAL.verse2, kit = K(), U = F.U;
      kit.sky(ctx, pal);
      /* the buildings: facades with lit windows and glowing shop fronts */
      const zb = -2.75;
      for (let k = -7; k <= 7; k++) {
        const bx = k * 2.2, hgt = 3.6 + 1.8 * U.hash(k + 20, 3), a = cam([bx - 1.08, 0, zb]), e = cam([bx + 1.08, hgt, zb]);
        if (e[0] < -40 || a[0] > W + 40) continue;
        ctx.fillStyle = kit.mix('#3a1d4a', '#5a2648', U.hash(k + 20, 5)); ctx.fillRect(a[0], e[1], e[0] - a[0], a[1] - e[1]);
        ctx.fillStyle = rgba('#120618', 0.35); ctx.fillRect(e[0] - 8, e[1], 8, a[1] - e[1]);
        const ww = (e[0] - a[0]) / 5;
        for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) {
          const wy = cam([bx, 1.35 + r * 0.62, zb])[1];
          if (wy < e[1] + 10) continue;
          const lit = U.hash(k * 31 + r * 7 + c, 9) < 0.55;
          ctx.fillStyle = lit ? rgba(U.hash(k + r, 2) < 0.5 ? '#ffd28a' : '#ffb36b', 0.8) : 'rgba(30,10,40,0.8)';
          ctx.fillRect(a[0] + ww * (0.55 + c * 1.15), wy, ww * 0.62, (a[1] - e[1]) * 0.08);
        }
        const s0 = cam([bx - 0.85, 0.05, zb]), s1 = cam([bx + 0.85, 1.0, zb]), sc = U.hash(k + 50, 4) < 0.5 ? '#ffcf5a' : '#7fd8ff';
        ctx.fillStyle = rgba(sc, 0.5); ctx.fillRect(s0[0], s1[1], s1[0] - s0[0], s0[1] - s1[1]);
        kit.glow(ctx, (s0[0] + s1[0]) / 2, (s0[1] + s1[1]) / 2, 110, sc, 0.22);
        ctx.fillStyle = rgba(sc, 0.95); ctx.fillRect(s0[0] - 6, s1[1] - 12, s1[0] - s0[0] + 12, 7);
      }
      /* the pavement, its slabs, the kerb and the road */
      ctx.fillStyle = '#4a2a4e'; stagePoly(ctx, cam, [[-13, 0, zb], [13, 0, zb], [13, 0, 1.6], [-13, 0, 1.6]]); ctx.fill();
      ctx.strokeStyle = 'rgba(255,220,200,0.06)'; ctx.lineWidth = 2;
      for (let k = -16; k <= 16; k++) stageLine(ctx, cam, [k * 0.9, 0, zb], [k * 0.9, 0, 1.6]);
      for (let k = 0; k < 5; k++) stageLine(ctx, cam, [-13, 0, zb + 0.9 * k], [13, 0, zb + 0.9 * k]);
      ctx.fillStyle = '#7a4a5e'; stagePoly(ctx, cam, [[-13, 0, 1.6], [13, 0, 1.6], [13, -0.05, 1.68], [-13, -0.05, 1.68]]); ctx.fill();
      ctx.fillStyle = '#24122e'; stagePoly(ctx, cam, [[-13, -0.05, 1.68], [13, -0.05, 1.68], [13, -0.05, 4], [-13, -0.05, 4]]); ctx.fill();
      /* street lamps: warm pools on the pavement */
      for (let k = -3; k <= 3; k++) {
        const lx = k * 4.4 + 1.1, top = cam([lx, 2.8, 1.5]), bot = cam([lx, 0, 1.5]);
        pool(ctx, cam, lx, 0.0, 2.0, '#ffb36b', 0.4);
        ctx.strokeStyle = '#2a1430'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bot[0], bot[1]); ctx.lineTo(top[0], top[1]); ctx.stroke();
        kit.glow(ctx, top[0], top[1], 70, '#ffcf8a', 0.7); kit.glow(ctx, top[0], top[1], 12, '#ffffff', 0.9);
      }
      const res = F.drawCrowd(ctx, st.people, b, cam, {
        look: { rim: '#ffe1b8', rimA: 0.85, shade: pal.deep }, lod: lodOf(this), debug: DEBUG,
        style: (p, S, v) => tint(F, S, '#5a2648', clamp((v.depth + 0.3) * 0.07, 0, 0.28)),
      });
      kit.vignette(ctx, 0.36);
      return res;
    },
  };

  /* ---- (d) a queue to a glowing door: everyone waits their own way; in bar 2 the front person walks off (into FIGURE's
     walk from the stance: FIGURE.walkFrom) and the line shuffles up one place, three steps each, a ripple from the front,
     their upper bodies carrying on (phones stay in hand) */
  SC.queue = {
    pal: 'prehook1', title: 'Queue', accent: '#ffb347', lod: 100,
    what: 'shiftweight · idle · texting · lookaround · sigh; the front walks off, the line steps up once, a ripple',
    build(F, seg) {
      const P = F.crowdLayout('queue', 51, 9, { x: 2.5, z: 0, face: 0, gap: 0.62, wobble: 0.05, turn: 0.25,
        palette: ['#ff7a2f', '#4fb8ff', '#ffb347', '#a87bff', '#2fd2c4', '#ff5f8a'] });
      F.crowdMoves(P, { shiftweight: 2, idle: 1, texting: 2, lookaround: 1, sigh: 1 }, { seed: 11 });
      F.crowdQueue(P, { at: seg.beat0 + 5, gap: 0.62, ripple: 0.5, gone: 64 });
      return { people: P, relax: { moved: 0, worst: 0 } };
    },
    cam(rel) {
      const k = smooth(rel / 16);
      return { x: 430 - 16 * k, y: 600 + 6 * k, h: 204 + 14 * k, angle: 0.72, tilt: 0.22, dist: 8 };
    },
    draw(F, ctx, b, st, rel, cam) {
      const AP = window.AP, pal = AP.PAL.prehook1, kit = K();
      kit.sky(ctx, pal);
      /* the wall behind the line (blank posters), the door at the head of the line, the tiled floor */
      const zw = -0.9;
      ctx.fillStyle = '#2a1648'; stagePoly(ctx, cam, [[-7, 0, zw], [5, 0, zw], [5, 3.4, zw], [-7, 3.4, zw]]); ctx.fill();
      ctx.fillStyle = '#21113c'; stagePoly(ctx, cam, [[-7, 2.7, zw + 0.01], [5, 2.7, zw + 0.01], [5, 3.4, zw + 0.01], [-7, 3.4, zw + 0.01]]); ctx.fill();
      for (let k = 0; k < 4; k++) { const x = -5.6 + k * 1.75; ctx.fillStyle = rgba(k % 2 ? '#4fb8ff' : '#ff7a2f', 0.45); stagePoly(ctx, cam, [[x, 1.0, zw + 0.01], [x + 0.62, 1.0, zw + 0.01], [x + 0.62, 1.85, zw + 0.01], [x, 1.85, zw + 0.01]]); ctx.fill(); }
      const door = [[2.95, 0, zw + 0.01], [3.95, 0, zw + 0.01], [3.95, 2.15, zw + 0.01], [2.95, 2.15, zw + 0.01]];
      ctx.fillStyle = '#4a2a10'; stagePoly(ctx, cam, door.map((p, i) => [p[0] + (i === 0 || i === 3 ? -0.08 : 0.08), p[1] + (i >= 2 ? 0.08 : 0), p[2]])); ctx.fill();
      ctx.fillStyle = '#ffe2b0'; stagePoly(ctx, cam, door); ctx.fill();
      const dc = cam([3.45, 1.1, zw]); kit.glow(ctx, dc[0], dc[1], 300, '#ffb347', 0.55);
      ctx.fillStyle = '#3a2660'; stagePoly(ctx, cam, [[-7, 0, zw], [5, 0, zw], [5, 0, 3], [-7, 0, 3]]); ctx.fill();
      ctx.strokeStyle = 'rgba(255,240,224,0.07)'; ctx.lineWidth = 1.5;
      for (let k = -14; k <= 10; k++) stageLine(ctx, cam, [k * 0.5, 0, zw], [k * 0.5, 0, 3]);
      for (let k = 0; k < 8; k++) stageLine(ctx, cam, [-7, 0, zw + k * 0.5], [5, 0, zw + k * 0.5]);
      pool(ctx, cam, 3.45, -0.2, 1.9, '#ffb347', 0.5);
      const res = F.drawCrowd(ctx, st.people, b, cam, { look: { rim: '#fff0e0', rimA: 0.9, light: [0.7, -0.7], shade: pal.deep }, lod: lodOf(this), debug: DEBUG,
        style: (p, S, v) => tint(F, S, '#2a1648', clamp((v.depth - 0.4) * 0.1, 0, 0.3)) });
      /* the rope line, nearer than the queue */
      for (let k = 0; k < 6; k++) {
        const x = 2.2 - k * 1.25, a = cam([x, 0, 0.55]), e = cam([x, 0.62, 0.55]), n = cam([x - 1.25, 0.62, 0.55]);
        if (k < 5) { ctx.strokeStyle = '#c0304a'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.quadraticCurveTo((e[0] + n[0]) / 2, (e[1] + n[1]) / 2 + 24, n[0], n[1]); ctx.stroke(); }
        ctx.strokeStyle = '#d8b46a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(e[0], e[1]); ctx.stroke();
        ctx.fillStyle = '#ffe2a0'; ctx.beginPath(); ctx.arc(e[0], e[1], 5, 0, TAU); ctx.fill();
      }
      kit.vignette(ctx, 0.4);
      return res;
    },
  };

  /* ---- (e) a gym: a grid of stations, each turned so the camera sees its move from that move's best view
     (FIGURE.crowdMoves faceTo), each centred on its mat; the camera drifts round them */
  SC.gym = {
    pal: 'hook2', title: 'Gym', accent: '#2ff2c2', lod: 100,
    what: 'squat · pushup · jumpingjacks · curls · lunge · plank · jabcross, each turned to its best view, on its mat',
    build(F, seg) {
      const cam0 = F.stageCam(SC.gym.cam(8));
      const P = F.crowdLayout('gym', 61, 16, { cols: 4, gapX: 1.45, gapZ: 1.3, x: 0, z: -0.4,
        palette: ['#2ff2c2', '#ffb347', '#5ff7d6', '#ff6f8a', '#7fd3ff', '#ffd34d'] });
      const moves = ['squat', 'pushup', 'jumpingjacks', 'curls', 'lunge', 'plank', 'jabcross'];
      F.crowdMoves(P, (p) => moves[(p.col * 3 + p.row * 2) % moves.length], { seed: 12, cam: cam0 });
      const relax = F.crowdRelax(P);
      return { people: P, relax };
    },
    cam(rel) {
      const k = smooth(rel / 16);
      return { x: 640, y: 452, h: 158, angle: 0.2 - 0.4 * k, tilt: 0.62, dist: 10 };
    },
    draw(F, ctx, b, st, rel, cam) {
      const AP = window.AP, pal = AP.PAL.hook2, kit = K(), kick = b.beat.kick;
      kit.sky(ctx, pal);
      /* the floor and its lane lines, the mirror wall, light panels */
      ctx.fillStyle = '#073a3e'; stagePoly(ctx, cam, [[-8, 0, -3.6], [8, 0, -3.6], [8, 0, 3.2], [-8, 0, 3.2]]); ctx.fill();
      ctx.strokeStyle = 'rgba(95,247,214,0.08)'; ctx.lineWidth = 2;
      for (let k = -8; k <= 8; k++) stageLine(ctx, cam, [k, 0, -3.6], [k, 0, 3.2]);
      ctx.fillStyle = '#0d5a5a'; stagePoly(ctx, cam, [[-8, 0, -3.6], [8, 0, -3.6], [8, 2.8, -3.6], [-8, 2.8, -3.6]]); ctx.fill();
      ctx.fillStyle = rgba('#c8fff0', 0.1); stagePoly(ctx, cam, [[-8, 0.3, -3.59], [8, 0.3, -3.59], [8, 2.3, -3.59], [-8, 2.3, -3.59]]); ctx.fill();
      for (let k = -3; k <= 3; k++) { const s = cam([k * 2, 3.0, -2.6]); kit.glow(ctx, s[0], s[1], 90, '#c8fff0', 0.45); }
      /* each station's mat, a pool of light on it on the beat */
      for (const p of st.people) {
        const s = p.station, c = [[s.x - s.w / 2, 0.002, s.z - s.d / 2], [s.x + s.w / 2, 0.002, s.z - s.d / 2], [s.x + s.w / 2, 0.002, s.z + s.d / 2], [s.x - s.w / 2, 0.002, s.z + s.d / 2]];
        ctx.fillStyle = (p.row + p.col) % 2 ? '#0f6e6a' : '#11807a'; stagePoly(ctx, cam, c); ctx.fill();
        ctx.strokeStyle = rgba('#5ff7d6', 0.35); ctx.lineWidth = 1.5; stagePoly(ctx, cam, c); ctx.stroke();
        pool(ctx, cam, s.x, s.z, 0.75, '#2ff2c2', 0.1 + 0.12 * kick);
      }
      const res = F.drawCrowd(ctx, st.people, b, cam, { look: { rim: '#c8fff0', rimA: 0.9, shade: pal.deep }, lod: lodOf(this), debug: DEBUG });
      kit.vignette(ctx, 0.36);
      return res;
    },
  };

  /* ---- (f) a party: conversation circles, pairs that shake hands, high-five and hug (FIGURE.drawPair, sorted in with
     everyone), two people walking through on clear paths; string lights overhead */
  SC.party = {
    pal: 'verse3', title: 'Party', accent: '#ffd36b', lod: 100,
    what: 'circles: talkhands · laugh · nodyes · shrug · drinkcoffee; pairs: handshake · highfive · hug; walkers passing',
    build(F, seg) {
      const looks = { palette: ['#ffb26b', '#7fd3ff', '#ff7fb0', '#ffd36b', '#b07cff', '#5ff7d6', '#ff6f6f'] };
      const G = F.crowdLayout('groups', 71, 16, Object.assign({ sizes: [4, 3, 3, 3, 3], w: 7.6, d: 1.2, x: 0, z: -1.6, min: 1.75 }, looks));
      F.crowdMoves(G, (p) => (p.seat === 0 ? 'talkhands' : ['laugh', 'nodyes', 'shrug', 'drinkcoffee', 'idle'][(p.group + p.seat * 2) % 5]), { seed: 13 });
      const pairs = [
        { x: -2.7, z: 0.3, face: 0.05, move: 'handshake' }, { x: 0.05, z: 0.5, face: -0.05, move: 'highfive' }, { x: 2.75, z: 0.25, face: 0.08, move: 'hug' },
      ].map((d, k) => Object.assign({ i: 300 + k, seed: 30 + k, y: 0, style: F.person(7100 + k, looks), styles: [F.person(7100 + k, looks), F.person(7200 + k, looks)] }, d));
      pairs.forEach((p) => F.crowdMoves([p], p.move, { seed: 14 + p.i, shift: false }));
      const walkers = F.crowdLayout('street', 73, 4, Object.assign({ len: 16, lanes: [{ z: 1.4, dir: 1, speed: 0.29, n: 2 }, { z: -2.95, dir: -1, speed: 0.26, n: 2 }], first: 400 }, looks));
      F.crowdMoves(walkers, 'walk', { seed: 15 });
      const people = G.concat(pairs, walkers);
      const relax = F.crowdRelax(people);
      return { people, relax };
    },
    cam(rel) {
      const k = smooth(rel / 16);
      return { x: 640, y: 628 - 10 * k, h: 186 + 10 * k, angle: 0.12 - 0.16 * k, tilt: 0.44 - 0.04 * k, dist: 9 };
    },
    draw(F, ctx, b, st, rel, cam) {
      const AP = window.AP, pal = AP.PAL.verse3, kit = K(), kick = b.beat.kick;
      kit.sky(ctx, pal);
      /* the back wall with tall windows onto the night, the deck */
      const zw = -3.6;
      ctx.fillStyle = '#2a1a55'; stagePoly(ctx, cam, [[-10, 0, zw], [10, 0, zw], [10, 4, zw], [-10, 4, zw]]); ctx.fill();
      for (let k = -5; k <= 5; k++) {
        const x = k * 1.8;
        ctx.fillStyle = kit.lin(ctx, 0, cam([x, 3.2, zw])[1], 0, cam([x, 0.5, zw])[1], [[0, '#1b1450'], [1, '#5a3893']]);
        stagePoly(ctx, cam, [[x - 0.6, 0.5, zw + 0.01], [x + 0.6, 0.5, zw + 0.01], [x + 0.6, 3.2, zw + 0.01], [x - 0.6, 3.2, zw + 0.01]]); ctx.fill();
        for (let s = 0; s < 3; s++) { const p = cam([x - 0.4 + s * 0.4, 1.0 + F.U.hash(k * 3 + s, 4) * 1.6, zw + 0.02]); kit.glow(ctx, p[0], p[1], 6, '#ffe9b0', 0.6); }
      }
      ctx.fillStyle = '#3a2470'; stagePoly(ctx, cam, [[-10, 0, zw], [10, 0, zw], [10, 0, 3], [-10, 0, 3]]); ctx.fill();
      ctx.strokeStyle = 'rgba(255,241,201,0.07)'; ctx.lineWidth = 2;
      for (let k = -20; k <= 20; k++) stageLine(ctx, cam, [k * 0.5, 0, zw], [k * 0.5, 0, 3]);
      /* string lights overhead: bulbs along sagging wires, twinkling, brighter on the beat */
      for (let w = 0; w < 4; w++) {
        const z = -3.2 + w * 1.5, pts = [];
        for (let k = 0; k <= 24; k++) { const x = -8 + k * (16 / 24), sag = 0.45 * Math.sin(Math.PI * ((k % 8) / 8)); pts.push(cam([x, 2.7 - sag, z])); }
        ctx.strokeStyle = 'rgba(20,10,30,0.7)'; ctx.lineWidth = 1.5; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
        pts.forEach((p, i) => { const tw = 0.75 + 0.25 * Math.sin(b.t * 3 + i * 1.7 + w) + 0.3 * kick * ((i + w) % 3 === 0 ? 1 : 0); kit.glow(ctx, p[0], p[1], 16, i % 3 ? '#ffd36b' : '#ff9ad0', 0.8 * tw); kit.glow(ctx, p[0], p[1], 4, '#ffffff', 0.9); });
        pool(ctx, cam, -4 + w * 2.4, z + 0.3, 1.8, '#ffb26b', 0.14);
      }
      const res = F.drawCrowd(ctx, st.people, b, cam, { look: { rim: '#fff1c9', rimA: 0.9, shade: pal.deep }, lod: lodOf(this), debug: DEBUG,
        style: (p, S, v) => tint(F, S, '#2a1a55', clamp((v.depth - 0.5) * 0.06, 0, 0.25)) });
      kit.vignette(ctx, 0.36);
      return res;
    },
  };

  /* ---------------------------------------------------------------- the scene */
  const sc = window.SCENE = {
    explain: true, fps: FPS, duration: 1,
    async prepare() {
      await load('scenes/musicvideo/song.js');
      await window.AP.load();                        // the song's timeline, kit and palettes (AP's scenes register, unused)
      await load('scenes/musicvideo/figure.js');
      await load('scenes/musicvideo/pair.js');
      await load('scenes/musicvideo/crowd.js');
      await window.FIGURE.load();
      await window.FIGURE.loadPairs();
      const F = window.FIGURE, T = window.AP.T;
      const names = ONLY ? [ONLY] : ORDER;
      for (const n of names) if (!SC[n]) throw new Error('musicvideo-crowd: no scenario "' + n + '" (scenarios: ' + ORDER.join(', ') + ')');
      let j = T.bars.findIndex((x) => x >= START - 0.02);
      const barAt = (k) => (k < T.bars.length ? T.bars[k] : T.bars[T.bars.length - 1] + (k - T.bars.length + 1) * T.bar_period);
      const segs = names.map((name) => { const t0 = barAt(j), t1 = barAt(j + BARS); j += BARS; return { name, t0, t1, beat0: beatIndexAt(T, t0) }; });
      for (const s of segs) {
        s.st = SC[s.name].build(F, s);
        s.st.count = s.st.people.reduce((n, p) => n + (p.pair ? 2 : 1), 0);   // a pair is two people
      }
      PROG = { segs, end: segs[segs.length - 1].t1 };
      sc.duration = Math.round((PROG.end - START) * FPS) / FPS;
    },
    draw(ctx, t, frame) {
      const AP = window.AP, F = window.FIGURE, ft = START + t;
      const b = AP.context(ft, AP.shotAt(ft), frame);
      const seg = PROG.segs.find((s) => ft < s.t1 - 1e-6) || PROG.segs[PROG.segs.length - 1];
      const S = SC[seg.name], rel = F.beatPos(b) - seg.beat0;
      const cam = F.stageCam(S.cam(rel));
      S.draw(F, ctx, b, seg.st, rel, cam);
      label(ctx, Object.assign({ name: seg.name }, S), seg.st.count, Math.min(BARS, Math.floor(rel / 4) + 1));
      beatDots(ctx, b);
    },
    /* draw only one frame's crowd of a scenario (no stage, plain light), for timing: returns drawCrowd's result */
    bench(name, frame, lod) {
      const AP = window.AP, F = window.FIGURE, seg = PROG.segs.find((s) => s.name === name);
      const ft = seg.t0 + frame / FPS, b = AP.context(ft, AP.shotAt(ft), frame);
      const rel = F.beatPos(b) - seg.beat0, cam = F.stageCam(SC[name].cam(rel));
      const ctx = document.getElementById('view').getContext('2d', { willReadFrequently: true });
      return F.drawCrowd(ctx, seg.st.people, b, cam, { lod: lod === undefined ? SC[name].lod : lod, look: { rim: '#ffffff', shade: '#100020' } });
    },
    /* the closest any two people of a scenario come over its 4 bars (FIGURE.crowdCheck: solved joints on the stage),
       sampled every `step` beats: {worst (units of overlap, 0 = none), at (beats into the scenario), who, what} */
    check(name, step = 0.125) {
      const F = window.FIGURE, seg = PROG.segs.find((s) => s.name === name), T = window.AP.T, beats = [];
      for (let k = 0; k <= BARS * 4 / step; k++) beats.push(seg.beat0 + k * step);
      const r = F.crowdCheck(seg.st.people.concat(seg.st.band || []), beats, { downbeat: T.downbeat_phase });
      return Object.assign(r, { at: r.at === null ? null : +(r.at - seg.beat0).toFixed(3), worst: +r.worst.toFixed(4) });
    },
    info() {
      return { source: 'scenes/musicvideo-crowd.js', total: sc.duration, test: { from: START },
        segments: PROG ? PROG.segs.map((s) => ({ name: s.name, from: +s.t0.toFixed(3), to: +s.t1.toFixed(3), beat0: s.beat0, people: s.st.count, entries: s.st.people.length,
          relax: s.st.relax ? { moved: s.st.relax.moved, worst: +(+s.st.relax.worst).toFixed(3) } : null })) : [] };
    },
  };
})();
