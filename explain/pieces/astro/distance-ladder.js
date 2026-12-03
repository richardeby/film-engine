/* EXPLAIN.distanceLadder.draw(ctx,V,{p=1,t=0,labels=true,highlight,
     mode:'ladder'|'journey',step=2,progress,period=8}). step indexes data 0..4.
   ladder: logarithmic light-travel-time axis. journey: one chosen distance,
   progress 0..1 (otherwise t/period) moves a symbolic light pulse. Period is
   display seconds, never physical time. data is exposed for reuse. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.astro,C=F.C,YEAR=31557600;
  const data=[
    {name:'Moon',seconds:384400/299792.458,value:'~1.3 light-seconds',time:'~1.3 seconds'},
    {name:'Sun',seconds:149597870.7/299792.458,value:'~8.3 light-minutes',time:'~8.3 minutes'},
    {name:'Proxima Centauri',seconds:4.24*YEAR,value:'4.24 light-years',time:'4.24 years'},
    {name:'Milky Way (width)',seconds:100000*YEAR,value:'~100,000 light-years',time:'~100,000 years'},
    {name:'Andromeda',seconds:2500000*YEAR,value:'~2.5 million light-years',time:'~2.5 million years'},
  ];
  const axisX=seconds=>680+510*Math.log10(Math.max(1,seconds))/Math.log10(data[4].seconds);
  function ladder(ctx,s) {
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,s,'A distance ladder, measured in light travel','From Earth, except the Milky Way entry, which is its width.')));
    data.forEach((d,i)=>{ return H.scope(ctx, d.name, 'row', () => {
      const y=205+i*83,p=window.EXPLAIN.parts.progress(H.part(s,i,5)),x=axisX(d.seconds),on=H.active(s,d.name);
      H.leaf(ctx, "text", 'label', () => (H.content(ctx,s,d.name,56,y,p,{color:on?C.coral:C.text})));
      H.leaf(ctx, "text", 'label', () => (H.content(ctx,s,d.value,56,y+40,p,{color:C.tealLt})));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[680,y+8],[F.lerp(680,x,F.ease.out(p)),y+8]],C.blueLt,3,.65)));
      H.scope(ctx, "rung-marker", 'region', () => (H.pop(ctx,x,y+8,p,()=>H.leaf(ctx, "circle", 'region', () => (H.circle(ctx,0,0,9,i===1?C.amber:C.teal))))));
      if(on)H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx,x,y+8,9,p,s.t)));
    }); });
    H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[680,590],[1190,590]],C.tealLt,2,F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));
    [[1,'1 s'],[YEAR,'1 yr'],[1000000*YEAR,'1 M yr']].forEach(([sec,label])=>{ return H.scope(ctx, "item-" + "entry", 'region', () => {
      const x=axisX(sec);H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x,582],[x,598]],C.tealLt,2,F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));H.leaf(ctx, "text", 'label', () => (H.content(ctx,s,label,x,637,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{align:'center'})));
    }); });
    H.leaf(ctx, "Logarithmic axis: equal spacing means equal ratios.", 'label', () => (H.text(ctx,s,'Logarithmic axis: equal spacing means equal ratios.',56,693,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{color:C.textDim})));
    H.leaf(ctx, "Light travel time", 'label', () => (H.content(ctx,s,'Light travel time',680,176,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{size:40})));
  }
  function journey(ctx,s,o) {
    const step=F.clamp(Math.round(H.num(o.step,2)),0,data.length-1),d=data[step];
    const u=H.unit(o.progress,F.mod(s.t/Math.max(.1,H.num(o.period,8)),1));
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,s,'One rung: '+d.name,'A light-year is a distance: how far light travels in one year.')));
    H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[170,360],[1100,360]],C.blueLt,3,.45*F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));
    H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx,[[180,360],[F.lerp(180,1080,u),360]],F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))),{color:C.amber,width:4,head:12})));
    H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,F.lerp(180,1080,u),360,28,C.amber,.7*F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));
    if(step===3)H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[150,325],[150,395]],C.tealLt,5,F.ease.out(window.EXPLAIN.parts.progress(H.part(s,0,2))))));
    else H.reference(ctx, "Earth", 'region', () => (H.planet(ctx,150,360,32,C.blue,window.EXPLAIN.parts.progress(H.part(s,0,2)),'earth')));
    if(step===1||step===2)H.reference(ctx, "Sun", 'region', () => (H.sun(ctx,1120,360,30,window.EXPLAIN.parts.progress(H.part(s,1,2)),s.t)));
    else if(step===3)H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[1120,325],[1120,395]],C.tealLt,5,F.ease.out(window.EXPLAIN.parts.progress(H.part(s,1,2))))));
    else if(step===4)H.scope(ctx, "destination", 'region', () => (H.pop(ctx,1120,360,window.EXPLAIN.parts.progress(H.part(s,1,2)),()=>{
      for(let j=0;j<4;j++)H.scope(ctx, "ring-" + j, 'region', () => (H.ellipse(ctx,0,0,18+j*8,5+j*3,C.tealLt,3,.6-j*.1)));
      H.leaf(ctx, "circle", 'region', () => (H.circle(ctx,0,0,5,C.blueLt)));
    })));
    else H.reference(ctx, "Earth", 'region', () => (H.planet(ctx,1120,360,32,C.blueLt,window.EXPLAIN.parts.progress(H.part(s,1,2)))));
    H.reference(ctx, "callout", 'label', () => (H.callout(ctx,s,{route:[[150,320],[150,265]],lx:65,ly:224,text:step===3?'Near edge':'Earth'})));
    H.reference(ctx, "callout", 'label', () => (H.callout(ctx,s,{route:[[1120,320],[1120,265]],lx:1210,ly:224,side:'left',text:step===3?'Far edge':d.name})));
    H.leaf(ctx, "text", 'label', () => (H.content(ctx,s,d.value,640,512,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{align:'center',color:C.tealLt})));
    H.leaf(ctx, "text", 'label', () => (H.text(ctx,s,'Light travel time: '+d.time,640,568,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{align:'center'})));
    if(H.active(s,d.name))H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx,1120,360,34,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),s.t)));
    H.leaf(ctx, "Symbolic endpoints; sizes and distances are not to scale.", 'label', () => (H.text(ctx,s,'Symbolic endpoints; sizes and distances are not to scale.',56,642,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{color:C.textDim})));
    H.leaf(ctx, "Travel time is compressed for display.", 'label', () => (H.text(ctx,s,'Travel time is compressed for display.',56,692,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{color:C.textDim})));
  }
  function draw(ctx,V,o={}){const s=H.begin(ctx,V,o);if(!s)return;if(o.mode==='journey')journey(ctx,s,o);else ladder(ctx,s);H.end(ctx);}
  EX.distanceLadder={draw,data,axisX,YEAR};EX.parts.attach(EX.distanceLadder, "distanceLadder"); EX.pieces.distanceLadder = EX.distanceLadder;
})();
