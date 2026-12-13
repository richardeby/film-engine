/* EXPLAIN.pointOfView.draw(ctx,V,{p,t,labels,alpha,highlight,title,note,
   modes:['first','limited'],names:['A','B']}). One or two modes per artboard;
   other modes: omniscient, second. highlight: mode key or panel index.
   Camera = narrative access metaphor, amber thought bubbles = shown interiority.
   Second person specifies address, not a fixed degree of knowledge. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit;
  const R=window.EXPLAIN.parts;
  const F = window.FLAT, H = window.EXPLAIN.story, M = window.EXPLAIN.motion, C = F.C;
  const modes = {
    first: { title: 'First person', pronoun: 'I', caption: 'Character narrates', note: 'One viewpoint shown here.' },
    limited: { title: 'Third limited', pronoun: 'she / he / they', caption: 'One focal mind', note: 'Others seen from outside.' },
    omniscient: { title: 'Third omniscient', pronoun: 'she / he / they', caption: 'May enter many minds', note: 'Access need not be constant.' },
    second: { title: 'Second person', pronoun: 'you', caption: 'Addresses a "you"', note: 'Knowledge scope can vary.' },
  };
  function draw(ctx, V, o) {
    const animated=o && Array.isArray(o.modes) && o.modes.length===2 && o.modes[0]==='limited' && o.modes[1]==='omniscient';
    const s=K.state(animated ? H.mechanism(o) : o,{labels:'boolean'});
    K.view(ctx,{view:V,alpha:s.alpha,skip:!R.build(s.p)||!s.alpha},()=>{
    R.leaf(ctx, "title", 'title', () => (H.heading(ctx, s, 'Point of view: who can tell what?', 'Camera = narrative access. Bubbles = inner thoughts.')));
    const requested = Array.isArray(s.modes) ? s.modes.filter((k) => Object.prototype.hasOwnProperty.call(modes, k)).slice(0, 2) : ['first', 'limited'];
    const list = requested.length ? requested : ['first', 'limited'];
    list.forEach((mode, i) => { return R.part(ctx, String(mode), 'card', () => {
      const m = modes[mode], x = list.length === 1 ? 355 : 60 + i * 610, p = R.progress(K.progress(s.p,{i,n:list.length,spread:.5})), h = K.hot(s.highlight,{id:mode,index:i});
      R.leaf(ctx, "panel", 'card', () => (H.card(ctx, x, 135, 550, 495, p, i ? C.blue : C.teal, h)));
      const a = [x + 125, 442], b = [x + 412, 442], cam = [x + 255, 287];
      R.leaf(ctx, "detail", 'mark', () => (H.camera(ctx, ...cam, p)));
      R.leaf(ctx, "detail", 'mark', () => ((animated ? H.accessPerson : H.person)(ctx, ...a, p, C.teal, s.t, mode !== 'second', F.smooth(F.seg(s.clock,i?10.5:3.5,i?11.3:4.3)))));
      R.leaf(ctx, "detail", 'mark', () => ((animated ? H.accessPerson : H.person)(ctx, ...b, p, C.blueLt, s.t + .4, mode === 'omniscient', F.smooth(F.seg(s.clock,13.5,14.3)))));
      if (mode === 'first') {
        R.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[cam[0] - 30, cam[1] + 30], [a[0], a[1] - 50]], p, C.tealLt)));
        R.leaf(ctx, "line", 'edge', () => (K.path(ctx,{points:[[a[0] + 34, a[1]], [b[0] - 35, b[1]]],p:F.ease.out(p),trim:true,dash:[8, 9]})));
      } else {
        R.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[cam[0] - 12, cam[1] + 30], [a[0], a[1] - 50]], p, mode === 'second' ? C.coral : C.amber)));
        R.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[cam[0] + 35, cam[1] + 30], [b[0], b[1] - 50]], p, mode === 'omniscient' ? C.amber : C.blueLt, mode === 'omniscient' ? undefined : [8, 9])));
      }
       {
        R.leaf(ctx, "label-m-title", 'label', () => (H.text(ctx, m.title, x + 275, 191, p, { size: 42, align: 'center' })));
        R.leaf(ctx, "label-m-pronoun", 'label', () => (K.callout(ctx,{x:cam[0],y:cam[1],lx:x + 235,ly:241,text:String(m.pronoun),p,t:s.t,labels:s.labels,color:C.tealLt, color: h ? C.coral : C.tealLt })));
        R.leaf(ctx, "label-a-0", 'label', () => (H.text(ctx, mode === 'first' ? 'I' : mode === 'second' ? 'you' : Array.isArray(s.names) ? H.str(s.names[0], 'A') : 'A', a[0], 538, p, { align: 'center' })));
        R.leaf(ctx, "label-b-0", 'label', () => (H.text(ctx, Array.isArray(s.names) ? H.str(s.names[1], 'B') : 'B', b[0], 538, p, { align: 'center' })));
        R.leaf(ctx, "label-m-caption", 'label', () => (H.text(ctx, m.caption, x + 275, 580, p, { align: 'center' })));
        if (s.labels || mode === 'limited') R.leaf(ctx, "label-m-note", 'label', () => (H.text(ctx, m.note, x + 275, 622, p, { align: 'center', weight: 400 })));
      }
    }); });
    if(animated) R.leaf(ctx,'access-token','mark',()=>{
      const stages=[
        [1.5,3.5,[[315,317],[239,385]]],
        [4.5,6.5,[[239,385],[345,370],[472,392]]],
        [7,8.5,[[472,392],[635,392],[635,317],[925,317]]],
        [8.5,10.5,[[925,317],[849,385]]],
        [11.5,13.5,[[849,385],[990,335],[1136,385]]]
      ];
      const position=t=>{
        let point=stages[0][2][0];
        for(const [start,end,route] of stages){
          if(t<start)return point;
          if(t<end)return M.moverPoint(route,F.smooth(F.seg(t,start,end)));
          point=route[route.length-1];
        }
        return point;
      };
      M.mover(ctx,s.clock,{start:1.5,end:14.6,position});
      M.arrival(ctx,F.seg(s.clock,3.5,3.8),[211,329,56,56]);
      M.arrival(ctx,F.seg(s.clock,6.5,6.8),[436,392,72,111]);
      M.arrival(ctx,F.seg(s.clock,10.5,10.8),[821,329,56,56]);
      M.arrival(ctx,F.seg(s.clock,13.5,13.8),[1108,329,56,56]);
    });
  }); }
  K.register('pointOfView',{draw, modes });
})();
