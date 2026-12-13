/* EXPLAIN.robotKinematics.draw(ctx,V,{p,t,alpha,labels,mode:'forward'|'inverse',
     l1=2,l2=1.4,q1,q2,target:[x,y],highlight:'tip'|'first'|'second'}).
   fk(q1,q2,l1,l2) -> {elbow,tip}; ik(x,y,l1,l2) -> {reachable,singular,continuum,solutions}.
   World y up, radians CCW, q2 RELATIVE to first link. Interior IK: two branches.
   Boundaries: one distinct branch. Equal links at origin: infinite q1, one representative.
   Invalid lengths use defaults; nonfinite IK targets are unreachable. No joint limits/collisions. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.robotKit;
  function draw(ctx, V, options = {}) {
    const time=K.unit(options.p)*16,M=EXPLAIN.motion;
    const o = K.state({...options,p:1,t:16});
    if(P.build(P.progress(o.p))<=0||o.alpha<=0)return;
    return K.view(ctx,{view:V,alpha:o.alpha*FLAT.ease.out(P.build(P.progress(o.p)))},()=>{
    const l1 = H.length(o.l1, 2), l2 = H.length(o.l2, 1.4), scale = 300 / (l1 + l2), base = [360, 455];
    const inv = o.mode === 'inverse', q1 = K.number(o.q1,{fallback:Math.PI / 6}), q2 = K.number(o.q2,{fallback:Math.PI / 3});
    const def = H.fk2(q1, q2, l1, l2).tip;
    const target = Array.isArray(o.target) && o.target.length === 2 && o.target.every(Number.isFinite) ? o.target : def;
    const solution = H.ik2(...target, l1, l2);
    P.part(ctx, 'diagram', 'group', () => (H.part(ctx, o, 0, 3, ...base, () => {
      P.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[90, 455], [705, 455]], P.progress(1), { color: C.blueLt, width: 2 })));
      P.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[360, 590], [360, 153]], P.progress(1), { color: C.blueLt, width: 2 })));
      P.leaf(ctx, "x", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'x',x:716,y:465,p:P.progress(o.p),shadow:true})))); P.leaf(ctx, "y", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'y',x:337,y:147,p:P.progress(o.p),shadow:true}))));
      P.leaf(ctx, "0", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'0',x:333,y:500,p:P.progress(o.p),shadow:true, color: C.textDim }))));
      if (!inv) {
        const a = P.part(ctx, 'arm', 'group', () => (H.arm(ctx, base, scale, q1, q2, l1, l2)));
        P.leaf(ctx, "arc", 'mark', () => (H.arc(ctx, ...base, 58, 0, -q1, C.amber, 3, true)));
        P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [a.elbow, [a.elbow[0] + 83 * Math.cos(q1), a.elbow[1] - 83 * Math.sin(q1)]], C.blueLt, 2, 0.6, [6, 6])));
        P.leaf(ctx, "arc", 'mark', () => (H.arc(ctx, ...a.elbow, 51, -q1, -q1 - q2, C.amber, 3, true)));
        P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'θ₁',x:base[0] + 75,y:base[1] - 13,p:P.progress(o.p),shadow:true, color: C.amber }))));
        P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'θ₂',x:a.elbow[0] + 50,y:a.elbow[1] - 44,p:P.progress(o.p),shadow:true, color: C.amber }))));
        P.leaf(ctx, "l", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'L₁',x:(base[0] + a.elbow[0]) / 2 - 30,y:(base[1] + a.elbow[1]) / 2 - 24,p:P.progress(o.p),shadow:true}))));
        P.leaf(ctx, "l", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'L₂',x:a.elbow[0] - 60,y:(a.elbow[1] + a.tip[1]) / 2,p:P.progress(o.p),shadow:true}))));
        P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [a.tip, [a.tip[0], base[1]]], C.amber, 2, 0.5, [6, 6])));
        P.leaf(ctx, "endpoint-x-y", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{text:'Endpoint (x, y)',x:a.tip[0],y:a.tip[1],lx:72,ly:200,p:P.progress(o.p),t:o.t,color:FLAT.C.tealLt,labels:o.labels!==false}))));
        P.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, ...a.tip, 24, P.hot(null, o.highlight === 'tip'), o.t)));
      } else {
        solution.solutions.forEach((q, i) => { const _partC2402 = P.begin(ctx, i?'second':'first', 'group', undefined); try {
          const a = P.part(ctx, 'arm', 'group', () => (H.arm(ctx, base, scale, q.q1, q.q2, l1, l2, i ? C.blue : C.teal, 0.85)));
          P.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, ...a.elbow, 30, P.hot(null, o.highlight === (i ? 'second' : 'first')), o.t)));
        } finally { P.end(_partC2402); } });
        const tx = base[0] + target[0] * scale, ty = base[1] - target[1] * scale;
        if (tx >= 80 && tx <= 720 && ty >= 150 && ty <= 590) {
          P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[tx - 13, ty], [tx + 13, ty]], C.amber, 3))); P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[tx, ty - 13], [tx, ty + 13]], C.amber, 3)));
          P.leaf(ctx, "target-position", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{text:'Target position',x:tx,y:ty,lx:72,ly:200,p:P.progress(o.p),t:o.t,color:FLAT.C.tealLt,labels:o.labels!==false, color: C.amber }))));
        }
      }
    })));
    P.part(ctx, 'equations', 'group', () => (H.part(ctx, o, 1, 3, 980, 380, () => {
      if (!inv) {
        ['x = L₁ cos θ₁', '    + L₂ cos(θ₁ + θ₂)', 'y = L₁ sin θ₁', '    + L₂ sin(θ₁ + θ₂)'].forEach((s, i) => P.part(ctx, 'row-'+(i+1), 'row', () => (P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(s),x:790,y:247 + i * 65,p:P.progress(o.p),shadow:true})))))));
        P.leaf(ctx, "angles-position", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'Angles → position',x:790,y:560,p:P.progress(o.p),shadow:true, color: C.tealLt ,role:'annotation',labels:o.labels!==false}))));
      } else {
        const status = !solution.reachable ? 'Target is unreachable' : solution.continuum ? 'Infinitely many angles' : solution.singular ? 'One distinct branch' : 'Two angle solutions';
        P.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "solution-status") ? K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(status),x:790,y:235,p:P.progress(o.p),shadow:true, color: C.tealLt })) : undefined)));
        solution.solutions.forEach((q, i) => { const _partC3568 = P.begin(ctx, i?'second':'first', 'group', undefined); try {
          // Both angle pairs are fixed facts, visible before the mover highlights them.
          P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String('θ₁ = ' + (q.q1 * 180 / Math.PI).toFixed(1) + '°'),x:790,y:325 + i * 155,p:P.progress(o.p),shadow:true, color: i ? C.blueLt : C.tealLt }))));
          P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String('θ₂ = ' + (q.q2 * 180 / Math.PI).toFixed(1) + '°'),x:790,y:375 + i * 155,p:P.progress(o.p),shadow:true, color: i ? C.blueLt : C.tealLt }))));
        } finally { P.end(_partC3568); } });
      }
    })));
    if(inv){
      const tip=[base[0]+target[0]*scale,base[1]-target[1]*scale];
      solution.solutions.forEach((q,i)=>{
        const start=i?8:1.2,arrive=i?9.5:3.2,back=i?10.3:4.1,end=i?11.9:5.7;
        // One target enters the solver; its returned angles are checked along each rigid chain.
        M.mover(ctx,time,{start,end:arrive,path:[[tip[0]+22,tip[1]],[735,tip[1]],[770,300+i*155]]});
        M.arrival(ctx,F.seg(time,arrive,arrive+.4),[780,285+i*155,300,105]);
        M.mover(ctx,time,{start:back,end,path:[[980,i?575:408],[730,i?575:408],[360,i?550:408]],label:(q.q1*180/Math.PI).toFixed(1)+'°'});
        const a=H.fk2(q.q1,q.q2,l1,l2),elbow=[base[0]+a.elbow[0]*scale,base[1]-a.elbow[1]*scale];
        M.mover(ctx,time,{start:end,end:i?14:7.4,path:i?[[360,550],[395,520],[395,490],base,elbow,tip]:[[360,408],base,elbow,tip]});
        M.arrival(ctx,F.seg(time,i?14:7.4,i?14.5:7.9),{x:tip[0],y:tip[1],r:25});
      });
    }
    P.leaf(ctx, "planar-two-link-arm-is-relative-to-link-1", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'Planar two-link arm • θ₂ is relative to link 1',x:640,y:640,p:P.progress(o.p),shadow:true, align: 'center', color: C.textDim ,role:'annotation',labels:o.labels!==false}))));
    });
  }
  K.register('robotKinematics',{ draw, fk: H.fk2, ik: H.ik2 });
})();
