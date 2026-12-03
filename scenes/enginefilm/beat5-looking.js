/* scenes/enginefilm/beat5-looking.js: beat "What I'm looking for" (pale blush sheet). One builder owns this file.
   Script (rev 17): n13 "I'm looking for a role translating between AI, technology and the people
   who use them." The three opening drawings return, each on its word: the network on "AI", the gear and board on
   "technology", the people on "people". One line draws through all three, and they fill with colour together, then
   the filled picture holds. The vermilion end card cuts in at n14's first word (the skeleton's), so this slot ends there.

   The drawings are the opening's own (EF.heroes, defined in beat1-opening.js, which loads first). While the first half
   of n13 is spoken, their layout appears in pencil (the same construction marks plus faint guide circles), so each
   drawing's ink lands on a layout the eye already knows. Every event is tied to a cue word or the slot's end. */
(function () {
  'use strict';
  const EF = window.ENGINEFILM = window.ENGINEFILM || { beats: {} };
  const F = window.FLAT, BP = window.BLUEPRINT, C = BP.C, TAU = Math.PI * 2;
  const DY = 22;   // no caption here: the same picture sits a little lower on the sheet

  /* the pencil layout of each drawing, before its ink (faint guide circles and outlines) */
  const ring = (ctx, x, y, r, p, col, a = 0.75) => BP.pen(ctx, BP.circlePts(x, y, r, -Math.PI / 2, TAU, Math.max(24, Math.round(r))), F.ease.inOut(p), { color: col, alpha: a, width: 1.1 });
  const ghost = {
    network(ctx, p, pencil) {
      if (p <= 0) return;
      const all = EF.heroes.netNodes().flat();
      all.forEach((n, i) => ring(ctx, n.x, n.y, n.r, F.seg(p, i / all.length * 0.55, 0.45 + i / all.length * 0.55), pencil));
    },
    gear(ctx, p, pencil) {
      if (p <= 0) return;
      const G = EF.heroes.L.gear, B = EF.heroes.L.board;
      ring(ctx, G.x, G.y, G.R, F.seg(p, 0, 0.55), pencil);
      ring(ctx, G.x, G.y, G.R * 0.66, F.seg(p, 0.15, 0.65), pencil, 0.55);
      ring(ctx, G.x, G.y, G.R * 0.29, F.seg(p, 0.25, 0.75), pencil);
      const x0 = B.x, y0 = B.y, x1 = B.x + B.w, y1 = B.y + B.h;
      BP.pen(ctx, [[x0 + 40, y0], [x1, y0], [x1, y1], [x0 + 40, y1]], F.ease.inOut(F.seg(p, 0.3, 1)), { color: pencil, alpha: 0.75, width: 1.1 });
      const g = EF.heroes.boardGeo();
      BP.pen(ctx, [[g.cx - g.cs, g.cy - g.cs], [g.cx + g.cs, g.cy - g.cs], [g.cx + g.cs, g.cy + g.cs], [g.cx - g.cs, g.cy + g.cs], [g.cx - g.cs, g.cy - g.cs]], F.ease.inOut(F.seg(p, 0.5, 1)), { color: pencil, alpha: 0.7, width: 1.1 });
    },
    people(ctx, p, pencil) {
      if (p <= 0) return;
      const L = EF.heroes.L;
      L.people.forEach((P, i) => ring(ctx, P.x, L.feet - P.h + 0.085 * P.h, 0.085 * P.h, F.seg(p, i * 0.15, 0.5 + i * 0.15), pencil));
    },
  };

  /* the one line: straight in from the left through the people's joined hands (they all hang at L.handY) to the
     network's third input, along a path of nodes (input, hidden, hidden, output), then straight through the gear's hub,
     the chip and out along the middle trace to its pin. Geometry only (a constant of the layout), so it is cached. */
  let pathCache = null;
  function throughLine() {
    if (pathCache) return pathCache;
    const H = EF.heroes, L = H.L, N = H.netNodes(), g = H.boardGeo();
    const pts = [[62, L.handY], ...[N[0][2], N[1][2], N[2][2], N[3][1]].map((n) => [n.x, n.y]), [g.B.x + g.B.w + 22, g.cy]];
    pathCache = { P: F.poly(pts), start: pts[0], end: pts[pts.length - 1] };
    return pathCache;
  }

  EF.beats['looking'] = {
    draw(ctx, b) {
      const H = EF.heroes, M = H.marks, T = b.sheet, s0 = b.start, G = H.L.gear;
      const aI = b.cue('n13', 'AI'), tc = b.cue('n13', 'technology'), pe = b.cue('n13', 'people');
      ctx.save(); ctx.translate(0, DY);
      // 1. "I'm looking for a role translating between": the sheet's marks, then each drawing's layout in pencil
      M.circle(ctx, b.seg(s0 + 0.15, s0 + 1.0), T.pencil);
      M.crosshair(ctx, b.seg(s0 + 0.35, s0 + 1.15));
      M.network(ctx, b.seg(s0 + 0.5, s0 + 1.5), T.pencil);
      ghost.network(ctx, b.seg(s0 + 0.6, s0 + 1.9), T.pencil);
      M.gear(ctx, b.seg(s0 + 0.9, s0 + 2.0), T.pencil);
      ghost.gear(ctx, b.seg(s0 + 1.0, s0 + 2.25), T.pencil);
      M.people(ctx, b.seg(s0 + 1.3, s0 + 2.35), T.pencil);
      ghost.people(ctx, b.seg(s0 + 1.45, s0 + 2.5), T.pencil);
      // 2. each drawing returns in ink on its word; all three flood together once the line is through
      const fill = b.seg(pe + 0.38, pe + 0.86);
      const rot = (TAU / G.n) * (1 + F.ease.inOut(b.seg(pe + 0.2, pe + 1.3)));
      H.network(ctx, { line: b.seg(aI - 0.3, aI + 0.55), fill }, { dir: 'up' });
      H.board(ctx, { line: b.seg(tc - 0.1, tc + 0.65), fill }, { dir: 'up' });
      H.gear(ctx, { line: b.seg(tc - 0.28, tc + 0.42), fill }, { dir: 'up', rot });
      H.people(ctx, { line: b.seg(pe - 0.42, pe + 0.28), fill }, { dir: 'up' });
      M.inputs(ctx, b.seg(aI + 0.2, aI + 0.8), T.pencil);
      M.joints(ctx, b.seg(pe - 0.3, pe + 0.2), T.pencil, 0.6 * (1 - fill));
      M.networkDims(ctx, b.seg(aI + 0.1, aI + 0.9));
      M.boardDims(ctx, b.seg(tc + 0.35, tc + 1.1));
      M.peopleDims(ctx, b.seg(pe - 0.2, pe + 0.6));
      // 3. one line draws through all three
      const LN = throughLine(), lp = F.ease.inOut(b.seg(pe - 0.02, pe + 0.5));
      if (lp > 0) {
        BP.pen(ctx, LN.P.pts, lp, { color: C.ink, width: 3.4 });
        ctx.save(); ctx.fillStyle = C.ink;
        const a0 = F.ease.out(F.seg(lp, 0, 0.08)); ctx.beginPath(); ctx.arc(LN.start[0], LN.start[1], 5 * a0, 0, TAU); ctx.fill();
        ctx.restore();
        const a1 = F.ease.out(F.seg(lp, 0.94, 1));
        if (a1 > 0) BP.pen(ctx, BP.circlePts(LN.end[0], LN.end[1], 6.5, Math.PI, TAU, 32), a1, { color: C.ink, width: 2.6 });
      }
      ctx.restore();
    },
    cues(b, cue) { cue(b.cue('n13', 'people') + 0.38, 'pop', 'n13'); },
  };
})();
