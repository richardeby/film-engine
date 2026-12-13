/* EXPLAIN.reconnaissance.draw(ctx,V,{p,t,labels,highlight,alpha,
     mode:'u2'|'corona',exposure=1,returnProgress=1,title,subtitle}).
   Reusable schematic aircraft/camera and satellite/film-return assemblies.
   highlight ids u2: wings,camera,film; corona: satellite,capsule,recovery.
   exposure reveals an illustrative photo footprint. returnProgress 0..1
   moves the release capsule to the middle station; the final station repeats
   that capsule at recovery (sequence diagram, not simultaneous spacecraft).
   Silhouettes and terrain are symbolic; no route, altitude or speed data. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.intel2, C = F.C,K=EX.kit;
  function airplane(ctx, x, y, scale, longWings, film=1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(scale * 0.62, scale);
    const span = longWings ? 172 : 132;
    // Plan view: long narrow wings, slim fuselage, horizontal stabilizer.
    const pts = [[-165,-10],[-150,-16],[-134,-55],[-115,-60],[-118,-13],
      [-35,-14],[-12,-span],[15,-span-4],[24,-14],[156,-10],[183,0],
      [156,10],[24,14],[15,span+4],[-12,span],[-35,14],[-118,13],
      [-115,60],[-134,55],[-150,16],[-165,10]];
    ctx.fillStyle = C.teal; ctx.beginPath(); F.line(ctx, pts); ctx.closePath(); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill()));
    H.line(ctx, [[-146,0],[148,0]], C.tealLt, 3);
    H.line(ctx, [[0,-span+12],[9,-22]], C.tealLt, 3);
    H.line(ctx, [[0,span-12],[9,22]], C.tealLt, 3);
    H.box(ctx, 92, -8, 26, 16, C.blueLt);
    H.dot(ctx, 15, 0, 10, C.ink); H.dot(ctx, 15, 0, 5*film, C.amber);
    if (!longWings) for (const k of [-1,1]) {
      H.box(ctx, -28, k * 43 - 7, 38, 14, C.blue);
      H.line(ctx, [[10,k*43-15],[10,k*43+15]], C.blueLt, 3);
    }
    ctx.restore();
  }
  function capsule(ctx, x, y, scale = 1, film=1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
    H.box(ctx, -30, -29, 60, 54, C.tealDk, C.tealLt);
    ctx.fillStyle = C.blue; ctx.beginPath(); ctx.moveTo(-40, 25); ctx.lineTo(40, 25);
    ctx.quadraticCurveTo(30, 48, 0, 48); ctx.quadraticCurveTo(-30, 48, -40, 25); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill()));
    H.dot(ctx, 0, -2, 6+9*film, C.amber); H.dot(ctx, 0, -2, 6, C.ink);
    for (const sign of [-1,1]) H.line(ctx, [[sign*23,-17],[sign*23,12]], C.blueLt, 3);
    ctx.restore();
  }
  function u2(ctx, s) {
    const cameraX = 415 + 15 * 0.62;
    H.heading(ctx, s, s.title || 'Reconnaissance · U-2', s.subtitle || 'Photographic reconnaissance aircraft · schematic plan view');
    window.EXPLAIN.parts.part(ctx,String("aircraft"),'region',()=> (H.part(ctx, s.p, 0, 4, 415, 365, () => airplane(ctx, 415, 365, 1, true))));
    window.EXPLAIN.parts.part(ctx,String("exposure"),'region',()=> (H.part(ctx, s.p, 1, 4, 430, 520, () => {
      const e = K.unit(s.exposure);
      ctx.fillStyle = F.rgba(C.amber, 0.09 * e); ctx.beginPath(); F.line(ctx, [[cameraX,365],[290,600],[615,600]]); ctx.closePath(); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill()));
      H.box(ctx, 285, 555, 340, 65, C.tealDk);
      for (let i = 0; i < 7; i++) H.box(ctx, 302 + i * 44, 572, 28, 23 + i % 2 * 8, C.blue);
      H.line(ctx, [[296,606],[608,566]], C.tealLt, 2);
      if (e > 0) H.line(ctx, [[310,563],[600,563],[600,610],[310,610],[310,563]], C.amber, 3, e);
    })));
    const path = [[465,385],[710,420],[825,420]];
    window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx, path, window.EXPLAIN.parts.progress(F.stagger(s.p, 1, 3)), { color: C.amber, width: 3 })));
    H.packet(ctx, path, s.t, window.EXPLAIN.parts.progress(F.stagger(s.p, 1, 3)));
    window.EXPLAIN.parts.part(ctx,String("film"),'region',()=> (H.part(ctx, s.p, 2, 3, 1010, 430, () => {
      H.box(ctx, 850, 350, 340, 175, C.ink, C.blueLt);
      for (let i = 0; i < 7; i++) for (const y of [361,506]) H.box(ctx, 864 + i * 46, y, 25, 9, C.blueLt);
      for (let i = 0; i < 3; i++) {
        H.box(ctx, 868 + i * 105, 384, 91, 102, C.tealDk);
        H.line(ctx, [[879+i*105,469],[904+i*105,411],[947+i*105,458]], C.tealLt, 3);
      }
    })));
    H.call(ctx, s, 'wings', 418, 195, 60, 211, 'Long wings');
    H.call(ctx, s, 'camera', cameraX, 365, 760, 211, 'Camera beneath', 'the fuselage');
    H.call(ctx, s, 'film', 1015, 513, 830, 582, 'Photographic film');
    H.note(ctx, s, 'Symbolic terrain and proportions; not to scale.');
  }
  function corona(ctx, s) {
    H.heading(ctx, s, s.title || 'Reconnaissance · CORONA', s.subtitle || '1960–1972 · schematic film-return sequence');
    window.EXPLAIN.parts.part(ctx,String("satellite"),'region',()=> (H.part(ctx, s.p, 0, 3, 245, 365, () => {
      H.box(ctx, 95, 320, 260, 90, C.tealDk, C.tealLt);
      H.box(ctx, 110, 335, 170, 60, C.teal);
      for (let i = 0; i < 5; i++) H.line(ctx, [[125+i*31,337],[125+i*31,392]], F.rgba(C.blueLt, 0.4), 2);
      H.dot(ctx, 316, 365, 24, C.blue); H.dot(ctx, 316, 365, 13, C.ink);
      H.line(ctx, [[120,320],[90,282]], C.blueLt, 3);
      H.line(ctx, [[120,410],[90,450]], C.blueLt, 3);
      H.dot(ctx, 185, 365, 20, C.amber); H.dot(ctx, 185, 365, 7, C.ink);
    })));
    const q = K.unit(s.returnProgress), cx = F.lerp(392, 635, F.ease.inOut(q)), cy = F.lerp(365, 405, F.ease.inOut(q));
    window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx, [[370,365],[505,380],[580,399]], window.EXPLAIN.parts.progress(F.stagger(s.p, 1, 3)), { color: C.amber, width: 3 })));
    window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx, [[695,405],[780,405],[875,405]], window.EXPLAIN.parts.progress(F.stagger(s.p, 2, 3)), { color: C.amber, width: 3 })));
    window.EXPLAIN.parts.part(ctx,String("capsule"),'region',()=> (H.part(ctx, s.p, 1, 3, cx, cy, () => {capsule(ctx, cx, cy, 1,H.effect(s.clock,5,6));EX.motion.arrival(ctx,F.seg(s.clock,5,(5)+.3),[cx-40,cy-29,80,77]);})));
    window.EXPLAIN.parts.part(ctx,String("recovery"),'region',()=> (H.part(ctx, s.p, 2, 3, 1020, 380, () => {
      // Canopy, shroud lines, capsule, and a symbolic aircraft pickup line.
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(985, 310, 87, Math.PI, F.TAU); ctx.closePath(); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill()));
      for (let i = 0; i < 5; i++) H.line(ctx, [[904+i*40,310],[985,387]], C.blueLt, 2);
      H.line(ctx, [[985,310],[985,386]], C.tealLt, 2);
      capsule(ctx, 985, 410, 0.65,H.effect(s.clock,9.5,10.5));
      EX.motion.arrival(ctx,F.seg(s.clock,9.5,(9.5)+.3),[955,386,60,56]);
      airplane(ctx, 1095, 486, 0.48, false,H.effect(s.clock,14,15));
      EX.motion.arrival(ctx,F.seg(s.clock,14,(14)+.3),[1040,420,112,135]);
      H.line(ctx, [[1049,486],[943,462],[985,365]], C.amber, 3);
    })));
    window.EXPLAIN.parts.part(ctx,'capsule','region',()=>{
      EX.motion.mover(ctx,s.clock,{start:2,end:5,path:[[316,365],[370,365],[505,380],[cx,cy-2]]});
      EX.motion.mover(ctx,s.clock,{start:6.5,end:9.5,path:[[cx,cy-2],[780,405],[985,408]],label:'Film'});
    });
    window.EXPLAIN.parts.part(ctx,'recovery','region',()=>{
      EX.motion.mover(ctx,s.clock,{start:11,end:14,path:[[985,408],[943,462],[1049,486],[1099,486]],label:'Film'});
    });
    H.call(ctx, s, 'satellite', 240, 320, 60, 209, 'Camera satellite');
    H.call(ctx, s, 'capsule', cx, cy - 29, 495, 209, 'Film capsule');
    H.call(ctx, s, 'recovery', 985, 269, 925, 194, 'Parachute');
    H.call(ctx, s, 'recovery', 955, 453, 880, 585, 'Mid-air recovery');
    H.note(ctx, s, 'Film returned to Earth; no digital image downlink.');
  }
  function draw(ctx, V, o) { H.scene(ctx, V, o && o.mode === 'corona' ? H.mechanism(o) : o, s => s.mode === 'corona' ? corona(ctx, s) : u2(ctx, s)); }
  EX.reconnaissance = { draw, airplane, capsule }; window.EXPLAIN.parts.attach(EX.reconnaissance,'reconnaissance'); EX.pieces.reconnaissance = EX.reconnaissance;
})();
