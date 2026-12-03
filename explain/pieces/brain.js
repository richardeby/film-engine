/* ============================================================================
   explain/pieces/brain.js [explain-lab]: a human brain seen from the left side,
   inside a head, front to the LEFT.
   ----------------------------------------------------------------------------
   Units: the frontal pole is x = 0, the occipital pole x = 1 (about 17 cm), y
   grows downward. Positions follow a standard lateral view (MNI atlas
   coordinates projected onto the side, see FACTS.md): the four lobes split by
   the central sulcus, the lateral (Sylvian) fissure and the parieto-occipital
   line; the cerebellum under the occipital lobe; the brainstem in front of it.
   Deep structures (x-ray): the amygdala at the front of the medial temporal
   lobe, the hippocampus running back and up from it.
   EXPLAIN.brain.draw(ctx, V, o)       V = FLAT.view(...) (units -> px)
   EXPLAIN.brain.anchor(name, V)       screen point on a named part
   ========================================================================== */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN;
  const C = F.C;

  /* ---------- geometry (brain units) ---------- */
  const OUT = [
    [0.000, 0.40], [0.008, 0.28], [0.05, 0.155], [0.15, 0.06], [0.30, 0.005], [0.46, -0.015], [0.62, 0.0], [0.78, 0.065],
    [0.91, 0.175], [0.98, 0.285], [1.0, 0.40], [0.985, 0.47], [0.93, 0.515], [0.82, 0.575], [0.68, 0.635], [0.52, 0.672],
    [0.40, 0.665], [0.325, 0.635], [0.287, 0.592], [0.276, 0.556], [0.24, 0.548], [0.16, 0.546], [0.09, 0.528],
    [0.04, 0.497], [0.01, 0.455],
  ];
  const LF = [[0.262, 0.556], [0.31, 0.522], [0.36, 0.497], [0.43, 0.466], [0.52, 0.422], [0.595, 0.372], [0.63, 0.328], [0.645, 0.29]];
  const CS = [[0.60, -0.10], [0.585, -0.03], [0.565, 0.05], [0.53, 0.14], [0.50, 0.22], [0.47, 0.29], [0.455, 0.34]];
  const J = [0.445, 0.459];           // where the frontal/parietal border meets the lateral fissure
  const PO = [[0.875, -0.10], [0.862, 0.10], [0.83, 0.25], [0.805, 0.37], [0.785, 0.50], [0.775, 0.62], [0.77, 0.95]];
  const TP = [[0.632, 0.325], [0.72, 0.352], [0.805, 0.37]];
  const LFs = F.sample(LF, false, 8), CSs = F.sample(CS, false, 8), POs = F.sample(PO, false, 8);
  const lfFrom = (x0, x1) => LFs.filter((p) => p[0] >= x0 && p[0] <= x1);
  const REG = {
    frontal: [[-0.4, -0.4], [0.60, -0.4], ...CSs, J, ...lfFrom(0, J[0]).reverse(), [0.265, 0.95], [-0.4, 0.95]],
    parietal: [[0.60, -0.4], [0.875, -0.4], ...POs.filter((p) => p[1] <= 0.37), ...TP.slice().reverse(), ...lfFrom(J[0], 0.632).reverse(), J, ...CSs.slice().reverse()],
    temporal: [...lfFrom(0, 0.632), ...TP, ...POs.filter((p) => p[1] > 0.37), [0.265, 0.95], [0.262, 0.556]],
    occipital: [[0.875, -0.4], [1.4, -0.4], [1.4, 0.95], ...POs.slice().reverse()],
  };
  REG.parietal.push([0.60, -0.4]);
  const LOBE_COL = { frontal: '#2a9f9a', parietal: '#2c86ad', temporal: '#3069b8', occipital: '#4a5cc2' };
  const LOBE_C = { frontal: [0.2, 0.25], parietal: [0.68, 0.18], temporal: [0.50, 0.57], occipital: [0.90, 0.36] };
  /* the prefrontal cortex: the frontal lobe in front of the premotor strip (clipped to the frontal lobe) */
  const PFC = [[-0.4, -0.4], [0.37, -0.4], [0.365, 0.0], [0.35, 0.10], [0.335, 0.20], [0.315, 0.30], [0.30, 0.40], [0.29, 0.50], [0.27, 0.58], [-0.4, 0.6]];
  /* the orbitofrontal cortex: the underside of the frontal lobe, over the eye sockets (seen side-on as its lower band) */
  const OFC = [[-0.4, 0.425], [0.03, 0.43], [0.10, 0.462], [0.18, 0.478], [0.25, 0.49], [0.30, 0.52], [0.29, 0.62], [-0.4, 0.62]];
  const SULCI = [
    [[0.515, 0.02], [0.49, 0.10], [0.465, 0.18]], [[0.445, 0.22], [0.42, 0.30], [0.405, 0.36]],             // precentral
    [[0.64, 0.03], [0.615, 0.12], [0.585, 0.20]], [[0.57, 0.24], [0.545, 0.31]],                              // postcentral
    [[0.485, 0.11], [0.38, 0.10], [0.26, 0.115], [0.14, 0.16]],                                                // superior frontal
    [[0.445, 0.235], [0.36, 0.25], [0.25, 0.28], [0.13, 0.33]],                                                // inferior frontal
    [[0.60, 0.21], [0.68, 0.19], [0.76, 0.20], [0.83, 0.24]],                                                  // intraparietal
    [[0.30, 0.575], [0.40, 0.545], [0.50, 0.51], [0.60, 0.455], [0.68, 0.40], [0.71, 0.36]],                  // superior temporal
    [[0.36, 0.625], [0.48, 0.61], [0.60, 0.575], [0.72, 0.53]],                                                // inferior temporal
    [[0.85, 0.36], [0.92, 0.37], [0.975, 0.39]],                                                               // lateral occipital
    [[0.08, 0.24], [0.16, 0.22]], [[0.05, 0.40], [0.14, 0.425], [0.22, 0.44]],
    [[0.70, 0.08], [0.76, 0.13]], [[0.88, 0.24], [0.95, 0.27]],
    [[0.33, 0.505], [0.318, 0.452]], [[0.302, 0.515], [0.262, 0.492]],                                         // rami of the fissure
  ];
  const CEREB = (() => { const p = []; for (let i = 0; i < 24; i++) { const a = i / 24 * F.TAU; p.push([0.805 + 0.165 * Math.cos(a) * (1 - 0.08 * Math.sin(a)), 0.655 + 0.112 * Math.sin(a)]); } return p; })();
  const STEM = [[0.50, 0.60], [0.585, 0.58], [0.628, 0.66], [0.655, 0.76], [0.665, 0.86], [0.662, 1.6], [0.618, 1.6], [0.612, 0.87], [0.592, 0.77], [0.545, 0.725], [0.50, 0.68]];
  const HEAD = [
    [0.46, -0.105], [0.62, -0.09], [0.82, -0.03], [0.98, 0.10], [1.07, 0.28], [1.085, 0.45], [1.06, 0.62], [1.00, 0.80], [0.94, 0.95], [0.91, 1.10], [0.90, 1.70],
    [0.19, 1.70], [0.17, 1.33], [0.10, 1.28], [-0.035, 1.26], [-0.09, 1.18], [-0.07, 1.11], [-0.105, 1.055], [-0.085, 1.015], [-0.11, 0.97], [-0.095, 0.91],
    [-0.175, 0.885], [-0.185, 0.85], [-0.125, 0.70], [-0.07, 0.57], [-0.088, 0.46], [-0.08, 0.30], [-0.045, 0.15], [0.06, 0.02], [0.20, -0.07],
  ];
  const EYE = { x: 0.046, y: 0.65, r: 0.069 };
  /* deep structures (projected onto the side view) */
  const HIPPO = [[0.468, 0.556], [0.525, 0.535], [0.58, 0.502], [0.618, 0.462], [0.637, 0.418]];
  const HIPPO_W = [0.030, 0.026, 0.021, 0.016, 0.011];
  const AMYG = { x: 0.418, y: 0.512, rx: 0.037, ry: 0.027, rot: -0.35 };
  /* the visual pathway: eye -> optic nerve -> chiasm -> optic tract -> lateral geniculate (thalamus) -> optic radiation -> visual cortex */
  const VISUAL = [[0.075, 0.635], [0.20, 0.585], [0.31, 0.545], [0.39, 0.522], [0.47, 0.49], [0.54, 0.456], [0.62, 0.455], [0.74, 0.43], [0.86, 0.41], [0.955, 0.40]];

  const OUTS = F.sample(OUT, true, 10);
  const inside = (x, y) => {   // point in the cerebrum outline (even-odd on the sampled outline)
    let c = false;
    for (let i = 0, j = OUTS.length - 1; i < OUTS.length; j = i++) {
      const a = OUTS[i], b = OUTS[j];
      if (((a[1] > y) !== (b[1] > y)) && (x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0])) c = !c;
    }
    return c;
  };


  // Boundary intersection for the four star-shaped lateral lobes. Both input
  // boundaries are the same sampled/authored paths used by the drawing.
  function lobeOutline(region) {
    const insidePoly=(p,poly)=>{let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;};
    const pts=OUTS.filter(p=>insidePoly(p,region)).concat(region.filter(p=>insidePoly(p,OUTS)));
    for(let i=0;i<OUTS.length-1;i++)for(let j=0;j<region.length;j++){
      const a=OUTS[i],b=OUTS[i+1],c=region[j],d=region[(j+1)%region.length],rx=b[0]-a[0],ry=b[1]-a[1],sx=d[0]-c[0],sy=d[1]-c[1],det=rx*sy-ry*sx;
      if(Math.abs(det)<1e-12)continue;const t=((c[0]-a[0])*sy-(c[1]-a[1])*sx)/det,u=((c[0]-a[0])*ry-(c[1]-a[1])*rx)/det;
      if(t>=0&&t<=1&&u>=0&&u<=1)pts.push([a[0]+t*rx,a[1]+t*ry]);
    }
    const center=pts.reduce((s,p)=>[s[0]+p[0]/pts.length,s[1]+p[1]/pts.length],[0,0]);
    return pts.sort((a,b)=>Math.atan2(a[1]-center[1],a[0]-center[0])-Math.atan2(b[1]-center[1],b[0]-center[0]));
  }

  /* ---------- helpers ---------- */
  const pathOut = (ctx, V) => { ctx.beginPath(); F.spline(ctx, F.map(OUT, V), true); };
  const poly = (ctx, pts, V) => { const m = F.map(pts, V); ctx.beginPath(); ctx.moveTo(m[0][0], m[0][1]); for (let i = 1; i < m.length; i++) ctx.lineTo(m[i][0], m[i][1]); ctx.closePath(); };
  const tube = (spine, widths, V) => {   // a filled tube along a spline, width tapering
    const S = F.sample(spine, false, 8), n = S.length, L = [], R = [];
    for (let i = 0; i < n; i++) {
      const a = S[Math.max(0, i - 1)], b = S[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
      const u = i / (n - 1) * (widths.length - 1), k = Math.min(widths.length - 2, Math.floor(u)), w = F.lerp(widths[k], widths[k + 1], u - k);
      L.push([S[i][0] - dy / d * w, S[i][1] + dx / d * w]); R.push([S[i][0] + dy / d * w, S[i][1] - dx / d * w]);
    }
    return F.map(L.concat(R.reverse()), V);
  };

  /* the head silhouette (a flat shape, lit from the upper left) with the eye.
     o: {alpha, eyeGlow (0..1), foreheadGlow (0..1), t} */
  function drawHead(ctx, V, o = {}) {
    const a = o.alpha !== undefined ? o.alpha : 1; if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    const _parts0=EX.parts.begin(ctx, 'head', 'region', undefined);
    const top = F.pt([0.4, -0.1], V), bot = F.pt([0.4, 1.4], V);
    const g = ctx.createLinearGradient(top[0] - V.s * 0.5, top[1], bot[0] + V.s * 0.3, bot[1]);
    g.addColorStop(0, '#2d3c8f'); g.addColorStop(0.55, '#222c74'); g.addColorStop(1, '#19215c');
    ctx.fillStyle = g; ctx.beginPath(); F.spline(ctx, F.map(HEAD, V), true); ctx.fill();
    // a soft rim of light down the face side (separates the head from the ground)
    ctx.save(); ctx.beginPath(); F.spline(ctx, F.map(HEAD, V), true); ctx.clip();
    ctx.strokeStyle = F.rgba(C.tealLt, 0.3); ctx.lineWidth = V.s * 0.022; ctx.beginPath(); F.spline(ctx, F.map(HEAD, V), true); ctx.stroke();
    ctx.restore();
    EX.parts.end(_parts0);
    const _parts1=EX.parts.begin(ctx, 'eye', 'region', undefined, 'head');
    // the eye: the globe, the lens and iris at its front
    const e = F.pt([EYE.x, EYE.y], V), er = EYE.r * V.s;
    const eg = ctx.createRadialGradient(e[0] - er * 0.3, e[1] - er * 0.35, er * 0.1, e[0], e[1], er);
    eg.addColorStop(0, '#d9e6ff'); eg.addColorStop(1, '#8fa6d8');
    ctx.fillStyle = eg; ctx.globalAlpha = a * 0.9; ctx.beginPath(); ctx.arc(e[0], e[1], er, 0, F.TAU); ctx.fill();
    ctx.globalAlpha = a;
    ctx.fillStyle = '#3c6fd0'; ctx.beginPath(); ctx.ellipse(e[0] - er * 0.86, e[1], er * 0.16, er * 0.5, 0, 0, F.TAU); ctx.fill();
    ctx.fillStyle = '#0b1030'; ctx.beginPath(); ctx.ellipse(e[0] - er * 0.9, e[1], er * 0.1, er * 0.24, 0, 0, F.TAU); ctx.fill();
    // the optic nerve leaves the back of the eye
    ctx.strokeStyle = F.rgba('#8fa6d8', 0.55); ctx.lineWidth = er * 0.32; ctx.lineCap = 'round';
    ctx.beginPath(); const on = F.map([[EYE.x + EYE.r * 0.8, EYE.y - 0.01], [0.16, 0.60], [0.22, 0.575]], V); F.spline(ctx, on); ctx.stroke();
    if (o.eyeGlow > 0) { F.glow(ctx, e[0], e[1], er * 2.6, C.amber, 0.55 * o.eyeGlow); F.ring(ctx, e[0], e[1], er * 1.05, er * 2.2, F.mod((o.t || 0) * 0.9, 1), C.amber, 3, o.eyeGlow); }
    if (o.foreheadGlow > 0) { const f = F.pt([-0.07, 0.30], V); F.glow(ctx, f[0], f[1], V.s * 0.16, C.amber, 0.45 * o.foreheadGlow); }
EX.parts.end(_parts1);
        ctx.restore();
  }

  /* the brain. o: {
       t, alpha,
       pop: {lobe: 0..1}  a short swell of one lobe (draws it on top, a touch bigger and brighter),
       light: {pfc, ofc, occipital: 0..1}  a region lights up amber (ofc in coral-amber),
       xray: 0..1  the surface turns see-through to show the deep structures,
       deep: {hippocampus, amygdala: 0..1}  each glows when named,
       visual: 0..1+  progress of signals from the eye to the occipital lobe (repeats while > 0),
       sparks: 0..1  tiny electrical signals flicker along paths inside,
       stem: false  hide the brainstem and cerebellum } */
  function drawBrain(ctx, V, o = {}) {
    const t = o.t || 0, A = o.alpha !== undefined ? o.alpha : 1; if (A <= 0) return;
    const xr = F.clamp(o.xray || 0), surf = 1 - 0.72 * xr;
    ctx.save(); ctx.globalAlpha = A;
    // a soft halo behind the brain
    const _parts2=EX.parts.begin(ctx, 'halo', 'mark', undefined);
    const c = F.pt([0.5, 0.33], V); F.glow(ctx, c[0], c[1], V.s * 0.75, C.teal, 0.10 * A);
    EX.parts.end(_parts2);
    if (o.stem !== false) {
      // brainstem and spinal cord, then the cerebellum with its folia
      const _parts3=EX.parts.begin(ctx, 'brainstem', 'region', undefined);
    const sg = ctx.createLinearGradient(...F.pt([0.5, 0.6], V), ...F.pt([0.66, 0.6], V));
      sg.addColorStop(0, '#1f6f7c'); sg.addColorStop(1, '#16525f');
      ctx.globalAlpha = A * surf; ctx.fillStyle = sg; ctx.beginPath(); F.spline(ctx, F.map(STEM, V), true); ctx.fill();
      EX.parts.end(_parts3);
    const _parts4=EX.parts.begin(ctx, 'cerebellum', 'region', undefined);
    const cg = ctx.createLinearGradient(...F.pt([0.7, 0.55], V), ...F.pt([0.85, 0.77], V));
      cg.addColorStop(0, '#4f63b8'); cg.addColorStop(1, '#36458f');
      ctx.fillStyle = cg; ctx.beginPath(); F.spline(ctx, F.map(CEREB, V), true); ctx.fill();
      ctx.save(); ctx.beginPath(); F.spline(ctx, F.map(CEREB, V), true); ctx.clip();
      ctx.strokeStyle = F.rgba('#26306e', 0.75); ctx.lineWidth = Math.max(1.5, V.s * 0.0045); ctx.lineCap = 'round';
      for (let i = 0; i < 9; i++) {
        const y = 0.565 + i * 0.024, bend = 0.012 + 0.004 * Math.sin(i * 1.7);
        ctx.beginPath(); F.spline(ctx, F.map([[0.63, y + 0.03], [0.80, y - bend], [0.98, y + 0.025]], V)); ctx.stroke();
      }
      ctx.restore();
EX.parts.end(_parts4);
          ctx.globalAlpha = A;
    }
    // the cerebrum: each lobe is its region clipped to the outline (they tile exactly); a swelling lobe is drawn last
    const order = ['frontal', 'parietal', 'temporal', 'occipital'];
    const pop = o.pop || {};
    const sorted = order.slice().sort((a, b) => (pop[a] || 0) - (pop[b] || 0));
    for (const lobe of sorted) {const _parts5=EX.parts.begin(ctx, lobe, 'region', undefined);try {
      const pv = F.clamp(pop[lobe] || 0), sc = 1 + 0.045 * pv;
      ctx.save();
      if (pv > 0) { const cc = F.pt(LOBE_C[lobe], V); ctx.translate(cc[0], cc[1]); ctx.scale(sc, sc); ctx.translate(-cc[0], -cc[1]); }
      pathOut(ctx, V); ctx.clip(); poly(ctx, REG[lobe], V); ctx.clip();
      const col = F.mixHex(LOBE_COL[lobe], '#7fe6d8', 0.35 * pv);
      const g = ctx.createLinearGradient(...F.pt([0.1, -0.05], V), ...F.pt([0.7, 0.7], V));
      g.addColorStop(0, F.mixHex(col, '#bff5ec', 0.28)); g.addColorStop(0.5, col); g.addColorStop(1, F.mixHex(col, '#0b1d40', 0.35));
      ctx.globalAlpha = A * surf; ctx.fillStyle = g; ctx.fillRect(V.ox - V.s, V.oy - V.s, V.s * 3, V.s * 3);
      // grooves inside this lobe
      ctx.strokeStyle = F.rgba(C.tealDk, 0.75); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.lineWidth = Math.max(2, V.s * 0.0085);
      for (const s of SULCI) { ctx.beginPath(); F.spline(ctx, F.map(s, V)); ctx.stroke(); }
      // a highlight line just above each groove (the lit edge of the next fold)
      ctx.strokeStyle = F.rgba('#c8fff4', 0.13); ctx.lineWidth = Math.max(1, V.s * 0.004);
      for (const s of SULCI) { ctx.beginPath(); F.spline(ctx, F.map(s.map((p) => [p[0] - 0.006, p[1] - 0.009]), V)); ctx.stroke(); }
      if (pv > 0) { ctx.globalAlpha = A * 0.35 * pv; ctx.fillStyle = '#d8fff6'; ctx.fillRect(V.ox - V.s, V.oy - V.s, V.s * 3, V.s * 3); }
      if(EX.parts.enabled(ctx)) EX.parts.outline(ctx,F.map(lobeOutline(REG[lobe]),V));
      ctx.restore();
    }finally{EX.parts.end(_parts5);}}
    if(EX.parts.enabled(ctx)) {
      for(const lobe of order) {
        EX.parts.link(ctx,'fissures','edge',lobe,()=>{
          ctx.save();poly(ctx,REG[lobe],V);ctx.clip();
    // the main fissures, deeper than the other grooves
    ctx.save(); pathOut(ctx, V); ctx.clip();
    ctx.globalAlpha = A * surf; ctx.lineCap = 'round';
    ctx.strokeStyle = F.rgba('#0d3442', 0.9); ctx.lineWidth = Math.max(3, V.s * 0.014);
    ctx.beginPath(); F.spline(ctx, F.map(LF, V)); ctx.stroke();
    ctx.beginPath(); F.spline(ctx, F.map(CS.slice(1), V)); ctx.stroke();
    ctx.strokeStyle = F.rgba('#0d3442', 0.35); ctx.lineWidth = Math.max(1.5, V.s * 0.005); ctx.setLineDash([V.s * 0.02, V.s * 0.016]);
    ctx.beginPath(); F.spline(ctx, F.map(PO.slice(1, 6), V)); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

          EX.parts.outline(ctx,F.map(lobeOutline(REG[lobe]),V));ctx.restore();
        });
        EX.parts.link(ctx,'rim','edge',lobe,()=>{
          ctx.save();poly(ctx,REG[lobe],V);ctx.clip();
    // the rim light along the top of the brain
    ctx.save(); pathOut(ctx, V); ctx.clip();
    ctx.globalAlpha = A * surf; ctx.strokeStyle = F.rgba('#c9fff3', 0.32); ctx.lineWidth = V.s * 0.02;
    ctx.beginPath(); F.spline(ctx, F.map(OUT.slice(0, 11).map((p) => [p[0] + 0.004, p[1] + 0.008]), V)); ctx.stroke();
    ctx.restore();

          EX.parts.outline(ctx,F.map(lobeOutline(REG[lobe]),V));ctx.restore();
        });
      }
    } else {
    const _parts6=EX.parts.begin(ctx, 'fissures', 'region', undefined);
    // the main fissures, deeper than the other grooves
    ctx.save(); pathOut(ctx, V); ctx.clip();
    ctx.globalAlpha = A * surf; ctx.lineCap = 'round';
    ctx.strokeStyle = F.rgba('#0d3442', 0.9); ctx.lineWidth = Math.max(3, V.s * 0.014);
    ctx.beginPath(); F.spline(ctx, F.map(LF, V)); ctx.stroke();
    ctx.beginPath(); F.spline(ctx, F.map(CS.slice(1), V)); ctx.stroke();
    ctx.strokeStyle = F.rgba('#0d3442', 0.35); ctx.lineWidth = Math.max(1.5, V.s * 0.005); ctx.setLineDash([V.s * 0.02, V.s * 0.016]);
    ctx.beginPath(); F.spline(ctx, F.map(PO.slice(1, 6), V)); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    EX.parts.end(_parts6);
    const _parts7=EX.parts.begin(ctx, 'rim', 'mark', undefined);
    // the rim light along the top of the brain
    ctx.save(); pathOut(ctx, V); ctx.clip();
    ctx.globalAlpha = A * surf; ctx.strokeStyle = F.rgba('#c9fff3', 0.32); ctx.lineWidth = V.s * 0.02;
    ctx.beginPath(); F.spline(ctx, F.map(OUT.slice(0, 11).map((p) => [p[0] + 0.004, p[1] + 0.008]), V)); ctx.stroke();
    ctx.restore();
    EX.parts.end(_parts7);
    }
    // regions that light up
    const L = o.light || {};
    const lightRegion = (pts, clipLobe, col, v, breatheAmp) => {
      if (!(v > 0)) return;
      ctx.save(); pathOut(ctx, V); ctx.clip(); if (clipLobe) { poly(ctx, REG[clipLobe], V); ctx.clip(); }
      poly(ctx, pts, V); ctx.clip();
      const br = 0.85 + breatheAmp * Math.sin(t * 4.2);
      const cc = F.pt(centroid(pts, clipLobe), V);
      const g = ctx.createRadialGradient(cc[0], cc[1], 0, cc[0], cc[1], V.s * 0.32);
      g.addColorStop(0, F.rgba(C.amberCore, 0.85 * v * br)); g.addColorStop(0.45, F.rgba(col, 0.78 * v * br)); g.addColorStop(1, F.rgba(col, 0.42 * v * br));
      ctx.globalAlpha = A; ctx.fillStyle = g; ctx.fillRect(V.ox - V.s, V.oy - V.s, V.s * 3, V.s * 3);
      // grooves stay visible through the light
      ctx.strokeStyle = F.rgba('#7a3a10', 0.35 * v); ctx.lineWidth = Math.max(2, V.s * 0.0085); ctx.lineCap = 'round';
      for (const s of SULCI) { ctx.beginPath(); F.spline(ctx, F.map(s, V)); ctx.stroke(); }
      ctx.restore();
      ctx.save(); ctx.globalAlpha = A; F.glow(ctx, cc[0], cc[1], V.s * 0.3, col, 0.35 * v); ctx.restore();
    };
    const _parts8=EX.parts.begin(ctx, "pfc", 'region', undefined);
    lightRegion(PFC, 'frontal', C.amber, L.pfc, 0.08);EX.parts.end(_parts8);
    
    const _parts9=EX.parts.begin(ctx, "ofc", 'region', undefined);
    lightRegion(OFC, 'frontal', C.coral, L.ofc, 0.1);EX.parts.end(_parts9);
    
    const _parts10=EX.parts.begin(ctx, "visual-cortex", 'region', undefined);
    lightRegion(REG.occipital, null, C.amber, L.occipital, 0.08);EX.parts.end(_parts10);
    
    const _parts11=EX.parts.begin(ctx, 'sparks', 'mark', undefined);
    // tiny electrical signals inside
    if (o.sparks > 0) drawSparks(ctx, V, t, o.sparks, A);
    EX.parts.end(_parts11);
    const _parts12=EX.parts.begin(ctx, 'visual-pathway', 'edge', undefined);
    // signals from the eye to the visual cortex
    if (o.visual > 0 && o.visualAlpha !== 0) {
      const P = F.poly(F.map(F.sample(VISUAL, false, 10), V));
      const va = o.visualAlpha !== undefined ? o.visualAlpha : 1;
      ctx.save(); ctx.globalAlpha = A * F.clamp(o.visual * 3) * va; ctx.setLineDash([V.s * 0.012, V.s * 0.012]);
      ctx.strokeStyle = F.rgba(C.amber, 0.55); ctx.lineWidth = Math.max(2, V.s * 0.006); ctx.beginPath(); F.line(ctx, F.sub(P, 0, Math.min(1, o.visual * 1.6))); ctx.stroke();
      ctx.restore();
      for (let k = 0; k < 14; k++) {   // a train of signals, one after another, while visual grows
        const u = o.visual * 1.6 - k * 0.3;
        if (u > 0 && u < 1.15) F.spark(ctx, P, u, 0.12, C.amber, Math.max(2.5, V.s * 0.007), A * va);
      }
    }
    EX.parts.end(_parts12);
    // the x-ray: the deep structures
    if (xr > 0) {
      ctx.save(); ctx.globalAlpha = A * xr;
      // the sweep line that turned the surface see-through
      const D = o.deep || {};
      const hg = D.hippocampus || 0, ag = D.amygdala || 0;
      const _parts13=EX.parts.begin(ctx, 'hippocampus', 'region', undefined);
    const hp = tube(HIPPO, HIPPO_W, V);
      ctx.fillStyle = F.mixHex('#62d6c4', C.amber, hg * 0.85); ctx.beginPath(); ctx.moveTo(hp[0][0], hp[0][1]); for (const p of hp) ctx.lineTo(p[0], p[1]); ctx.closePath(); ctx.fill();
      // the seahorse head's ridges (digitations)
      ctx.strokeStyle = F.rgba('#0d3442', 0.45); ctx.lineWidth = Math.max(1.5, V.s * 0.004); ctx.lineCap = 'round';
      for (let i = 0; i < 3; i++) { const q = F.pt([0.474 + i * 0.016, 0.535 - i * 0.006], V), r = V.s * 0.012; ctx.beginPath(); ctx.arc(q[0], q[1] + r * 0.6, r, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
      EX.parts.end(_parts13);
    const _parts14=EX.parts.begin(ctx, 'amygdala', 'region', undefined);
    const am = F.pt([AMYG.x, AMYG.y], V);
      ctx.fillStyle = F.mixHex('#8fb0ff', C.coral, ag * 0.9); ctx.beginPath(); ctx.ellipse(am[0], am[1], AMYG.rx * V.s, AMYG.ry * V.s, AMYG.rot, 0, F.TAU); ctx.fill();
      ctx.fillStyle = F.rgba('#ffffff', 0.18); ctx.beginPath(); ctx.ellipse(am[0] - AMYG.rx * V.s * 0.25, am[1] - AMYG.ry * V.s * 0.3, AMYG.rx * V.s * 0.45, AMYG.ry * V.s * 0.35, AMYG.rot, 0, F.TAU); ctx.fill();
EX.parts.end(_parts14);
          ctx.restore();
      const _parts15=EX.parts.begin(ctx, 'glow', 'mark', undefined, 'hippocampus');
    if (hg > 0) { const hc = F.pt([0.56, 0.51], V); F.glow(ctx, hc[0], hc[1], V.s * 0.16, C.amber, 0.5 * hg * A * xr); }
      EX.parts.end(_parts15);
    const _parts16=EX.parts.begin(ctx, 'glow', 'mark', undefined, 'amygdala');
    if (ag > 0) {
        F.glow(ctx, am[0], am[1], V.s * 0.11, C.coral, 0.6 * ag * A * xr);
        for (let k = 0; k < 2; k++) F.ring(ctx, am[0], am[1], V.s * 0.04, V.s * 0.13, F.mod(t * 1.1 + k * 0.5, 1), C.coral, 3, ag * A * xr);
      }
EX.parts.end(_parts16);
        }
    ctx.restore();
  }
  const centroid = (pts, clipLobe) => {
    if (pts === PFC) return [0.15, 0.24];
    if (pts === OFC) return [0.15, 0.49];
    return [0.9, 0.37];
  };

  /* tiny electrical signals: short curved paths inside the cerebrum, each lit by a spark now and then */
  const SPARK_PATHS = (() => {
    const R = F.rng(4242), out = [];
    while (out.length < 34) {
      const x = 0.05 + R() * 0.9, y = 0.04 + R() * 0.6; if (!inside(x, y)) continue;
      const a = R() * F.TAU, l = 0.05 + R() * 0.07;
      const pts = [[x, y], [x + Math.cos(a) * l * 0.5 + (R() - 0.5) * 0.03, y + Math.sin(a) * l * 0.5 + (R() - 0.5) * 0.03], [x + Math.cos(a) * l, y + Math.sin(a) * l]];
      if (!inside(pts[2][0], pts[2][1])) continue;
      out.push({ pts: F.sample(pts, false, 6), ph: R(), per: 1.1 + R() * 1.3 });
    }
    return out;
  })();
  function drawSparks(ctx, V, t, amount, A) {
    for (let i = 0; i < SPARK_PATHS.length; i++) {
      const s = SPARK_PATHS[i]; if (i / SPARK_PATHS.length > amount) continue;
      const P = F.poly(F.map(s.pts, V));
      const u = F.mod(t / s.per + s.ph, 1) * 1.6;   // runs, then rests
      if (u < 1.15) F.spark(ctx, P, u, 0.35, C.amber, Math.max(1.8, V.s * 0.0045), A * 0.9);
    }
  }

  /* named points for callouts and zooms (brain units) */
  const ANCHORS = {
    pfc: [0.14, 0.24], ofc: [0.12, 0.50], occipital: [0.93, 0.36], hippocampus: [0.585, 0.50], amygdala: [0.418, 0.512],
    eye: [EYE.x, EYE.y], forehead: [-0.08, 0.28], frontal: [0.2, 0.25], parietal: [0.68, 0.18], temporal: [0.50, 0.57],
    cortex: [0.36, 0.06], visualEnd: [0.955, 0.40],
  };
  const anchor = (name, V) => F.pt(ANCHORS[name], V);

  EX.brain = { drawHead, draw: drawBrain, anchor, ANCHORS, inside, OUT, REG, HEAD, EYE, HIPPO, AMYG, VISUAL, LOBE_COL };
  EX.parts.attach(EX.brain, 'brain', 2, ['draw', 'drawHead']);
  EX.pieces.brain = EX.brain;
})();
