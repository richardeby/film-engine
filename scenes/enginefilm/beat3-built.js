/* scenes/enginefilm/beat3-built.js [skeleton, 2026-12-02]: beat "How it was built". This file is the skeleton's: it
   splits the beat into its five parts, b.group(0..4) = n5 | n6 n7 | n8 n9 n10 | n11 | n12, and hands each part its
   window. The parts are drawn in two files, one builder each:
     scenes/enginefilm/beat3a-library.js: EF.parts.built0 (n5) and EF.parts.built1 (n6 n7)
     scenes/enginefilm/beat3b-team.js:    EF.parts.built2 (n8 n9 n10), EF.parts.built3 (n11), EF.parts.built4 (n12)
   Between two parts a pencil line sweeps left to right, as between beats: behind it (left) the next part starts, ahead
   of it (right) the last part holds. A part's window w = {k, from, to, wipeIn, wipeOut, group} is in film seconds: the
   part is visible from w.from (an empty sheet then) to w.to, and the sweeps clip it, so a part only has to draw itself
   on and hold. The title block (Nov 25–29, 2026) is drawn over the parts, bottom right: keep x > 880, y > 580 clear. */
(function () {
  'use strict';
  const EF = window.ENGINEFILM = window.ENGINEFILM || { beats: {} };
  const F = window.FLAT, BP = window.BLUEPRINT;
  EF.parts = EF.parts || {};
  const SWEEP = 0.5;   // seconds, centred on the pause between two parts

  /* the five windows, in film seconds */
  EF.builtWindows = function (b) {
    const g = b.groups, c = b.beat.content, n = g.length, out = [];
    const sweep = (k) => { const m = (g[k].end + g[k + 1].start) / 2; return [m - SWEEP / 2, m + SWEEP / 2]; };
    for (let k = 0; k < n; k++) {
      const wipeIn = k > 0 ? sweep(k - 1) : null, wipeOut = k < n - 1 ? sweep(k) : null;
      out.push({ k, from: wipeIn ? wipeIn[0] : c.start, to: wipeOut ? wipeOut[1] : c.end, wipeIn, wipeOut, group: g[k] });
    }
    return out;
  };

  /* an empty part (review aid only; it disappears as soon as the part's file defines draw) */
  function placeholder(ctx, b, w) {
    const a = F.seg(b.t, w.from, w.from + 0.4);
    BP.text(ctx, 'PART ' + (w.k + 1) + ' · ' + w.group.lines.join(' '), 96, 120, { size: 22, weight: 700, color: BP.C.inkSoft, alpha: a });
  }

  function drawPart(ctx, b, w) {
    const part = EF.parts['built' + w.k];
    ctx.save();
    if (part && typeof part.draw === 'function') part.draw(ctx, b, w); else placeholder(ctx, b, w);
    ctx.restore();
  }

  EF.beats['built'] = {
    draw(ctx, b) {
      const W = b.W, H = b.H, ws = EF.builtWindows(b), t = b.t;
      for (const w of ws) {
        if (t < w.from || t >= w.to) continue;
        // inside a sweep the earlier part shows only ahead of the line, the later part only behind it
        const sw = w.wipeIn && t < w.wipeIn[1] ? w.wipeIn : (w.wipeOut && t >= w.wipeOut[0] ? w.wipeOut : null);
        if (!sw) { drawPart(ctx, b, w); continue; }
        const x = Math.round(F.ease.inOut((t - sw[0]) / SWEEP) * W);
        ctx.save(); ctx.beginPath();
        if (sw === w.wipeIn) ctx.rect(0, 0, x, H); else ctx.rect(x, 0, W - x, H);
        ctx.clip(); drawPart(ctx, b, w); ctx.restore();
      }
      // the pencil line of a sweep in progress
      for (const w of ws) if (w.wipeOut && t >= w.wipeOut[0] && t < w.wipeOut[1]) {
        const x = Math.round(F.ease.inOut((t - w.wipeOut[0]) / SWEEP) * W);
        BP.pen(ctx, [[x + 0.5, 0], [x + 0.5, H]], 1, { color: BP.C.ink, alpha: 0.55, width: 1.5 });
      }
    },
    cues(b, cue) {
      for (let k = 0; k < 5; k++) { const p = EF.parts['built' + k]; if (p && typeof p.cues === 'function') p.cues(b, cue); }
    },
  };
})();
