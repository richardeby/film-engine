/* Forty-second silent motion reel. Standalone; normal explain manifest only.
   Review fixtures are deliberately local to each scene: no extra runtime loader.
   All camera and piece states are seekable functions of the requested time. */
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

  // The time ranges are contiguous; each next move begins at the previous end drawing.
  const beats = [
    { at: 0, dur: 2, what: 'camera' }, { at: 2, dur: 2, what: 'zoom-into' },
    { at: 4, dur: 2, what: 'lens' }, { at: 6, dur: 2, what: 'push' },
    { at: 8, dur: 2, what: 'slide' }, { at: 10, dur: 2, what: 'focus-pull' },
    { at: 12, dur: 2, what: 'iris' }, { at: 14, dur: 2, what: 'wipe' },
    { at: 16, dur: 2, what: 'dip' }, { at: 18, dur: 2, what: 'crossfade' },
    { at: 20, dur: 1, what: 'cut' }, { at: 21, dur: 2, what: 'zoom-out' },
    { at: 23, dur: 3, what: 'cell to soma' }, { at: 26, dur: 2, what: 'soma to star' },
    { at: 28, dur: 2, what: 'one to three' }, { at: 30, dur: 2, what: 'shapes to cards' },
    { at: 32, dur: 2, what: 'unfold' }, { at: 34, dur: 2, what: 'fold' },
    { at: 36, dur: 2, what: 'pull-out' }, { at: 38, dur: 2, what: 'put-back' },
    { at: 40, dur: 6, what: 'mechanism mover' }
  ];
  const schedule = M.beatSheet(beats);
  const routes = {
    'zoom-into': ['brain', 'cell'], lens: ['cell', 'chart'], push: ['chart', 'timeline'],
    slide: ['timeline', 'cards'], 'focus-pull': ['cards', 'brain'], iris: ['brain', 'cell'],
    wipe: ['cell', 'chart'], dip: ['chart', 'timeline'], crossfade: ['timeline', 'cards'],
    cut: ['cards', 'brain'], 'zoom-out': ['brain', 'cell']
  };
  function triple(ctx) { ground(ctx); smallShapes.forEach(P => fill(ctx, P, C.teal)); }
  window.SCENE = {
    explain: true, fps: 24, duration: 46,
    beats: Object.fromEntries(beats.map(b => [b.what, b.at])),
    cues: () => [],
    draw(ctx, t) {
      t = Math.max(0, Math.min(46, Number.isFinite(t) ? t : 0));
      const all = schedule(t), beat = all.find(b => b.active) || all[all.length - 1], p = beat.p, what = beat.what;
      let note = 'Shared motion / base, bio, connect, histkit and research';
      if (routes[what]) {
        const [a, b] = routes[what];
        M.transition(ctx, W, H, p, { kind: what, from: shots[a], to: shots[b], t: clock,
          focus, box: what === 'zoom-into' ? brainBox : undefined, soft: 90,
          direction: what === 'wipe' ? 'right' : 'left' });
        note = a + ' to ' + b;
      } else if (what === 'camera') {
        // An out-and-back view lands exactly on the brain shot used at t=2.
        ground(ctx);
        drawBrain(ctx, M.camera([{ t: 0, V: brainV }, { t: 1, cx: 0.34, cy: 0.3, s: 850 }, { t: 2, V: brainV }], t));
      } else if (what === 'cell to soma') {
        morph(ctx, 'soma-cell', 1 - p); note = 'Visual analogy between drawings; not a biological transformation';
      } else if (what === 'soma to star') {
        ground(ctx); M.morph(ctx, soma, star, p, { fillA: C.teal, fillB: C.amber, via: C.amberCore, drawFrom: drawSoma, drawTo: c => fill(c, star, C.amber) });
        note = 'The real soma and star crossfade through the changing outline';
      } else if (what === 'one to three') {
        ground(ctx); M.morphMany([star], smallShapes, p).forEach(P => fill(ctx, P, M.mixColor(C.amber, C.teal, F.ease.inOut(p), {via:C.amberCore})));
        note = 'One outline partitions, then separates into three';
      } else if (what === 'shapes to cards') {
        M.transition(ctx, W, H, p, { kind: 'crossfade', from: triple, to: shots.cards });
      } else if (what === 'unfold' || what === 'fold') {
        unfold(ctx, p, what === 'fold'); note = 'The real review card unfolds onto the full-frame cell shot';
      } else if (what === 'pull-out' || what === 'put-back') {
        // Finish the return before the last frame so the reel holds the exact resting card.
        pull(ctx, what === 'put-back' ? F.seg(t, 38, 39.65) : p, false, what === 'put-back');
        note = 'Lift the Reviewers card, dim the rest, then return it exactly';
      }
      if(what==='mechanism mover'){
        ground(ctx);const time=t-40;
        ctx.strokeStyle=C.tealLt;ctx.lineWidth=3;ctx.strokeRect(220,280,160,100);
        ctx.beginPath();ctx.arc(960,330,50,0,F.TAU);ctx.stroke();
        M.mover(ctx,time,{start:0,end:2,path:[[300,330],[640,330],[960,330]]});
        M.arrival(ctx,F.seg(time,2,2.3),{x:960,y:330,r:50});
        M.mover(ctx,time,{start:2.5,end:4,path:[[960,330],[640,450],[300,330]],label:'+1'});
        M.arrival(ctx,F.seg(time,4,4.3),[220,280,160,100]);
        if(time>=4.5)M.mover(ctx,time,{point:[300,330],echoes:0});
        note='Shared token / measured result pill / arrival emphasis';
      }
      caption(ctx, what + ' / ' + t.toFixed(2) + ' s', note, Math.min(t / 40,1));
    },
    info: () => ({ kind: 'silent motion reel', duration: 46, fps: 24, frames: 1104,
      packs: ['base', 'bio', 'connect', 'histkit', 'research'], beats, visualReview: 'pending' })
  };
})();
