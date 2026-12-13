/* Motion review stills. Standalone: only the normal explain manifest is needed.
   One frame per case; fixed subject time; no browser loads; native parts adapters. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, M = EX.motion, C = F.C, S = M.shapes;
  const W = 1280, H = 720, V = { ox: 128, oy: 72, s: 0.8 }, clock = 2;
  const brainV = F.view(0.5, 0.34, 650), cellV = { ox: 640, oy: 350, s: 1.03 };
  const ground = ctx => F.ground(ctx, W, H, clock, { pool: 0.28, motes: { n: 24, seed: 82 } });
  const cards = (ctx, alpha = 1) => EX.peerReview.draw(ctx, V, { p: 1, t: clock, alpha, labels: true });
  const cardBox = { x: V.ox + 665 * V.s, y: V.oy + 185 * V.s, w: 245 * V.s, h: 100 * V.s };
  const drawBrain = (ctx, view = brainV, alpha = 1) => EX.brain.draw(ctx, view, { t: clock, alpha, stem: false, sparks: 0.28 });
  const drawCell = (ctx, p = 1) => EX.cell.draw(ctx, cellV, { p, t: clock, labels: false });
  const shots = {
    brain(ctx) { ground(ctx); drawBrain(ctx); },
    cell(ctx) { ground(ctx); drawCell(ctx); },
    chart(ctx) {
      ground(ctx);
      F.text(ctx, 'A chart can become the next shot', 110, 130, { size: 40 });
      EX.charts.draw(ctx, { ox: 0, oy: 0, s: 1 }, {
        type: 'bars', unit: 'illustrative units', values: [
          { label: 'Observe', value: 18 }, { label: 'Compare', value: 31 }, { label: 'Test', value: 44 }
        ]
      }, { x: 180, y: 230, w: 920, h: 300, p: 1, t: clock, labels: true });
    },
    timeline(ctx) { ground(ctx); EX.histTimeline.draw(ctx, V, { p: 1, t: clock, labels: true, pageSize: 4 }); },
    cards(ctx) { ground(ctx); cards(ctx); }
  };
  const clip = (ctx, b, fn, outside = false, radius = 16) => {
    ctx.save();
    try {
      ctx.beginPath(); if (outside) ctx.rect(0, 0, W, H);
      F.rrect(ctx, b.x, b.y, b.w, b.h, radius); ctx.clip(outside ? 'evenodd' : 'nonzero'); fn();
    } finally { ctx.restore(); }
  };
  const focus = EX.brain.anchor('pfc', brainV);
  const brainBox = { x: focus[0] - 88, y: focus[1] - 68, w: 176, h: 136 };

  const brainPart={id:'frontal',base:{t:clock,stem:false,sparks:0},draw:(c,o)=>EX.brain.draw(c,brainV,o)};
  const reviewPart={id:'review',base:{p:1,t:clock,labels:true},draw:(c,o)=>EX.peerReview.draw(c,V,o)};
  const nucleus={id:'nucleus',base:{p:1,t:clock,labels:false},draw:(c,o)=>EX.cell.draw(c,cellV,o)};
  const plantNucleus={id:'nucleus',base:{p:1,t:clock,labels:false,variant:'plant'},draw:(c,o)=>EX.cell.draw(c,{ox:800,oy:420,s:1.45},o)};
  function pull(ctx,p,brain=false,reverse=false){
    (reverse?M.putBackPart:M.pullOutPart)(ctx,p,{from:brain?brainPart:reviewPart,background:ground,
      to:{x:brain?1010:870,y:brain?350:380,scale:brain?1.12:2.35},shadow:{blur:24,y:18,alpha:.4}});
  }
  function unfold(ctx,p,reverse=false){
    (reverse?M.foldPart:M.unfoldPart)(ctx,p,{from:reviewPart,to:shots.cell,background:ground});
  }
  const somaV = { ox: 640, oy: 350, s: 3 };
  const somaControl = Array.from({ length: 12 }, (_, i) => {
    const a = i / 12 * F.TAU, r = EX.neuron.N.SOMA_R * (1 + 0.07 * Math.sin(3 * a + 0.7) + 0.02 * Math.sin(clock * 1.4 + i));
    return [640 + Math.cos(a) * r * 3, 350 + Math.sin(a) * r * 3];
  });
  const soma = F.sample(somaControl, true, 12), cell = S.ellipse(640, 350, 270 * 1.03, 210 * 1.03);
  const circle = S.circle(640, 350, 154), star = S.star(640, 350, 200, 88);
  const smallShapes = [S.circle(365, 350, 92), S.roundedBox(548, 258, 184, 184, 30), S.polygon(915, 350, 110, 6)];
  const blob = [[425,200],[550,188],[614,220],[722,190],[802,245],[785,312],[854,358],[786,407],[788,492],[679,522],[616,476],[527,493],[495,426],[418,395],[451,312]];
  const countryBox = S.box(475, 255, 330, 190);
  function drawSoma(ctx) {
    ctx.save(); try {
      ctx.beginPath(); F.line(ctx, soma); ctx.closePath(); ctx.clip();
      EX.neuron.draw(ctx, somaV, { t: clock, grow: 0, next: 0 });
    } finally { ctx.restore(); }
  }
  function fill(ctx, P, color) { ctx.fillStyle = color; ctx.beginPath(); F.line(ctx, P); ctx.closePath(); ctx.fill(); }
  function drawnCard(ctx) {
    EX.research.card(ctx, { p: 1, t: clock, labels: true }, 'region', 475, 255, 330, 190, 'A region', 0, 1, C.teal);
  }
  function drawnBlob(ctx) {
    fill(ctx, blob, C.blue); F.text(ctx, 'Region', 635, 360, { size: 36, align: 'center' });
    F.text(ctx, 'illustrative outline', 635, 405, { size: 25, align: 'center', color: C.blueLt });
  }
  function morph(ctx, which, p) {
    ground(ctx);
    if (which === 'circle-star') M.morph(ctx, circle, star, p, { fillA: C.teal, fillB: C.amber, via: C.amberCore, strokeA: C.tealLt, strokeB: C.amberCore });
    if (which === 'soma-cell') M.morph(ctx, soma, cell, p, { fillA: C.teal, fillB: C.navy, strokeA: C.tealLt, strokeB: C.tealLt, drawFrom: drawSoma, drawTo: drawCell });
    if (which === 'box-country') M.morph(ctx, countryBox, blob, p, { fillA: C.teal, fillB: C.blue, drawFrom: drawnCard, drawTo: drawnBlob });
    if (which === 'split' || which === 'merge') {
      M.morphMany([circle], smallShapes, which === 'merge' ? 1 - p : p).forEach(P => fill(ctx, P, C.teal));
    }
  }
  const cameraKeys = [
    { t: 0, V: brainV, ease: 'inOut' }, { t: 2, cx: 0.20, cy: 0.25, s: 1100, mode: 'pan' },
    { t: 4, cx: 0.80, cy: 0.25, s: 1100 }, { t: 6, V: brainV }
  ];
  function camera(ctx, t) { ground(ctx); drawBrain(ctx, M.camera(cameraKeys, t)); }
  function caption(ctx, title, sub, progress) {
    ctx.save();
    ctx.fillStyle = C.ink; ctx.fillRect(0, 652, W, 68);
    F.text(ctx, title, 36, 680, { size: 26 });
    F.text(ctx, sub, 36, 706, { size: 19, color: C.textDim });
    if (progress !== undefined) { ctx.fillStyle = C.tealLt; ctx.fillRect(0, 648, W * F.clamp(progress), 4); }
    ctx.restore();
  }

  const routes = {
    cut: ['chart', 'timeline'], crossfade: ['brain', 'cell'], dip: ['timeline', 'cards'],
    wipe: ['chart', 'cards'], iris: ['brain', 'cell'], push: ['cell', 'chart'],
    slide: ['cards', 'timeline'], 'zoom-into': ['brain', 'cell'], 'zoom-out': ['cell', 'brain'],
    lens: ['brain', 'cell'], 'focus-pull': ['cards', 'cell']
  };
  const cases = [];
  for (const kind of M.kinds) for (const p of [0.3, 0.65]) {
    const [from, to] = routes[kind];
    cases.push({ label: kind + ' / p=' + p, note: from + ' to ' + to + ' / real pack drawings',
      draw: ctx => M.transition(ctx, W, H, p, { kind, from: shots[from], to: shots[to], t: clock,
        focus, box: kind === 'zoom-into' || kind === 'zoom-out' ? brainBox : undefined, direction: kind === 'wipe' ? 'right' : 'left', soft: 90 }) });
  }
  for (const t of [0, 1, 2.8, 4.5, 6]) cases.push({ label: 'camera / t=' + t,
    note: 'Geometric zoom, then constant-scale pan, then return', draw: ctx => camera(ctx, t) });
  for (const which of ['circle-star', 'soma-cell', 'box-country', 'split']) for (const p of [0, 0.5, 1])
    cases.push({ label: 'morph ' + which + ' / p=' + p,
      note: which === 'soma-cell' ? 'Both real drawings remain visible during the morph; visual analogy only'
        : which === 'box-country' ? 'Generic region silhouette; no real country or border claim' : 'Arc-length matching / positional pairing',
      draw: ctx => morph(ctx, which, p) });
  cases.push({ label: 'morph merge / p=0.5', note: 'Three outlines returning to one', draw: ctx => morph(ctx, 'merge', 0.5) });
  for (const p of [0, 0.5, 1]) cases.push({ label: 'unfold / p=' + p, note: 'Real review card opens onto the exact full-frame cell shot', draw: ctx => unfold(ctx, p) });
  cases.push({ label: 'fold / p=0.5', note: 'Same unfold geometry in reverse', draw: ctx => unfold(ctx, 0.5, true) });
  for (const brain of [false, true]) for (const p of [0, 0.5, 1]) cases.push({
    label: 'pull-out ' + (brain ? 'brain region' : 'research card') + ' / p=' + p,
    note: brain ? 'Frontal lobe only / native lobe shape, matching gap, silhouette shadow' : 'Reviewers card lifted intact; rest dims',
    draw: ctx => pull(ctx, p, brain)
  });
  cases.push({ label: 'put-back / p=0.5', note: 'Research card returns to its original coordinates', draw: ctx => pull(ctx, 0.5, false, true) });
  for (const t of [0.45, 1.6, 3.4]) cases.push({
    label: 'stagger + build / t=' + t, note: 'Build on, hold, fade and drop; independent progress for each cell',
    draw(ctx) {
      ground(ctx);
      M.stagger(['First', 'Second', 'Third'], t, { in: 0.8, hold: 1.5, out: 1, step: 0.25, off: 'fade-drop' }).forEach(q => {
        EX.cell.draw(ctx, { ox: 260 + q.index * 380, oy: 350 + q.y, s: 0.5 }, { p: q.p, alpha: q.alpha, t: clock, labels: false });
        F.text(ctx, q.item, 260 + q.index * 380, 545, { align: 'center', size: 30, alpha: q.alpha });
      });
    }
  });
  // Boundary probes and direction variants for the reviewer; captions deliberately persist.
  for (const kind of ['wipe', 'zoom-into', 'lens', 'focus-pull']) for (const p of [0, 1])
    cases.push({ label: kind + ' endpoint / p=' + p, note: 'Only the corresponding full shot should be visible',
      draw: ctx => M.transition(ctx, W, H, p, { kind, from: shots.brain, to: shots.cell, focus }) });
  for (const direction of ['left', 'up', 'down']) cases.push({ label: 'wipe ' + direction + ' / p=0.5',
    note: 'Direction names the moving reveal edge; soft edge is 90 pixels',
    draw: ctx => M.transition(ctx, W, H, 0.5, { kind: 'wipe', direction, soft: 90, from: shots.chart, to: shots.cards }) });

  const adapters={
    pullOutPart:(c,p)=>M.pullOutPart(c,p,{...brainPart,background:ground,to:{x:1010,y:350,scale:1.12}}),
    putBackPart:(c,p)=>M.putBackPart(c,p,{from:nucleus,background:ground,to:{x:890,y:350,scale:2}}),
    unfoldPart:(c,p)=>M.unfoldPart(c,p,{from:brainPart,to:shots.cell,background:ground}),
    foldPart:(c,p)=>M.foldPart(c,p,{from:reviewPart,to:shots.cell,background:ground}),
    zoomIntoPart:(c,p)=>M.zoomIntoPart(c,W,H,p,{from:brainPart,to:shots.cell,background:ground}),
    zoomOutPart:(c,p)=>M.zoomOutPart(c,W,H,p,{from:brainPart,to:shots.cell,background:ground}),
    morphParts:(c,p)=>M.morphParts(c,p,{from:nucleus,to:plantNucleus,background:ground})
  };
  for(const [name,draw] of Object.entries(adapters))for(const p of [.5,1])cases.push({label:name+' / p='+p,note:name==='morphParts'?'Nucleus to nucleus; nucleolus paired by kind and id. Visual analogy.':'Native only/except and part transforms',draw:c=>draw(c,p)});
  cases.push({label:'fold full-frame start / p=0',note:'Identical full cell shot before the fold begins',draw:c=>unfold(c,0,true)});
  cases.push({label:'OKLab via / p=0.5',note:'Teal to amber through amberCore',draw:c=>morph(c,'circle-star',.5)});
  for (const t of [0,1,2.15,3,4.15,5.5]) cases.push({
    label:'mechanism mover / t='+t, note:'One shared token, result pill, rect and circle arrival; seekable history',
    draw(ctx) {
      ground(ctx);
      ctx.strokeStyle=C.tealLt;ctx.lineWidth=3;
      ctx.strokeRect(220,280,160,100);ctx.beginPath();ctx.arc(960,330,50,0,F.TAU);ctx.stroke();
      M.mover(ctx,t,{start:0,end:2,path:[[300,330],[640,330],[960,330]]});
      M.arrival(ctx,F.seg(t,2,2.3),{x:960,y:330,r:50});
      M.mover(ctx,t,{start:2.5,end:4,path:[[960,330],[640,450],[300,330]],label:'+1'});
      M.arrival(ctx,F.seg(t,4,4.3),[220,280,160,100]);
      if(t>=4.5)M.mover(ctx,t,{point:[300,330],echoes:0});
    }
  });
  // Append-only motion-type samples. Frames 0..86 retain their original calls.
  for(const t of [0,4.5,8,16])cases.push({label:'transformation / t='+t,note:'One persistent contour; three held stages; no token or dissolve',draw(ctx){
    M.transformation(ctx,t,{stages:[{label:'Round'},{label:'Square'},{label:'Star'}],draw(c,s){
      ground(c);const shapes=[circle,S.roundedBox(486,196,308,308,30),star];
      M.morph(c,shapes[s.from],shapes[s.to],s.p,{ease:'linear',fillA:C.teal,fillB:C.teal,strokeA:C.tealLt,strokeB:C.tealLt});
      F.text(c,s.label,640,590,{size:36,align:'center'});
    }});
  }});
  for(const t of [0,3.5,9,16])cases.push({label:'zoom / t='+t,note:'One selected part; camera in, isolated mechanism, camera home',draw(ctx){
    M.zoom(ctx,t,{from:brainPart,background:ground,soft:0,inside(c,s){
      ground(c);EX.dna.draw(c,{ox:640,oy:350,s:.9},{p:1,t:16,turn:0,unzip:s.p,labels:false});
    }});
  }});
  for(const t of [0,6,11,16])cases.push({label:'comparison / t='+t,note:'One layout and clock; only interest-on-interest differs',draw(ctx){
    ground(ctx);
    M.comparison(ctx,t,{setting:{label:'Interest earns interest',values:[false,true]},sample:(year,on)=>on?1000*1.1**year:1000*(1+.1*year),
      drawCopy(c,s){const x=100+s.index*620;
        F.text(c,'Interest earns interest: '+(s.settingValue?'YES':'NO'),x,220,{size:28});
        c.strokeStyle=C.tealLt;c.lineWidth=2;c.strokeRect(x,300,460,80);
        const common=s.values[0].value;c.fillStyle=C.teal;c.fillRect(x,300,common/4,80);
        if(s.index){c.fillStyle=C.amber;c.fillRect(x+common/4,300,s.gap/4,80);}
        F.text(c,'$'+s.value.toFixed(2),x,440,{size:40});
      },drawGap(c,s){F.text(c,'Gap: $'+s.gap.toFixed(2),640,560,{size:40,color:C.amber,align:'center'});}});
  }});
  window.SCENE = {
    explain: true, fps: 24, duration: cases.length / 24,
    draw(ctx, t, frame) {
      const index = Math.max(0, Math.min(cases.length - 1, Math.floor(Number.isFinite(frame) ? frame : 0))), c = cases[index];
      c.draw(ctx); caption(ctx, String(index).padStart(2, '0') + ' / ' + c.label, c.note);
    },
    info: () => ({ kind: 'motion review stills', visualReview: 'pending',
      frames: cases.map((c, frame) => ({ frame, label: c.label })) })
  };
})();
