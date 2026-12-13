/* EXPLAIN.tides.draw(ctx,V,{kind:'spring'|'neap',p:1,t:0,labels:true,
   highlight:'moon'|'sun'|'high'|'earth',alpha:1}). Default spring is full Moon;
   neap is a quarter Moon. t rotates a surface marker; geometry is a frozen
   orbital alignment. Equilibrium bulges represent differential gravity, NOT
   ocean water pulled into a realistic global shape. No coastal predictions.
   radius(theta,kind) exposes the schematic lunar + solar cos(2 theta) model. */
(function () {
  'use strict';
  const {oceanHelpers:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  const radius=(theta,kind)=>145+26*Math.cos(2*(theta-(kind==='neap'?-Math.PI/2:0)))+12*Math.cos(2*(theta-Math.PI));
  function draw(ctx,V,options={}) {
    const clock=K.number(options.t,{min:0,max:16}),M=EXPLAIN.motion;
    const o=K.state({...options,p:1,t:16},{labels:'boolean'}), neap=o.kind==='neap', ex=650,ey=420,mx=neap?650:1080,my=neap?170:420;
    return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
    H.title(ctx,o,neap?'Tides · neap':'Tides · spring');
    H.text(ctx,o,neap?'Quarter Moon · smaller range':'Full or new Moon · larger range',60,122);
    P.leaf(ctx,String("earth-and-water"),'region',()=> (H.item(ctx,o,0,3,ex,ey,()=> {
      const pts=Array.from({length:129},(_,i)=>{const a=i/128*F.TAU,r=radius(a,o.kind);return[ex+r*Math.cos(a),ey+r*Math.sin(a)];});
      P.fragment(ctx,String('high'),'region',null,()=> (H.path(ctx,pts,F.rgba(C.blue,0.55),1,true,true)));P.fragment(ctx,String('high'),'region',null,()=> (H.path(ctx,pts,H.color(o,'high',C.blueLt),3,true)));
      P.fragment(ctx,"earth",'region',null,()=>{H.dot(ctx,ex,ey,100,H.color(o,'earth',C.tealDk));
      for(let i=-1;i<=1;i++)K.marker(ctx,{...H.ellipseInk,x:ex,y:ey+i*42,rx:Math.sqrt(10000-i*i*42*42),ry:15,
      fill:null,stroke:F.rgba(C.tealLt,0.25),width:2});
      K.marker(ctx,{...H.ellipseInk,x:ex,y:ey,rx:45,ry:98,
      fill:null,stroke:F.rgba(C.tealLt,0.35),width:2});
      // The original small coast mark is the reading/hold pose of the shared
      // mover. During travel only that mover is painted; the Earth stays still.
      const a=16*0.35;
      if(clock<=1.2||clock>=14.8)H.dot(ctx,ex+92*Math.cos(a),ey+92*Math.sin(a),7,C.amber);
      H.text(ctx,o,'Earth',ex,ey+12,{align:'center'});});
    })));
    P.part(ctx,String("sun"),'region',()=> (H.item(ctx,o,1,3,140,ey,()=> {
      F.glow(ctx,140,ey,105,C.amber,0.32);H.dot(ctx,140,ey,64,H.color(o,'sun',C.amber));
      for(let i=0;i<12;i++){const a=i/12*F.TAU;H.path(ctx,[[140+74*Math.cos(a),ey+74*Math.sin(a)],[140+86*Math.cos(a),ey+86*Math.sin(a)]],C.amber,4);}
    })));
    P.part(ctx,String("moon"),'region',()=> (H.item(ctx,o,2,3,mx,my,()=> {
      H.dot(ctx,mx,my,32,H.color(o,'moon',C.blueLt));
      [[-9,-8,6],[10,11,8],[13,-13,4]].forEach(([x,y,r])=>P.part(ctx,String('item-'+(0+1)),'group',()=> (H.dot(ctx,mx+x,my+y,r,F.rgba(C.blue,0.4)))));
    })));
    H.call(ctx,o,'sun',[140,ey-64],[60,235],'Sun');
    H.call(ctx,o,'moon',[mx,my],[965,215],'Moon');
    // Tide-generating forces, relative to Earth's centre, point outward on
    // both sides along the lunar axis. No false inward far-side gravity arrow.
    const angle=neap?-Math.PI/2:0;
    for(const sign of [-1,1]) {
      const ux=Math.cos(angle)*sign,uy=Math.sin(angle)*sign;
      P.part(ctx,String("tidal-force"),'region',()=> (H.item(ctx,o,2,3,ex,ey,p=>F.arrow(ctx,[[ex+112*ux,ey+112*uy],[ex+205*ux,ey+205*uy]],F.ease.out(p),{color:C.amber,width:5,head:13}))));
    }
    H.call(ctx,o,'high',neap?[650,579]:[833,420],[930,585],'High water');
    H.call(ctx,o,'high',neap?[650,261]:[467,420],neap?[305,255]:[290,585],'High water');
    H.text(ctx,o,'Most coasts: two highs per lunar day (≈24 h 50 min).',60,642);
    // Two rotations cross the two opposed high-water regions four times.
    M.mover(ctx,clock,{start:1.2,end:14.8,sample:time=>{
      const u=F.smooth(F.seg(time,1.2,14.8)),a=5.6+2*F.TAU*u;
      return {point:[ex+92*Math.cos(a),ey+92*Math.sin(a)],
        scale:.5+.5*F.smooth(F.seg(time,1.2,1.7))*(1-F.smooth(F.seg(time,14.3,14.8)))};
    }});
    const travel=F.smooth(F.seg(clock,1.2,14.8)),a=5.6+2*F.TAU*travel;
    for(let turn=0;turn<5;turn++) {
      const crossing=(neap?1.5*Math.PI:2*Math.PI)+turn*Math.PI;
      if(crossing<=5.6||crossing>=5.6+2*F.TAU)continue;
      // The water at the travelling coast reaches a high at each lunar axis.
      const r=radius(crossing,o.kind);
      M.arrival(ctx,F.seg(a,crossing-.22,crossing+.22),
        {x:ex+r*Math.cos(crossing),y:ey+r*Math.sin(crossing),r:30});
    }
    H.note(ctx,o,'Tidal-force arrows; bulges exaggerated; local tides vary.');});
  }
  K.register('tides',{draw,radius});
})();
