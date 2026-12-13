/* EXPLAIN.robotSlam.draw(ctx,V,{p,t,alpha,labels,progress:0..1,correction:0..1,
     highlight:'pose'|'map'|'loop',trajectory:[[x,y],...],landmarks:[[x,y],...]}).
   Inputs in local map px [0..620,0..400]. Toy estimates with known illustrative drift.
   correction blends that drift away after a loop match; NOT a SLAM solver.
   Rays indicate associated observations, not a physical lidar simulation.
   Pose ellipses are illustrative, not statistical confidence intervals. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.robotKit;
  const trajectory = [[70, 285], [180, 260], [280, 140], [420, 120], [450, 260], [290, 325], [125, 295]];
  const landmarks = [[100, 60], [290, 45], [560, 110], [535, 335], [35, 355]];
  const points = (input, fallback, min) => Array.isArray(input) && input.length >= min && input.length <= 200 && input.every(p => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite) && p[0] >= 0 && p[0] <= 620 && p[1] >= 0 && p[1] <= 400) ? input : fallback;
  function estimate(path, marks, progress, correction) {
    path = points(path, trajectory, 2); marks = points(marks, landmarks, 1);
    const last = Math.min(path.length - 1, Math.floor(K.number(progress,{min:0,max:1}) * (path.length - 1))), c = K.number(correction,{min:0,max:1});
    const drift = i => [i / (path.length - 1) * 50 * (1 - c), -i / (path.length - 1) * 35 * (1 - c)];
    const poses = path.slice(0, last + 1).map((p, i) => { const d = drift(i); return [p[0] + d[0], p[1] + d[1]]; });
    const map = marks.map(p => {
      let observer = -1;
      for (let i = 0; i <= last; i++) if (Math.hypot(path[i][0] - p[0], path[i][1] - p[1]) < 340) { observer = i; break; }
      const d = drift(Math.max(0, observer)); return { seen: observer >= 0, point: [p[0] + d[0], p[1] + d[1]] };
    });
    return { poses, map, last };
  }
  function draw(ctx, V, options = {}) {
    const o = K.state(options);
    if(P.build(P.progress(o.p))<=0||o.alpha<=0)return;
    return K.view(ctx,{view:V,alpha:o.alpha*FLAT.ease.out(P.build(P.progress(o.p)))},()=>{
    const path = points(o.trajectory, trajectory, 2), marks = points(o.landmarks, landmarks, 1);
    const progress = K.number(o.progress,{fallback:F.clamp(o.t / 8),min:0,max:1}), correction = K.number(o.correction,{min:0,max:1});
    const est = estimate(path, marks, progress, correction), to = p => [80 + p[0], 175 + p[1]], robot = to(est.poses[est.last]);
    P.part(ctx, 'map', 'group', () => (H.part(ctx, o, 0, 3, 390, 390, () => {
      P.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, 65, 155, 700, 465, C.ink, 24, 0.4)));
      for (let x = 90; x < 750; x += 50) { const _partC2386=P.begin(ctx,'grid-x-'+x,'axis',undefined); try {P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, 170], [x, 603]], C.blueLt, 1, 0.10)));} finally {P.end(_partC2386);}}
      for (let y = 180; y < 610; y += 50) { const _partC2481=P.begin(ctx,'grid-y-'+y,'axis',undefined); try {P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[80, y], [750, y]], C.blueLt, 1, 0.10)));} finally {P.end(_partC2481);}}
      P.leaf(ctx, "line", 'edge', () => (H.line(ctx, est.poses.map(to), C.blueLt, 4, 0.85)));
      est.poses.forEach((p, i) => P.part(ctx, 'pose-'+(i+1), 'node', () => (P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, ...to(p), i === est.last ? 0 : 5, C.blueLt))))));
      est.map.forEach((m, i) => { const _partC2750 = P.begin(ctx, 'landmark-'+(i+1), 'node', undefined); try {
        if (!m.seen) return;
        const pt = to(m.point); P.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, pt[0] - 10, pt[1] - 10, 20, 20, C.tealLt, 5)));
        if (Math.hypot(path[est.last][0] - marks[i][0], path[est.last][1] - marks[i][1]) < 340) P.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [robot, pt], o.t + i * 0.7, P.progress(o.p))));
        P.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, ...pt, 19, P.hot(null, o.highlight === 'map'), o.t)));
      } finally { P.end(_partC2750); } });
      if (est.last === path.length - 1) {
        const firstPose = to(est.poses[0]);
        P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [robot, firstPose], C.coral, 4, 0.8, [8, 7])));
        P.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, (robot[0] + firstPose[0]) / 2, (robot[1] + firstPose[1]) / 2, 34, P.hot(null, o.highlight === 'loop'), o.t)));
      }
    })));
    P.part(ctx, 'pose', 'group', () => (H.part(ctx, o, 1, 3, ...robot, () => {
      ctx.strokeStyle = F.rgba(C.blueLt, 0.5); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(...robot, 40 + (1 - correction) * 24, 25 + (1 - correction) * 17, -0.3, 0, F.TAU); P.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, ...robot, 24, C.teal))); P.leaf(ctx, "joint", 'mark', () => (H.joint(ctx, ...robot, 12)));
      const prev = path[Math.max(0, est.last - 1)], curr = path[est.last];
      const a = est.last ? Math.atan2(curr[1] - prev[1], curr[0] - prev[0]) : 0;
      P.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [robot, [robot[0] + 45 * Math.cos(a), robot[1] + 45 * Math.sin(a)]], P.progress(1), { color: C.tealLt, width: 4 })));
      P.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, ...robot, 31, P.hot(null, o.highlight === 'pose'), o.t)));
    })));
    P.link(ctx, 'caption', 'label', 'pose', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{text:'Pose estimate',x:robot[0],y:robot[1],lx:825,ly:230,p:P.progress(o.p),t:o.t,color:FLAT.C.tealLt,labels:o.labels!==false, sub: 'Position + heading' }))));
    const first = est.map.find(m => m.seen);
    if (first) P.link(ctx, 'caption', 'label', 'map', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{text:'Map estimate',x:to(first.point)[0],y:to(first.point)[1],lx:825,ly:375,p:P.progress(o.p),t:o.t,color:FLAT.C.tealLt,labels:o.labels!==false, sub: 'Landmark positions' }))));
    if (est.last === path.length - 1) P.leaf(ctx, "loop-match", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{text:'Loop match',x:to(est.poses[0])[0],y:to(est.poses[0])[1],lx:825,ly:520,p:P.progress(o.p),t:o.t,color:FLAT.C.tealLt,labels:o.labels!==false, sub: 'Revisit a known place', color: C.coral }))));
    else P.leaf(ctx, "observe-update", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'Observe → update',x:825,y:535,p:P.progress(o.p),shadow:true, color: C.amber ,role:'annotation',labels:o.labels!==false}))));
    P.leaf(ctx, "joint-pose-map-estimation-illustrative-uncertainty", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'Joint pose + map estimation • illustrative uncertainty',x:640,y:666,p:P.progress(o.p),shadow:true, align: 'center', color: C.textDim ,role:'annotation',labels:o.labels!==false}))));
    });
  }
  K.register('robotSlam',{ draw, estimate, trajectory, landmarks });
})();
