/* EXPLAIN.fermi.draw(ctx,V,{p,t,alpha,labels,highlight,branches})
   branches: up to six {id,lines:[shortLine,shortLine]}; same neutral style.
   Highlight id. Layout is reusable for any question/hypothesis tree.
   Default proposals are neither exhaustive, exclusive nor ranked; the equal
   branches do not encode probabilities. All endings remain open questions. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, H = EX.seti;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  const BRANCHES = [
    { id: 'rare', lines: ['Life or intelligence', 'may be rare'] },
    { id: 'short', lines: ['Detectable phases', 'may be brief'] },
    { id: 'distance', lines: ['Distances may', 'limit contact'] },
    { id: 'search', lines: ['Our search may', 'be too limited'] },
    { id: 'quiet', lines: ['Others may', 'remain quiet'] },
    { id: 'timing', lines: ['We may not', 'overlap in time'] },
  ];
  function draw(ctx, V, input = {}) {
    const o = K.state({...input,p:1},{labels:'boolean'}); return K.view(ctx,{view:V,alpha:o.alpha,skip:pr(o.p || bd(o.p))<=0||o.alpha<=0},()=>{
    const time=16*K.unit(input.p);
    const branches = Array.isArray(o.branches) && o.branches.length ? o.branches.slice(0, 6) : BRANCHES;
    K.scope(ctx,O.heading,() => (H.heading(ctx, o, 'The Fermi paradox', '“Where is everybody?”')));
    K.scope(ctx,{...O.region,id:"question"},() => (H.item(ctx, o, 0, 7, 640, 210, () => {
      K.marker(ctx,{x:0,y:0,rx:46,fill:F.rgba(C.tealDk,1),isolate:false,part:O.circle}); K.marker(ctx,{x:0,y:0,rx:47,fill:null,isolate:false,stroke:F.rgba(C.tealLt,0.7 + 0.1 * Math.sin(16 * 1.5)),part:O.ring});
      K.scope(ctx,{...O.label,id:"?"},() => (H.content(ctx, o, '?', 0, 18, { size: 54, align: 'center' })));
    })));
    branches.forEach((raw, i) => { return K.scope(ctx,{...O.region,id:raw.id},() => {
      const d = raw || {}, col = H.hot(o,d.id) ? C.coral : C.tealLt;
      const x = 230 + i % 3 * 410, y = i < 3 ? 365 : 550, q = K.progress(o.p || bd(o.p),{...O.progress,i:i + 1,n:7});
      const elbowY = i < 3 ? 284 : 465;
      // Lower-row leaders travel in gutters, avoiding the upper-row text.
      const route = i < 3 ? [[640, 256], [640, elbowY], [x, elbowY], [x, y - 60]] :
        [[640, 256], [i === 3 ? 25 : i === 5 ? 1255 : 435, 277], [i === 3 ? 25 : i === 5 ? 1255 : 435, elbowY], [x, elbowY], [x, y - 60]];
      if (q > 0) K.path(ctx,{...O.path12,points:F.sub(F.poly(route), 0, F.ease.out(q)),stroke:F.rgba(col,0.55)});
      K.scope(ctx,{...O.region,id:"card"},() => (H.item(ctx, o, i + 1, 7, x, y, () => {
        K.box(ctx,{x:-185,y:-55,w:370,h:125,fill:F.rgba(C.ink,0.7),radius:22,isolate:false,part:O.box});
        K.marker(ctx,{x:0,y:-55,rx:6,fill:F.rgba(col,1),isolate:false,part:O.circle});
        const lines = Array.isArray(d.lines) ? d.lines.slice(0, 2) : ['Possible answer', 'Unconfirmed'];
        lines.forEach((line, j) => K.scope(ctx,{...O.region,id:"line-" + j},() => (H.content(ctx, o, line, 0, -4 + j * 45, { align: 'center' }))));
        if (H.hot(o,d.id)) K.path(ctx,{...O.path12,points:[[-150, 57], [150, 57]],stroke:F.rgba(col,0.8 + 0.1 * Math.sin(16 * 2))});
      })));
      // One question visits each existing proposal rail, then returns still
      // a question. Arrival means attention, never confirmation or probability.
      const start=1.1+i*2.25;
      EX.motion.mover(ctx,time,{start,end:start+.95,path:route});
      EX.motion.arrival(ctx,F.seg(time,start+.95,start+1.3),[x-185,y-55,370,125]);
      // Stop below the central glyph so the full-size result pill stays clear.
      EX.motion.mover(ctx,time,{start:start+1.3,end:start+2.15,path:[...route.slice(1).reverse(),[640,270]],label:'?'});
    }); });
    K.scope(ctx,{...O.label,id:"Proposals, not findings • unranked, overlapping, incomplete"},() => (H.note(ctx, o, 'Proposals, not findings • unranked, overlapping, incomplete')));
    });
  }
  K.register('fermi',{ draw, BRANCHES });
})();
