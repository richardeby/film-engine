/* AI pack helpers. Load after FLAT and film.js, before the AI pieces.
   Local coordinates are a 1280x720 plate; V={ox,oy,s} places/scales it.
   No ground is painted by a piece. All drawing is a pure function of options.
   Common options: p=1 (build), t=0 seconds, labels=true, highlight (piece-specific).
   Callers supply finite, bounded data as documented in ASSETS-AI.md. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit, C = F.C;
  const H = {};
  // Explicit annotation selectors; content does not consult this gate.
  // not in EXPLAIN.kit: descendant selectors.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));

  // Opt-in playback clock: the site drives these drawings with time, while
  // callers supplying a partial p can still scrub the same explanatory build.

  // Approved playback: the complete plate is present immediately. Time only
  // drives the mechanism; phase is an optional deterministic scrub control.
  // not in EXPLAIN.kit: pack playback clock.
  H.mechanism = (o, duration = 16) => Object.assign(K.state({p:o.p,t:o.t,labels:o.labels}), {
    p: 1, t: 0, clock: Number.isFinite(o.phase) ? K.number(o.phase,{fallback:1,min:0,max:1}) * duration :
      F.clamp(K.number(o.t), 0, duration), duration
  });
  // not in EXPLAIN.kit: pack build clock.
  H.reveal = (S, start, end) => R.progress(
    S.u === undefined ? S.p : F.seg(S.u, start, end));
  // not in EXPLAIN.kit: pack build clock.
  H.at = (S, start, end) => Object.assign({}, S, { p: H.reveal(S, start, end) });
  // Opt-in causal choreography, in caller-supplied seconds. A completed beat
  // paints no transient ink; scrubbing never depends on a previous frame.

  // Eased polyline with a head at the current tip, retiring during the growth.
  // Keep paths in the drawing's gutters; the last point is the effect anchor.

  // Grow the entire effect out of the arrival point, with no opacity reveal
  // or overshoot. The completed transform is exactly the original artwork.


  // not in EXPLAIN.kit: authored title/footer layout.
  H.heading = (ctx, title, note, S) => {
    if (!S.labels) return;
    const titleP = H.reveal(S, 0, .08);
    // Keep the title's spring inside the original top edge used by auto-fit.
    const titleY = 76 + (S.u === undefined ? 0 : 14 * Math.max(0, F.ease.back(titleP, 1.1) - 1));
    K.text(ctx,{text:title,x:64,y:titleY,p:R.progress(titleP),shadow:true, size: 46 });
    K.text(ctx,{text:note,x:64,y:128,p:R.progress(S.u === undefined ? K.progress(R.progress(S.p),{i:1,n:3,spread:.48,resolve:'none'}) : H.reveal(S, S.context ? .04 : .89, S.context ? .16 : .96)),shadow:true, color: C.textDim });
  };
  // not in EXPLAIN.kit: authored footer timing.
  H.note = (ctx, text, S, y = 684) => {
    const p = S.u === undefined ? K.progress(R.progress(S.p),{i:2,n:3,spread:.48,resolve:'none'}) : H.reveal(S, .91, .98);
    // Reveal inward from the bottom edge so staging cannot shrink the final fit.
    const baseline = y - (S.u === undefined ? 0 : 14 * Math.max(0, 1 - F.ease.back(p, 1.1)));
    if (S.labels) K.text(ctx,{text,x:64,y:baseline,p:R.progress(p),shadow:true, color: C.textDim });
  };
  // not in EXPLAIN.kit: legacy paths, ownership and transforms.
  H.box = (ctx, x, y, w, h, p, color = C.teal, alpha = 1) => { p=R.progress(p);
    if (p <= 0 || w <= 0 || h <= 0) return;
    const e = F.ease.back(p, 1.1), scale = 0.94 + 0.06 * e;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p) * alpha;
    ctx.translate(x + w / 2, y + h / 2); ctx.scale(scale, scale);
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, -w / 2, -h / 2, w, h, Math.min(22, h / 3)); ctx.fill();
    ctx.restore();
  };
  // not in EXPLAIN.kit: legacy ink order/radius guards.
  H.dot = (ctx, x, y, r, p, color = C.teal, outline = false) => { p=R.progress(p);
    if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p); ctx.beginPath();
    ctx.arc(x, y, Math.max(0, r * F.ease.back(p, 1.1)), 0, F.TAU);
    if (outline) { ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.stroke(); }
    else { ctx.fillStyle = color; ctx.fill(); }
    ctx.restore();
  };

  // A diagram name uses the callout's text position and reveal timing, without its decoration.

  // not in EXPLAIN.kit: route spark timing.
  H.pulse = (ctx, pts, t, p, color = C.amber) => { p=R.progress(p);
    if (p <= 0 || pts.length < 2) return;
    F.spark(ctx, F.poly(pts), F.mod(t, 1.4), 0.16, color, 3, F.ease.out(p));
  };
  
  EX.aiHelpers = H;
})();
