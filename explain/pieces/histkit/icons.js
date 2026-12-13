/* EXPLAIN.histIcons.draw(ctx, V, o)
   kind: pyramid|parthenon|colosseum|castle|cathedral|pagoda|ziggurat|scroll|sword|press.
   Common states; x=640,y=380,size=340 (width of a 220-unit icon), phase=0..1
   (press platen travel only; omitted uses a slow t cycle), highlight=feature id.
   labels=true includes title, two anchored FLAT callouts and simplification note.
   To place a small prop, set labels:false and supply x/y/size. All geometry is
   vector Canvas; each construction detail staggers on. API: library, kinds.
   Shapes are identifying schematics, never measured architectural elevations. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.histkit, C = F.C,K=EX.kit;
  const library = {
    pyramid: { title: 'Pyramid', sub: 'Egyptian true-pyramid type', features: [
      { id: 'apex', text: 'Apex', point: [0, -100], side: 'left' },
      { id: 'face', text: 'Sloping face', point: [35, 35], side: 'right' }], note: 'Idealised shape; courses and proportions are simplified' },
    parthenon: { title: 'The Parthenon', sub: 'Doric temple • Athens', features: [
      { id: 'pediment', text: 'Pediment', point: [0, -79], side: 'left' },
      { id: 'columns', text: 'Doric columns', point: [62, 20], side: 'right' }], note: 'Schematic restored front; eight columns, details simplified' },
    colosseum: { title: 'The Colosseum', sub: 'Roman amphitheatre • Rome', features: [
      { id: 'attic', text: 'Attic storey', point: [-60, -44], side: 'left' },
      { id: 'arches', text: 'Arcades', point: [46, 26], side: 'right' }], note: 'Three arcaded tiers plus attic; arch count is reduced' },
    castle: { title: 'Castle', sub: 'Generic medieval European fortification', features: [
      { id: 'battlements', text: 'Battlements', point: [-72, -65], side: 'left' },
      { id: 'gate', text: 'Gate', point: [0, 56], side: 'right' }], note: 'Composite symbol; not a particular castle or century' },
    cathedral: { title: 'Cathedral', sub: 'Gothic facade type', features: [
      { id: 'rose', text: 'Rose window', point: [0, -26], side: 'left' },
      { id: 'portal', text: 'Pointed portal', point: [0, 59], side: 'right' }], note: 'Cathedral means a bishop’s church; styles vary widely' },
    pagoda: { title: 'Pagoda', sub: 'East Asian tiered-tower type', features: [
      { id: 'finial', text: 'Finial', point: [0, -125], side: 'left' },
      { id: 'eaves', text: 'Projecting eaves', point: [81, 57], side: 'right' }], note: 'Generic five-tier silhouette; not a universal pagoda form' },
    ziggurat: { title: 'Ziggurat', sub: 'Mesopotamian temple-platform type', features: [
      { id: 'shrine', text: 'Upper shrine', point: [0, -69], side: 'left' },
      { id: 'stairs', text: 'Stairway', point: [8, 48], side: 'right' }], note: 'Reconstruction symbol; tier count and shrine are schematic' },
    scroll: { title: 'Scroll', sub: 'A rolled writing support', features: [
      { id: 'roll', text: 'Rolled edge', point: [-65, -73], side: 'left' },
      { id: 'sheet', text: 'Sheet', point: [22, 14], side: 'right' }], note: 'Marks are abstract lines, not a script or quoted document' },
    sword: { title: 'Sword', sub: 'Generic straight, double-edged type', features: [
      { id: 'blade', text: 'Blade', point: [0, -35], side: 'left' },
      { id: 'guard', text: 'Crossguard', point: [34, 56], side: 'right' }], note: 'No culture, date, metallurgy or scale is inferred' },
    press: { title: 'Printing press', sub: 'European wooden screw-press type', features: [
      { id: 'screw', text: 'Screw', point: [0, -46], side: 'left' },
      { id: 'type', text: 'Type bed', point: [30, 55], side: 'right' }], note: 'Simplified mechanism; inking and paper handling are omitted' },
  };
  const kinds = Object.keys(library);
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, o)) return;
    const S = H.state(o), kind = kinds.includes(o.kind) ? o.kind : 'pyramid', spec = library[kind];
    const x = K.num(o.x, 640), y = K.num(o.y, 380), s = Math.max(0.01, K.num(o.size, 340) / 220);
    if (S.labels) H.title(ctx, spec.title, spec.sub, S.p);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    // A small ground shadow fixes each object in place; no unsupported floating.
    window.EXPLAIN.parts.part(ctx,String("shadow"),'region',()=> (H.part(ctx, 0, 104, S.p, () => { ctx.fillStyle = F.rgba(C.ink, 0.35); ctx.beginPath(); ctx.ellipse(0, 0, 109, 9, 0, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill())); })));
    let index = 0;
    const part = (id, fn) => {return window.EXPLAIN.parts.fragment(ctx,String(id),'region',null,()=>{
      const p = window.EXPLAIN.parts.progress(H.stage(S.p, index++, 90)), hot = H.hot(o, id);
      window.EXPLAIN.parts.leaf(ctx,String(id),'region',()=> (H.part(ctx, 0, 100, p, () => { ctx.translate(0, -100); fn(hot ? C.coral : C.teal, hot); })));
    });};
    const rect = (id, xx, yy, w, h, color, r = 3) => part(id, (base, hot) => H.box(ctx, xx, yy, w, h, hot ? C.coral : (color || base), r));
    const poly = (id, pts, color) => part(id, (base, hot) => H.polygon(ctx, pts, hot ? C.coral : (color || base)));
    const line = (id, pts, color = C.tealLt, width = 2) => part(id, (base, hot) => H.line(ctx, pts, hot ? C.coral : color, width));
    const dot = (id, xx, yy, r, color = C.tealLt) => part(id, (base, hot) => H.dot(ctx, xx, yy, r, hot ? C.coral : color));
    const arch = (id, xx, yy, w, h) => part(id, (base, hot) => {
      const r = w / 2; ctx.fillStyle = C.ink; ctx.beginPath();
      ctx.moveTo(xx, yy + h); ctx.lineTo(xx, yy + r); ctx.arc(xx + r, yy + r, r, Math.PI, 0);
      ctx.lineTo(xx + w, yy + h); ctx.closePath(); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill()));
      if (hot) { ctx.strokeStyle = C.coral; ctx.lineWidth = 2; window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.stroke())); }
    });
    if (kind === 'pyramid') {
      poly('face', [[0, -100], [-109, 97], [45, 97]], C.teal);
      poly('face', [[0, -100], [45, 97], [109, 81]], C.blue);
      for (let i = 1; i < 10; i++) {
        const u = i / 10, yy = -100 + 197 * u;
        line('courses', [[-109 * u, yy], [45 * u, yy]], F.rgba(C.tealLt, 0.45), 1.5);
        line('courses', [[45 * u, yy], [109 * u, -100 + 181 * u]], F.rgba(C.blueLt, 0.4), 1.4);
        if (i > 3) for (let j = 1; j < 4; j++) {
          const xx = (-109 + 154 * j / 4) * u;
          line('courses', [[xx, yy], [xx * (u + 0.065) / u, yy + 12]], F.rgba(C.tealDk, 0.7), 1.1);
        }
      }
      line('apex', [[-109, 97], [0, -100], [109, 81]], C.tealLt, 2);
    } else if (kind === 'parthenon') {
      for (let i = 0; i < 3; i++) rect('steps', -111 + i * 6, 87 - i * 8, 222 - i * 12, 9, i % 2 ? C.teal : C.tealDk);
      for (let i = 0; i < 8; i++) {
        const xx = -88 + i * 25;
        poly('columns', [[xx - 7, 71], [xx - 5.5, -46], [xx + 5.5, -46], [xx + 7, 71]], C.teal);
        line('columns', [[xx - 2, 63], [xx - 2, -43]], C.tealLt, 1.5);
        rect('columns', xx - 10, -49, 20, 6, C.tealLt, 1);
        rect('columns', xx - 8, -43, 16, 5, C.teal, 2);
      }
      rect('entablature', -105, -66, 210, 16, C.blue);
      for (let i = 0; i < 17; i++) rect('frieze', -98 + i * 12, -64, 3, 12, C.blueLt, 1);
      poly('pediment', [[-110, -68], [0, -108], [110, -68]], C.teal);
      poly('pediment', [[-86, -73], [0, -99], [86, -73]], C.tealDk);
      line('pediment', [[-110, -68], [0, -108], [110, -68]], C.tealLt, 3);
    } else if (kind === 'colosseum') {
      // Curved frontal facade: three arcaded levels, solid attic above them.
      part('body', () => { ctx.fillStyle = C.teal; ctx.beginPath(); ctx.moveTo(-108, -61); ctx.bezierCurveTo(-60, -99, 60, -99, 108, -61); ctx.lineTo(108, 76); ctx.bezierCurveTo(60, 113, -60, 113, -108, 76); ctx.closePath(); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill())); });
      part('attic', (base, hot) => { ctx.fillStyle = hot ? C.coral : C.blue; ctx.beginPath(); ctx.ellipse(0, -61, 108, 31, 0, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill())); });
      part('interior', () => { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(0, -65, 81, 15, 0, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill())); });
      for (let tier = 0; tier < 3; tier++) {
        for (let j = 0; j < 9; j++) {
          const xx = -94 + j * 23.5, curve = 14 * (1 - Math.pow(xx / 108, 2));
          arch('arches', xx - 6.5, -32 + tier * 36 + curve, 13, 25);
          line('piers', [[xx + 10, -31 + tier * 36 + curve], [xx + 10, -8 + tier * 36 + curve]], C.tealLt, 2);
        }
        part('bands', () => { ctx.strokeStyle = C.blueLt; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-107, -4 + tier * 36); ctx.bezierCurveTo(-56, 23 + tier * 36, 56, 23 + tier * 36, 107, -4 + tier * 36); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.stroke())); });
      }
      for (let j = 0; j < 9; j++) rect('attic', -94 + j * 23, -56 + 13 * (1 - Math.pow((-94 + j * 23) / 108, 2)), 4, 10, C.tealLt, 1);
    } else if (kind === 'castle') {
      rect('wall', -85, -3, 170, 98, C.blue);
      for (let i = 0; i < 8; i++) rect('battlements', -85 + i * 23, -18, 15, 21, C.blue);
      for (const xx of [-91, 55]) {
        rect('towers', xx, -54, 36, 150, C.teal);
        rect('battlements', xx - 5, -64, 46, 18, C.tealLt);
        for (let j = 0; j < 3; j++) rect('battlements', xx - 5 + j * 18, -76, 10, 21, C.tealLt, 1);
        for (let j = 0; j < 3; j++) rect('slits', xx + 16, -30 + j * 37, 4, 17, C.ink, 2);
      }
      arch('gate', -22, 27, 44, 69);
      for (let i = 0; i < 5; i++) line('gate', [[-16 + i * 8, 43], [-16 + i * 8, 93]], C.blueLt, 1.5);
      for (const yy of [12, 34, 57, 78]) { line('masonry', [[-49, yy], [-29, yy]], C.blueLt, 1); line('masonry', [[29, yy], [49, yy]], C.blueLt, 1); }
    } else if (kind === 'cathedral') {
      rect('nave', -57, -55, 114, 153, C.blue);
      poly('gable', [[-60, -54], [0, -94], [60, -54]], C.teal);
      for (const xx of [-94, 57]) {
        rect('tower', xx, -61, 37, 159, C.teal);
        poly('spire', [[xx - 5, -61], [xx + 18.5, -121], [xx + 42, -61]], C.blue);
        arch('belfry', xx + 10, -48, 17, 36);
        for (let i = 0; i < 3; i++) line('masonry', [[xx, 9 + i * 29], [xx + 37, 9 + i * 29]], C.tealLt, 1.4);
      }
      dot('rose', 0, -26, 24, C.tealLt); dot('rose', 0, -26, 19, C.ink);
      for (let i = 0; i < 8; i++) {
        const a = i * F.TAU / 8;
        line('rose', [[0, -26], [Math.cos(a) * 18, -26 + Math.sin(a) * 18]], C.blueLt, 2);
      }
      dot('rose', 0, -26, 5, C.tealLt);
      part('portal', (base, hot) => { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(-25, 97); ctx.lineTo(-25, 57); ctx.quadraticCurveTo(-25, 35, 0, 18); ctx.quadraticCurveTo(25, 35, 25, 57); ctx.lineTo(25, 97); ctx.closePath(); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill())); if (hot) { ctx.strokeStyle = C.coral; ctx.lineWidth = 2; window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.stroke())); } });
      line('door', [[0, 44], [0, 96]], C.blueLt, 2);
      for (const xx of [-43, 43]) line('buttress', [[xx, -4], [xx, 94]], C.tealLt, 6);
    } else if (kind === 'pagoda') {
      rect('base', -90, 91, 180, 12, C.tealDk);
      for (let i = 0; i < 5; i++) {
        const yy = 72 - i * 37, half = 66 - i * 10;
        rect('storeys', -half, yy - 24, half * 2, 36, C.teal);
        for (let j = -1; j <= 1; j++) rect('windows', j * half * 0.52 - 4, yy - 15, 8, 15, C.ink, 2);
        poly('eaves', [[-half - 23, yy - 16], [-half - 14, yy - 24], [0, yy - 41], [half + 14, yy - 24], [half + 23, yy - 16], [half + 10, yy - 12], [-half - 10, yy - 12]], C.blue);
        line('eaves', [[-half - 23, yy - 16], [-half - 10, yy - 12], [half + 10, yy - 12], [half + 23, yy - 16]], C.blueLt, 2);
      }
      line('finial', [[0, -112], [0, -137]], C.tealLt, 3);
      for (let i = 0; i < 3; i++) dot('finial', 0, -118 - i * 6, 3 - i * 0.5, C.tealLt);
    } else if (kind === 'ziggurat') {
      for (let i = 0; i < 3; i++) {
        const half = 108 - i * 29, yy = 95 - i * 47;
        poly('platforms', [[-half, yy], [-half + 9, yy - 42], [half - 9, yy - 42], [half, yy]], i % 2 ? C.blue : C.teal);
        line('courses', [[-half + 5, yy - 13], [half - 5, yy - 13]], C.tealLt, 1.5);
        line('terraces', [[-half + 9, yy - 42], [half - 9, yy - 42]], C.blueLt, 3);
      }
      rect('shrine', -27, -83, 54, 41, C.blue); rect('shrine', -32, -88, 64, 7, C.tealLt);
      rect('shrine', -9, -67, 18, 25, C.ink, 1);
      poly('stairs', [[-25, 95], [-12, -42], [12, -42], [25, 95]], C.tealDk);
      for (let i = 0; i < 13; i++) { const yy = -36 + i * 10, half = 12 + (yy + 42) / 137 * 13; line('stairs', [[-half, yy], [half, yy]], C.tealLt, 2); }
    } else if (kind === 'scroll') {
      rect('sheet', -71, -77, 142, 161, C.blueLt, 8);
      rect('roll', -86, -88, 170, 26, C.tealLt, 13);
      rect('roll', -78, 72, 164, 25, C.teal, 12);
      part('roll', () => { ctx.fillStyle = C.tealDk; ctx.beginPath(); ctx.ellipse(-77, -75, 7, 12, 0, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill())); ctx.beginPath(); ctx.ellipse(78, 84, 7, 12, 0, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill())); });
      for (let i = 0; i < 7; i++) line('marks', [[-49, -41 + i * 15], [i % 3 === 0 ? 22 : 47, -41 + i * 15]], C.blue, 3);
    } else if (kind === 'sword') {
      poly('blade', [[0, -120], [-18, -83], [-14, 52], [14, 52], [18, -83]], C.blueLt);
      poly('blade', [[0, -120], [0, 52], [14, 52], [18, -83]], C.blue);
      line('fuller', [[-5, -73], [-4, 43]], C.tealLt, 2);
      poly('guard', [[-52, 53], [-44, 46], [-27, 51], [27, 51], [44, 46], [52, 53], [48, 62], [24, 60], [-24, 60], [-48, 62]], C.teal);
      rect('grip', -10, 61, 20, 43, C.tealDk, 5);
      for (let i = 0; i < 5; i++) line('grip', [[-8, 65 + i * 8], [8, 69 + i * 8]], C.tealLt, 2);
      dot('pommel', 0, 111, 14, C.teal); dot('pommel', -3, 108, 5, C.tealLt);
    } else if (kind === 'press') {
      rect('frame', -83, -101, 20, 205, C.tealDk); rect('frame', 63, -101, 20, 205, C.tealDk);
      rect('frame', -97, -105, 194, 23, C.teal, 5);
      rect('frame', -98, 95, 196, 15, C.teal, 4);
      rect('screw', -9, -82, 18, 94, C.blueLt);
      for (let i = 0; i < 10; i++) line('screw', [[-9, -78 + i * 8], [9, -72 + i * 8]], C.blue, 2);
      line('handle', [[-38, -40], [43, -40]], C.tealLt, 7);
      rect('bed', -99, 63, 198, 14, C.teal, 3);
      rect('type', -48, 53, 96, 10, C.blue, 1);
      for (let i = 0; i < 12; i++) rect('type', -45 + i * 8, 47, 5, 6, C.blueLt, 1);
      const phase = o.phase === undefined ? 0.5 + 0.5 * Math.sin(S.t * 1.5) : K.unit(o.phase, 0);
      rect('platen', -51, 12 + phase * 19, 102, 15, C.tealLt, 3);
      rect('connector', -6, 0, 12, 15 + phase * 19, C.blue, 2);
      for (const xx of [-76, 72]) for (const yy of [-91, 86]) dot('fasteners', xx, yy, 3, C.blueLt);
    }
    ctx.restore();
    if (S.labels) {
      spec.features.forEach((f, i) => { return window.EXPLAIN.parts.fragment(ctx,String(f.id),'group',null,()=>{
        const left = f.side === 'left', p = window.EXPLAIN.parts.progress(H.stage(S.p, i + 1, 3));
        H.callout(ctx, { x: x + f.point[0] * s, y: y + f.point[1] * s,
          lx: left ? 70 : 915, ly: left ? 240 : 505, text: f.text,
          color: H.hot(o, f.id) ? C.coral : C.amber }, p, S.t);
      }); });
      H.text(ctx, spec.note, 56, 676, S.p, { color: C.textDim });
    }
    ctx.restore();
  }
  K.register('histIcons', { draw, library, kinds });
})();
