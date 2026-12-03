/* EXPLAIN.robotDof.draw(ctx,V,{p,t,alpha,labels,highlight:'shoulder'|'elbow'|'workspace',
     workspace=true,l1=1.4,l2=0.9,q1,q2}). Radians; positive angles CCW in world y-up.
   Exactly two independent revolute joints in a plane. Unrestricted joint angles,
   zero-width links for reachability; annulus is endpoint POSITION workspace only. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.robotKit;
  function draw(ctx, V, options = {}) {
    const o = H.options(options); if (!H.begin(ctx, V, o)) return;
    const l1 = H.length(o.l1, 1.4), l2 = H.length(o.l2, 0.9), scale = 205 / (l1 + l2);
    const q1 = H.num(o.q1, 0.35 + 0.12 * Math.sin(o.t)), q2 = H.num(o.q2, 1.1 + 0.12 * Math.sin(o.t * 0.7));
    const origin = [365, 390], inner = Math.abs(l1 - l2) * scale;
    window.EXPLAIN.parts.part(ctx, 'workspace', 'group', () => (H.part(ctx, o, 0, 3, ...origin, () => {
      if (o.workspace !== false) {
        ctx.fillStyle = F.rgba(C.teal, 0.18); ctx.beginPath(); ctx.arc(...origin, 205, 0, F.TAU); ctx.arc(...origin, inner, 0, F.TAU, true); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill('evenodd')));
        window.EXPLAIN.parts.leaf(ctx, "arc", 'mark', () => (H.arc(ctx, ...origin, 205, 0, F.TAU, C.tealLt, 2))); window.EXPLAIN.parts.leaf(ctx, "arc", 'mark', () => (H.arc(ctx, ...origin, inner, 0, F.TAU, C.blueLt, 2)));
        for (let i = 0; i < 24; i++) { const a = i / 24 * F.TAU; window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, origin[0] + 205 * Math.cos(a), origin[1] + 205 * Math.sin(a), 3, C.tealLt, 0.5))); }
      }
    })));
    window.EXPLAIN.parts.part(ctx, 'mechanism', 'group', () => (H.part(ctx, o, 1, 3, ...origin, () => {
      const a = window.EXPLAIN.parts.part(ctx, 'arm', 'group', () => (H.arm(ctx, origin, scale, q1, q2, l1, l2)));
      window.EXPLAIN.parts.leaf(ctx, "arc", 'mark', () => (H.arc(ctx, ...origin, 47, 0, -q1, C.amber, 3, true)));
      window.EXPLAIN.parts.leaf(ctx, "arc", 'mark', () => (H.arc(ctx, ...a.elbow, 37, -q1, -q1 - q2, C.amber, 3, true)));
      window.EXPLAIN.parts.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, ...origin, 36, window.EXPLAIN.parts.hot(null, o.highlight === 'shoulder'), o.t)));
      window.EXPLAIN.parts.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, ...a.elbow, 32, window.EXPLAIN.parts.hot(null, o.highlight === 'elbow'), o.t)));
      window.EXPLAIN.parts.leaf(ctx, "shoulder-angle", 'label', () => (H.call(ctx, 'Shoulder angle', ...origin, 790, 239, o, { sub: 'One independent coordinate' })));
      window.EXPLAIN.parts.leaf(ctx, "elbow-angle", 'label', () => (H.call(ctx, 'Elbow angle', ...a.elbow, 790, 382, o, { sub: 'One more coordinate' })));
      if (o.workspace !== false) window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'workspace', () => (H.call(ctx, 'Reachable positions', 365, 584, 790, 525, o, { sub: 'Full rotation; no obstacles' })));
    })));
    window.EXPLAIN.parts.part(ctx, 'dof-count', 'group', () => (H.part(ctx, o, 2, 3, 365, 625, () => {
      window.EXPLAIN.parts.leaf(ctx, "2-joints-2-dof", 'label', () => ((H.annotationEnabled(o, "dof-summary") ? H.text(ctx, '2 joints = 2 DOF', 365, 645, o, { align: 'center', color: C.tealLt }) : undefined)));
      window.EXPLAIN.parts.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, ...origin, 212, window.EXPLAIN.parts.hot(null, o.highlight === 'workspace'), o.t)));
    }))); ctx.restore();
  }
  H.register('robotDof', { draw, workspace: (l1 = 1.4, l2 = 0.9) => { l1 = H.length(l1, 1.4); l2 = H.length(l2, 0.9); return { inner: Math.abs(l1 - l2), outer: l1 + l2 }; } });
})();
