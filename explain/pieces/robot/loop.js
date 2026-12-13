/* EXPLAIN.robotLoop.draw(ctx, V, {p=1,t=0,labels=true,alpha=1,
     highlight:'sense'|'think'|'act'|'world', phase:0..1}).
   A generic feedback loop, with optional explicit phase instead of t/6.
   Labels are an abstraction, not a mandated serial software architecture. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.robotKit;
  function draw(ctx, V, options = {}) {
    const o = K.state(options);
    if(P.build(P.progress(o.p))<=0||o.alpha<=0)return;
    return K.view(ctx,{view:V,alpha:o.alpha*FLAT.ease.out(P.build(P.progress(o.p)))},()=>{
    const phase = Number.isFinite(o.phase) ? F.clamp(o.phase) : F.mod(o.t / 6, 1);
    const xs = [240, 640, 1040], keys = ['sense', 'think', 'act'];
    const labels = ['Sense', 'Think', 'Act'], subs = ['Measurements', 'Estimate + decide', 'Motor commands'];
    for (let i = 0; i < 3; i++) P.part(ctx, keys[i], 'group', () => (H.part(ctx, o, i, 4, xs[i], 310, (p) => {
      const x = xs[i]; P.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 150, 210, 300, 200, i === 1 ? C.blue : C.tealDk, 28)));
      for (let k = 0; k < 5; k++) P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x - 100 + k * 50, 388, 3, C.blueLt, 0.5)));
      if (i === 0) { P.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 65, 258, 130, 85, C.teal))); P.leaf(ctx, "joint", 'mark', () => (H.joint(ctx, x, 299, 32))); P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x - 10, 290, 7, C.tealLt))); }
      if (i === 1) {
        P.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 45, 250, 90, 90, C.ink, 15)));
        for (let k = 0; k < 4; k++) { P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 60, 262 + 22 * k], [x - 45, 262 + 22 * k]], C.tealLt, 4))); P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + 45, 262 + 22 * k], [x + 60, 262 + 22 * k]], C.tealLt, 4))); }
        P.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[x - 25, 315], [x, 275], [x + 25, 315]], o.t, p)));
      }
      if (i === 2) {
        P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 65, 340], [x - 25, 270], [x + 55, 295]], C.tealLt, 22)));
        P.leaf(ctx, "joint", 'mark', () => (H.joint(ctx, x - 65, 340))); P.leaf(ctx, "joint", 'mark', () => (H.joint(ctx, x - 25, 270))); P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + 55, 280], [x + 55, 309]], C.blueLt, 7)));
      }
      P.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, x, 300, 76, P.hot(null, o.highlight === keys[i]), o.t)));
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{text:labels[i],x,y:253,lx:x - 95,ly:181,p:P.progress(Object.assign({}, o, { p }).p),t:Object.assign({}, o, { p }).t,color:FLAT.C.tealLt,labels:Object.assign({}, o, { p }).labels!==false,role:'name'}))));
      P.leaf(ctx, "caption", 'label', () => ((K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(subs[i]),x,y:466,p:P.progress(o.p),shadow:true, align: 'center' })))));
    })));
    P.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[400, 307], [475, 307]], phase * 12, P.progress(F.stagger(P.progress(o.p), 1, 4)))));
    P.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[800, 307], [875, 307]], phase * 12 - 0.6, P.progress(F.stagger(P.progress(o.p), 2, 4)))));
    P.part(ctx, 'world', 'group', () => (H.part(ctx, o, 3, 4, 640, 567, (p) => {
      P.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, 440, 525, 400, 85, C.indigo, 24)));
      P.leaf(ctx, "robot-world", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'Robot + world',x:640,y:578,p:P.progress(o.p),shadow:true, align: 'center' }))));
      P.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[1040, 490], [1040, 567], [865, 567]], phase * 12 - 1.2, p)));
      P.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[415, 567], [240, 567], [240, 490]], phase * 12 - 1.8, p)));
      P.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, 640, 565, 112, P.hot(null, o.highlight === 'world'), o.t)));
    })));
    });
  }
  K.register('robotLoop',{ draw });
})();
