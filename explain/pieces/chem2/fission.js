/* EXPLAIN.fission.draw(ctx,V,{u:0..1,p,t,labels,highlight:'neutrons'|
   'fragments',alpha}). One balanced example: n+U235 -> Ba141+Kr92+3n.
   u defaults to t/6 clamped. One neutron starts one split; two emitted
   neutrons cause two further U235 fissions, the third escapes. Branching is
   schematic; no criticality prediction, geometry or engineering model. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.chem2,C=F.C,K=EX.kit;
  const channel={parent:{A:235,Z:92},incoming:1,fragments:[{A:141,Z:56},{A:92,Z:36}],neutrons:3};
  function draw(ctx,V,raw={}){H.panel(ctx,V,raw,o=>{
    const u=K.unit(o.u,F.seg(o.t,0,6)),split=u>=0.35,q=F.ease.out(F.seg(u,0.35,0.65));
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Fission · a neutron-driven chain reaction',o)));
    H.leaf(ctx, "¹₀n + ²³⁵₉₂U → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n + energy", 'label', () => (H.text(ctx,'¹₀n + ²³⁵₉₂U → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n + energy',640,136,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center',size:36})));
    const center=[445,370];
    if(!split){H.scope(ctx, "nucleus", 'group', () => (EX.nucleus.draw(ctx,{ox:center[0],oy:center[1],s:1},{A:235,Z:92,r:95,p:window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),t:o.t,labels:false,values:false})));const nx=F.lerp(120,420,F.seg(u,0,0.35));H.leaf(ctx, "disc", 'region', () => (H.disc(ctx,nx,370,13,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.blueLt)));H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[110,370],[325,370]],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.blueLt)));}
    else{
      [[141,56,315,285],[92,36,355,485]].forEach((a,i)=>{ return H.scope(ctx, "fragment-" + a[0], 'region', () => {H.scope(ctx, "nucleus", 'group', () => (EX.nucleus.draw(ctx,{ox:F.lerp(445,a[2],q),oy:F.lerp(370,a[3],q),s:1},{A:a[0],Z:a[1],r:i?60:72,p:window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),t:o.t,labels:false,highlight:H.hot(o,'fragments'),values:false})));}); });
      {H.leaf(ctx, "Ba-141", 'label', () => (H.text(ctx,'Ba-141',100,275,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));H.leaf(ctx, "Kr-92", 'label', () => (H.text(ctx,'Kr-92',140,545,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));}
      H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,445,370,95,C.amber,0.3*window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p))*(1-q*0.6))));
    }
    const ends=[[980,280],[980,500],[550,590]],start=[490,370],v=F.seg(u,0.42,0.82),next=u>=0.82;
    ends.forEach((end,i)=>{ return H.scope(ctx, 'neutrons', 'region', () => {
      if(i<2){
        if(!next)H.scope(ctx, "nucleus", 'group', () => (EX.nucleus.draw(ctx,{ox:end[0],oy:end[1],s:1},{A:235,Z:92,r:66,p:window.EXPLAIN.parts.progress(H.part(o,i+1,3)),t:o.t,labels:false,values:false})));
        else {const q2=F.ease.out(F.seg(u,0.82,1));
          [[141,56,-32],[92,36,32]].forEach(a=>H.scope(ctx, "fragment-" + a[0], 'region', () => (EX.nucleus.draw(ctx,{ox:end[0]-18,oy:end[1]+a[2]*q2,s:1},{A:a[0],Z:a[1],r:34,p:window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),t:o.t,labels:false,values:false}))));
          [-1,0,1].forEach(k=>{ return H.scope(ctx, "item-" + k, 'region', () => {const dest=[1170,end[1]+k*65];H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[1015,end[1]],dest],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.blueLt,2)));H.leaf(ctx, "disc", 'region', () => (H.disc(ctx,F.lerp(1015,dest[0],q2),F.lerp(end[1],dest[1],q2),7,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.blueLt)));}); });
        }
      }
      if(split){H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[start,end],window.EXPLAIN.parts.progress(H.part(o,i,3)),C.blueLt,3)));if(!next||i===2){const xy=[F.lerp(start[0],end[0],v),F.lerp(start[1],end[1],v)];H.reference(ctx, 'neutrons', 'region', () => (H.disc(ctx,xy[0],xy[1],10,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),H.hot(o,'neutrons')?C.coral:C.blueLt)));}}
    }); });
    H.reference(ctx, "call", 'label', () => (H.call(ctx,o,980,280,next?910:1010,185,next?'next fissions':'U-235')));
    H.reference(ctx, 'neutrons', 'label', () => (H.call(ctx,o,735,325,560,235,'emitted neutrons',undefined,'right','neutrons')));
    if(o.labels)H.leaf(ctx, "can trigger further fissions", 'label', () => (H.text(ctx,'can trigger further fissions',885,625,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center'})));
    H.leaf(ctx, "One possible channel; branching and nucleus sizes are schematic.", 'label', () => (H.note(ctx,'One possible channel; branching and nucleus sizes are schematic.',o)));
  });}K.register('fission',{draw,channel});
})();
