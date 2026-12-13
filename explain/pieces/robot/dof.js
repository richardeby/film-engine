/* EXPLAIN.robotDof.draw(ctx,V,{p,t,alpha,labels,highlight:'shoulder'|'elbow'|'workspace',
     workspace=true,l1=1.4,l2=0.9,q1,q2}). Radians; positive angles CCW in world y-up.
   Exactly two independent revolute joints in a plane. Unrestricted joint angles,
   zero-width links for reachability; annulus is endpoint POSITION workspace only. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.robotKit;
  function draw(ctx, V, options = {}) {
    const o = K.state(options);
    if(P.build(P.progress(o.p))<=0||o.alpha<=0)return;
    return K.view(ctx,{view:V,alpha:o.alpha*FLAT.ease.out(P.build(P.progress(o.p)))},()=>{
    const l1 = H.length(o.l1, 1.4), l2 = H.length(o.l2, 0.9), scale = 205 / (l1 + l2);
    const q1 = K.number(o.q1,{fallback:0.35 + 0.12 * Math.sin(o.t)}), q2 = K.number(o.q2,{fallback:1.1 + 0.12 * Math.sin(o.t * 0.7)});
    const origin = [365, 390], inner = Math.abs(l1 - l2) * scale;
    P.part(ctx, 'workspace', 'group', () => (H.part(ctx, o, 0, 3, ...origin, () => {
      if (o.workspace !== false) {
        ctx.fillStyle = F.rgba(C.teal, 0.18); ctx.beginPath(); ctx.arc(...origin, 205, 0, F.TAU); ctx.arc(...origin, inner, 0, F.TAU, true); P.leaf(ctx, "surface", 'mark', () => (ctx.fill('evenodd')));
        P.leaf(ctx, "arc", 'mark', () => (H.arc(ctx, ...origin, 205, 0, F.TAU, C.tealLt, 2))); P.leaf(ctx, "arc", 'mark', () => (H.arc(ctx, ...origin, inner, 0, F.TAU, C.blueLt, 2)));
        for (let i = 0; i < 24; i++) { const a = i / 24 * F.TAU; P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, origin[0] + 205 * Math.cos(a), origin[1] + 205 * Math.sin(a), 3, C.tealLt, 0.5))); }
      }
    })));
    P.part(ctx, 'mechanism', 'group', () => (H.part(ctx, o, 1, 3, ...origin, () => {
      const a = P.part(ctx, 'arm', 'group', () => (H.arm(ctx, origin, scale, q1, q2, l1, l2)));
      P.leaf(ctx, "arc", 'mark', () => (H.arc(ctx, ...origin, 47, 0, -q1, C.amber, 3, true)));
      P.leaf(ctx, "arc", 'mark', () => (H.arc(ctx, ...a.elbow, 37, -q1, -q1 - q2, C.amber, 3, true)));
      P.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, ...origin, 36, P.hot(null, o.highlight === 'shoulder'), o.t)));
      P.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, ...a.elbow, 32, P.hot(null, o.highlight === 'elbow'), o.t)));
      P.leaf(ctx, "shoulder-angle", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{text:'Shoulder angle',x:origin[0],y:origin[1],lx:790,ly:239,p:P.progress(o.p),t:o.t,color:FLAT.C.tealLt,labels:o.labels!==false, sub: 'One independent coordinate' }))));
      P.leaf(ctx, "elbow-angle", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{text:'Elbow angle',x:a.elbow[0],y:a.elbow[1],lx:790,ly:382,p:P.progress(o.p),t:o.t,color:FLAT.C.tealLt,labels:o.labels!==false, sub: 'One more coordinate' }))));
      if (o.workspace !== false) P.link(ctx, 'caption', 'label', 'workspace', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{text:'Reachable positions',x:365,y:584,lx:790,ly:525,p:P.progress(o.p),t:o.t,color:FLAT.C.tealLt,labels:o.labels!==false, sub: 'Full rotation; no obstacles' }))));
    })));
    P.part(ctx, 'dof-count', 'group', () => (H.part(ctx, o, 2, 3, 365, 625, () => {
      P.leaf(ctx, "2-joints-2-dof", 'label', () => ((H.annotationEnabled(o, "dof-summary") ? K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'2 joints = 2 DOF',x:365,y:645,p:P.progress(o.p),shadow:true, align: 'center', color: C.tealLt })) : undefined)));
      P.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, ...origin, 212, P.hot(null, o.highlight === 'workspace'), o.t)));
    })));
    });
  }
  K.register('robotDof',{ draw, workspace: (l1 = 1.4, l2 = 0.9) => { l1 = H.length(l1, 1.4); l2 = H.length(l2, 0.9); return { inner: Math.abs(l1 - l2), outer: l1 + l2 }; } });
})();
