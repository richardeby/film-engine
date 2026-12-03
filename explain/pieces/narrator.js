/* ============================================================================
   explain/pieces/narrator.js [explain-lab]: an original flat guide character
   whose mouth follows an envelope, with simple gestures.
   ----------------------------------------------------------------------------
   A rounded person in a teal jacket with a coral scarf (our palette; no
   channel's characters or birds). Drawn from the hip up, facing the viewer.
   EXPLAIN.narrator.draw(ctx, x, y, size, o)   (x, y) = the hip centre on screen,
     size = head-to-hip height in px. o: {t, mouth (0..1), pose: 'idle' |
     'point' | 'present', from (the pose before), p (0..1 blend from `from` to
     `pose`), target: [sx, sy] (what a point aims at), look: [sx, sy], alpha,
     skin, hair, jacket}
   EXPLAIN.narrator.mouthAt(env, fps, t)  mouth openness from an envelope (an
     array of per-frame values 0..1), interpolated
   EXPLAIN.narrator.envelopeFor(text, t0, t1, fps)  a stand-in envelope from a
     sentence's syllables (deterministic), until the audio lab gives real ones
   Secondary motion is built in: breathing, a blink every few seconds, a head
   bob that follows the voice, a slight sway.
   ========================================================================== */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;

  /* arm poses: [upper-arm angle, forearm angle] in radians from straight down (+ = toward the body's outside) */
  const POSES = {
    idle: { L: [0.16, 0.05], R: [0.16, 0.05], palm: 0 },
    present: { L: [0.78, 1.75], R: [0.78, 1.75], palm: 1 },   // arms open, hands out at elbow height
    point: { L: [0.16, 0.05], R: null, palm: 0 },   // the right arm aims at the target
  };

  function armAngles(pose, side, sh, target, size) {
    const P = POSES[pose] || POSES.idle;
    if (pose === 'point' && side === 'R' && target) {
      const a = Math.atan2(target[0] - sh[0], target[1] - sh[1]);   // angle from straight down (x right, y down)
      return [a, a * 0.92];
    }
    const s = side === 'L' ? -1 : 1, v = P[side] || POSES.idle[side];
    return [v[0] * s, v[1] * s];
  }

  function draw(ctx, x, y, size, o = {}) {
    const t = o.t || 0, A = o.alpha !== undefined ? o.alpha : 1; if (A <= 0) return;
    const u = size / 100, m = F.clamp(o.mouth || 0);
    const skin = o.skin || '#e8b48f', hair = o.hair || '#6b3a2e', jacket = o.jacket || C.teal;
    const breathe = Math.sin(t * 1.7) * 0.012, sway = Math.sin(t * 0.6) * 1.2 * u, bob = -m * 1.6 * u + Math.sin(t * 9.3) * m * 0.6 * u;
    ctx.save(); ctx.globalAlpha = A; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.translate(x + sway, y);
    const _parts0=EX.parts.begin(ctx, 'shadow', 'mark', undefined);
    // shadow on the ground
    ctx.fillStyle = F.rgba(C.ink, 0.35); ctx.beginPath(); ctx.ellipse(0, 4 * u, 34 * u, 6 * u, 0, 0, F.TAU); ctx.fill();
    EX.parts.end(_parts0);
    // torso (a soft trapezoid), jacket and shirt
    const tw = 30 * u, th = 52 * u * (1 + breathe), top = -th;
    const torso = [[-tw * 0.95, 0], [-tw * 1.02, top * 0.55], [-tw * 0.9, top + 6 * u], [-tw * 0.4, top], [tw * 0.4, top], [tw * 0.9, top + 6 * u], [tw * 1.02, top * 0.55], [tw * 0.95, 0]];
    const _parts1=EX.parts.begin(ctx, 'body', 'region', undefined);
    const tg = ctx.createLinearGradient(-tw, top, tw, 0); tg.addColorStop(0, F.mixHex(jacket, '#bff5ec', 0.25)); tg.addColorStop(1, F.mixHex(jacket, '#0b1d40', 0.3));
    ctx.fillStyle = tg; ctx.beginPath(); F.spline(ctx, torso, true); ctx.fill();
    ctx.fillStyle = '#e9f0ff'; ctx.beginPath(); ctx.moveTo(-9 * u, top + 1 * u); ctx.lineTo(0, top + 22 * u); ctx.lineTo(9 * u, top + 1 * u); ctx.closePath(); ctx.fill();
    EX.parts.end(_parts1);
    // arms (behind the scarf, in front of the torso), with the pose blend
    const shL = [-tw * 0.92, top + 9 * u], shR = [tw * 0.92, top + 9 * u];
    const pose = o.pose || 'idle', from = o.from || pose, p = F.ease.inOut(o.p !== undefined ? o.p : 1);
    const tgt = o.target ? [o.target[0] - x - sway, o.target[1] - y] : null;
    for (const [side, sh] of [['L', shL], ['R', shR]]) {const _parts2=EX.parts.begin(ctx, side === 'L' ? 'arm-left' : 'arm-right', 'region', undefined);try {
      const a0 = armAngles(from, side, sh, tgt, size), a1 = armAngles(pose, side, sh, tgt, size);
      const ua = F.lerp(a0[0], a1[0], p) + Math.sin(t * 1.3 + (side === 'L' ? 0 : 2)) * 0.03, fa = F.lerp(a0[1], a1[1], p);
      const L1 = 24 * u, L2 = 22 * u;
      const el = [sh[0] + Math.sin(ua) * L1, sh[1] + Math.cos(ua) * L1], ha = [el[0] + Math.sin(fa) * L2, el[1] + Math.cos(fa) * L2];
      ctx.strokeStyle = F.mixHex(jacket, '#0b1d40', 0.18); ctx.lineWidth = 11 * u;
      ctx.beginPath(); ctx.moveTo(sh[0], sh[1]); ctx.lineTo(el[0], el[1]); ctx.lineTo(ha[0], ha[1]); ctx.stroke();
      ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(ha[0], ha[1], 6.2 * u, 0, F.TAU); ctx.fill();
      const pointing = (side === 'R' && (pose === 'point' || from === 'point')) ? (pose === 'point' ? p : 1 - p) : 0;
      if (pointing > 0.05) {   // the index finger
        ctx.strokeStyle = skin; ctx.lineWidth = 3.6 * u;
        ctx.beginPath(); ctx.moveTo(ha[0], ha[1]); ctx.lineTo(ha[0] + Math.sin(fa) * 9 * u * pointing, ha[1] + Math.cos(fa) * 9 * u * pointing); ctx.stroke();
      }
    }finally{EX.parts.end(_parts2);}}
    const _parts3=EX.parts.begin(ctx, 'scarf', 'region', undefined, 'body');
    // scarf (coral), the one highlight
    ctx.fillStyle = C.coral; ctx.beginPath(); F.rrect(ctx, -13 * u, top - 4 * u, 26 * u, 8 * u, 4 * u); ctx.fill();
    ctx.beginPath(); ctx.moveTo(6 * u, top + 2 * u); ctx.quadraticCurveTo(12 * u, top + 14 * u, 8 * u, top + 22 * u); ctx.lineTo(13 * u, top + 21 * u); ctx.quadraticCurveTo(17 * u, top + 12 * u, 11 * u, top + 1 * u); ctx.closePath(); ctx.fill();
    EX.parts.end(_parts3);
    const _parts4=EX.parts.begin(ctx, 'head', 'region', undefined);
    // head
    const hy = top - 24 * u + bob, hr = 21 * u;
    ctx.fillStyle = skin; ctx.beginPath(); ctx.rect(-5 * u, top - 8 * u, 10 * u, 8 * u); ctx.fill();   // neck
    const hg = ctx.createRadialGradient(-6 * u, hy - 8 * u, 2 * u, 0, hy, hr * 1.15); hg.addColorStop(0, F.mixHex(skin, '#ffffff', 0.18)); hg.addColorStop(1, F.mixHex(skin, '#7a4a3a', 0.18));
    ctx.fillStyle = hg; ctx.beginPath(); F.rrect(ctx, -hr, hy - hr * 1.05, hr * 2, hr * 2.1, hr * 0.92); ctx.fill();
    // hair: a rounded cap with a side sweep
    ctx.fillStyle = hair; ctx.beginPath();
    ctx.moveTo(-hr * 1.04, hy - 2 * u); ctx.quadraticCurveTo(-hr * 1.1, hy - hr * 1.25, 0, hy - hr * 1.2); ctx.quadraticCurveTo(hr * 1.15, hy - hr * 1.2, hr * 1.05, hy - 1 * u);
    ctx.quadraticCurveTo(hr * 0.75, hy - hr * 0.62, hr * 0.1, hy - hr * 0.7); ctx.quadraticCurveTo(-hr * 0.5, hy - hr * 0.78, -hr * 0.75, hy - hr * 0.35); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = F.rgba('#ffd2b0', 0.35); ctx.lineWidth = 2.2 * u;   // a sheen on the hair
    ctx.beginPath(); ctx.arc(-hr * 0.15, hy - hr * 0.55, hr * 0.62, Math.PI * 1.18, Math.PI * 1.52); ctx.stroke();
    // eyes look toward o.look; a blink every ~3.7 s
    const lk = o.look ? [F.clamp((o.look[0] - x) / 400, -1, 1), F.clamp((o.look[1] - (y + hy)) / 300, -1, 1)] : [0, 0];
    const blink = F.mod(t, 3.7) < 0.13 ? 0.15 : 1;
    for (const sx of [-1, 1]) {
      const ex = sx * 7.5 * u + lk[0] * 2.2 * u, ey = hy - 1 * u + lk[1] * 1.6 * u;
      ctx.fillStyle = '#121838'; ctx.beginPath(); ctx.ellipse(ex, ey, 2.6 * u, 3.6 * u * blink, 0, 0, F.TAU); ctx.fill();
      if (blink > 0.5) { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(ex - 0.8 * u, ey - 1.2 * u, 0.9 * u, 0, F.TAU); ctx.fill(); }
      // brows lift a little when presenting or talking
      const lift = (pose === 'present' ? p : 0) * 1.5 * u + m * 0.8 * u;
      ctx.strokeStyle = F.rgba('#121838', 0.85); ctx.lineWidth = 1.6 * u;
      ctx.beginPath(); ctx.moveTo(ex - 3 * u, ey - 6 * u - lift); ctx.quadraticCurveTo(ex, ey - 7.6 * u - lift, ex + 3 * u, ey - 6 * u - lift); ctx.stroke();
    }
    ctx.fillStyle = F.rgba('#ff8a7a', 0.28); for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 12 * u, hy + 5 * u, 3.2 * u, 2 * u, 0, 0, F.TAU); ctx.fill(); }
    // mouth: a smile when closed, an opening that follows the envelope
    const my = hy + 9 * u;
    if (m < 0.06) {
      ctx.strokeStyle = '#5a2730'; ctx.lineWidth = 1.8 * u; ctx.beginPath(); ctx.moveTo(-4.5 * u, my); ctx.quadraticCurveTo(0, my + 3 * u, 4.5 * u, my); ctx.stroke();
    } else {
      const mw = (4.2 + 1.6 * m) * u, mh = (0.8 + 5.2 * m) * u;
      ctx.fillStyle = '#4a1d28'; ctx.beginPath(); ctx.ellipse(0, my + mh * 0.35, mw, mh, 0, 0, F.TAU); ctx.fill();
      if (m > 0.35) { ctx.fillStyle = '#d9687a'; ctx.beginPath(); ctx.ellipse(0, my + mh * 0.75, mw * 0.6, mh * 0.38, 0, 0, F.TAU); ctx.fill(); }
    }
EX.parts.end(_parts4);
        ctx.restore();
  }

  const mouthAt = (env, fps, t) => {
    if (!env || !env.length) return 0;
    const f = t * fps, i = Math.floor(f), k = f - i;
    if (i < 0 || i >= env.length - 1) return 0;
    return F.lerp(env[i], env[i + 1], k);
  };
  /* a stand-in envelope: one open-close per syllable (vowel groups), evenly spread over the sentence */
  function envelopeFor(text, t0, t1, fps, total) {
    const n = Math.ceil(total * fps), env = new Array(n).fill(0);
    const syl = (text.toLowerCase().match(/[aeiouy]+/g) || []).length || 1, R = F.rng(syl * 131 + text.length);
    for (let s = 0; s < syl; s++) {
      const c = F.lerp(t0, t1, (s + 0.5) / syl), w = (t1 - t0) / syl * 0.55, h = 0.55 + R() * 0.45;
      for (let f = Math.floor((c - w) * fps); f <= Math.ceil((c + w) * fps); f++) if (f >= 0 && f < n) env[f] = Math.max(env[f], h * F.bump(f / fps, c, w));
    }
    return env;
  }

  EX.narrator = { draw, mouthAt, envelopeFor, POSES };
  EX.parts.attach(EX.narrator, 'narrator', 4);
  EX.pieces.narrator = EX.narrator;
})();
