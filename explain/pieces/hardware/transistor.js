/* EXPLAIN.transistor.draw(ctx,V,{p,t,labels,alpha,highlight,on})
   on:true|false overrides a slow two-state time cycle. An ideal enhancement
   nMOS cross-section at fixed positive drain-source bias; amber movement is
   conventional current from drain to source, NOT electrons through the gate.
   Highlight: gate, source, drain, channel. No analog/device simulation. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.hardwareHelpers;
  function draw(ctx, V, options = {}) {
    const o = K.state(options), on = typeof o.on === 'boolean' ? o.on : F.mod(o.t, 6) >= 3;
    return K.view(ctx,{view:V,alpha:o.alpha},()=>{
    P.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'A transistor as a switch', 'Ideal nMOS model | fixed positive drain-source bias')));
    P.leaf(ctx, 'body', 'card', () => (H.panel(ctx, o, 'body', 285, 350, 710, 190, P.progress(o.p), C.tealDk, () => {
      P.leaf(ctx, "p-type-body", 'label', () => (H.text(ctx, 'p-type body', 640, 510, 1, { align: 'center', color: C.textDim })));
      for (let i = 0; i < 14; i++) P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 310 + i * 49, 525, 2, C.tealLt)));
    })));
    P.link(ctx, 'source', 'region', 'body', () => (H.panel(ctx, o, 'source', 325, 350, 180, 95, K.progress(P.progress(o.p),{i:1,n:5,spread:.45}), C.blue, () => {
      P.leaf(ctx, "n", 'label', () => (H.text(ctx, 'n+', 415, 412, 1, { align: 'center' })));
    })));
    P.link(ctx, 'drain', 'region', 'body', () => (H.panel(ctx, o, 'drain', 775, 350, 180, 95, K.progress(P.progress(o.p),{i:2,n:5,spread:.45}), C.blue, () => {
      P.leaf(ctx, "n", 'label', () => (H.text(ctx, 'n+', 865, 412, 1, { align: 'center' })));
    })));
    P.part(ctx, 'insulator', 'region', () => (H.item(ctx, K.progress(P.progress(o.p),{i:3,n:5,spread:.45}), 640, 330, () => {
      P.leaf(ctx, "box", 'card', () => (H.box(ctx, 500, 325, 280, 15, C.blueLt, undefined, 5))); // insulating oxide
      P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[415, 350], [415, 285], [300, 285]], C.blueLt, 5)));
      P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[865, 350], [865, 285], [980, 285]], C.blueLt, 5)));
    })));
    P.leaf(ctx, 'gate', 'card', () => (H.panel(ctx, o, 'gate', 500, 245, 280, 60, K.progress(P.progress(o.p),{i:4,n:5,spread:.45}), on ? C.teal : C.indigo, () => {
      P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[640, 245], [640, 185]], on ? C.amber : C.blueLt, 5)));
      P.leaf(ctx, "caption", 'label', () => (H.text(ctx, on ? 'VGS > Vth' : 'VGS < Vth', 640, 175, 1, { align: 'center', color: on ? C.amberCore : C.text })));
    })));
    P.part(ctx, 'channel', 'region', () => (H.item(ctx, K.progress(P.progress(o.p),{i:4,n:5,spread:.45}), 640, 360, () => {
      P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[505, 363], [775, 363]], on ? C.tealLt : F.rgba(C.blueLt, 0.18), 12)));
      if (on) {
        P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[865, 345], [865, 363], [415, 363], [415, 345]], o, true)));
        if (P.hot('channel', H.hot(o, 'channel'))) P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[505, 363], [775, 363]], C.coral, 4)));
      }
    })));
    P.link(ctx, 'caption', 'label', 'body/source', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[415, 390][0],y:[415, 390][1],lx:50,ly:420,text:'Source',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
    P.link(ctx, 'caption', 'label', 'body/drain', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[865, 390][0],y:[865, 390][1],lx:1230,ly:420,text:'Drain',sub:undefined,side:'left',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
    P.link(ctx, 'caption', 'label', 'gate', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[775, 275][0],y:[775, 275][1],lx:1230,ly:205,text:'Gate',sub:'controls channel',side:'left',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
    P.link(ctx, 'caption', 'label', 'insulator', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[640, 332][0],y:[640, 332][1],lx:50,ly:230,text:'Insulator',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
    P.link(ctx, 'caption', 'label', 'channel', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[620, 363][0],y:[620, 363][1],lx:50,ly:600,text:on ? 'Channel formed' : 'No inversion channel',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
    if (o.labels) P.leaf(ctx, "caption", 'label', () => (H.text(ctx, on ? 'ON: current can flow' : 'OFF: idealized zero current', 1230, 600, P.progress(o.p), { align: 'right', color: C.amberCore })));
    P.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Simplified cross-section; real devices have leakage and capacitance.')));
    return { on };
    });
  }
  K.register('transistor',{ draw });
})();
