/* EXPLAIN.oceanZones.draw(ctx,V,{mode:'zones'|'conditions',p:1,t:0,
   labels:true,highlight:'sunlight'|'twilight'|'midnight'|'abyssal'|'hadal'|
   'light'|'pressure'|'challenger',alpha:1}). Highlight also accepts a map.
   Five equal-height display bands, NOT a linear depth axis. conditions shows
   qualitative light loss and a separately linear pressure-bar comparison.
   depthY(m), pressureAt(m) and anchor(name,V) are available for other scenes.
   pressureAt is a teaching approximation: 1 atm + depth/10 m, NOT a dive tool. */
(function () {
  'use strict';
  const {oceanHelpers:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  const bands=[
    {id:'sunlight',label:'Sunlight · 0–200 m',lo:0,hi:200,color:C.teal},
    {id:'twilight',label:'Twilight · 200–1,000 m',lo:200,hi:1000,color:C.tealDk},
    {id:'midnight',label:'Midnight · 1,000–4,000 m',lo:1000,hi:4000,color:C.blue},
    {id:'abyssal',label:'Abyssal · 4,000–6,000 m',lo:4000,hi:6000,color:C.indigo},
    {id:'hadal',label:'Hadal · 6,000–≈11,000 m',lo:6000,hi:11000,color:C.ink},
  ];
  function depthY(depth) {
    const d=F.clamp(H.num(depth,0),0,11000), i=Math.max(0,bands.findIndex(b=>d<=b.hi)), b=bands[i];
    return 145+92*(i+(d-b.lo)/(b.hi-b.lo));
  }
  const pressureAt=depth=>1+Math.max(0,H.num(depth,0))/10;
  const ANCH={sunlight:[420,191],twilight:[420,283],midnight:[420,375],abyssal:[420,467],hadal:[420,559],challenger:[455,depthY(10935)],light:[365,200],pressure:[1080,572]};
  function column(ctx,o,x,w) {
    bands.forEach((b,i)=>P.fragment(ctx,String(b.id),'group',null,()=> (H.item(ctx,o,i,5,x+w/2,191+i*92,()=> {
      H.round(ctx,x,145+i*92,w,91,H.color(o,b.id,b.color),12);
      for(let j=0;j<9;j++) {
        const xx=x+25+F.mod(j*47+o.t*(2+i),Math.max(1,w-50)), yy=168+i*92+(j%3)*21;
        H.dot(ctx,xx,yy,1.5,F.rgba(C.blueLt,0.22));
      }
      H.path(ctx,[[x+8,145+i*92],[x+w-8,145+i*92]],F.rgba(C.blueLt,0.35),2);
    }))));
  }
  function draw(ctx,V,options={}) {
    // This page is build-controlled: p is its clock, not a diagram reveal.
    const clock=K.number(options.p,{fallback:1,min:0,max:1})*16;
    const o=K.state({...options,p:1,t:16},{labels:'boolean'}),M=EXPLAIN.motion; return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
    H.title(ctx,o,o.mode==='conditions'?'Depth changes light and pressure':'Ocean zones by depth');
    if(o.mode==='conditions') {
      column(ctx,o,510,115);
      P.part(ctx,String("light"),'region',()=> (H.item(ctx,o,0,1,565,180,()=> {
        for(let j=0;j<5;j++) {
          const x=530+j*18, end=depthY(650+j*65);
          const g=ctx.createLinearGradient(x,145,x,end);g.addColorStop(0,F.rgba(C.amber,0.7));g.addColorStop(1,F.rgba(C.amber,0));
          ctx.fillStyle=g;ctx.fillRect(x,145,5,end-145);
        }
      })));
      H.call(ctx,o,'light',[550,178],[60,175],'Sunlight fades','with depth');
      H.call(ctx,o,'twilight',[550,270],[60,345],'Too dim for','photosynthesis');
      H.call(ctx,o,'midnight',[550,400],[60,530],'No sunlight','below ≈1,000 m');
      [0,1000,4000,10935].forEach((d,i)=>P.part(ctx,String('pressure-'+d),'group',()=> (H.item(ctx,o,i,4,810,205+i*120,()=> {
        const y=190+i*120, value=d===0?'≈1':d===10935?'≈1,100':d===1000?'≈100':'≈400';
        K.scope(ctx,{id:'label',kind:'label',label:String(d.toLocaleString('en-US')+' m · '+value+' atm')},
      ()=>K.text(ctx,{text:d.toLocaleString('en-US')+' m · '+value+' atm',x:725,y,p:P.progress(o.p),shadow:true}));
        H.round(ctx,725,y+20,470,18,C.indigo,9);
        H.round(ctx,725,y+20,Math.max(3,470*pressureAt(d)/pressureAt(10935)),18,H.color(o,'pressure',C.blueLt),9);
      }))));
      H.note(ctx,o,'Pressure: about +1 atm per 10 m; light is schematic.');
    } else {
      column(ctx,o,95,500);
      P.part(ctx,String("trench-section"),'region',()=> (H.item(ctx,o,0,1,330,170,()=> {
        const g=ctx.createLinearGradient(0,145,0,329);g.addColorStop(0,F.rgba(C.amber,0.25));g.addColorStop(1,F.rgba(C.amber,0));
        ctx.fillStyle=g;ctx.fillRect(105,145,480,184);
        // Hadal trenches are localized depressions, not a worldwide flat floor.
        H.path(ctx,[[110,540],[300,540],[385,555],[455,604],[510,555],[580,540]],C.blueLt,3);
      })));
      bands.forEach((b,i)=>P.fragment(ctx,String(b.id),'group',null,()=> (H.call(ctx,o,b.id,[575,191+i*92],[685,204+i*92],b.label,null,'right',i,5))));
      H.call(ctx,o,'challenger',ANCH.challenger,[650,641],'Challenger Deep ≈10,935 m');
      H.note(ctx,o,'Depth bands expanded for legibility; boundaries vary.');
    }
    // Three sunlight samples lose intensity in the twilight band and are
    // extinguished at 1,000 m. The band depths are fixed facts, never counters.
    for(const start of [1.3,5.6,9.9]) {
      const path=[[o.mode==='conditions'?565:350,145],[o.mode==='conditions'?565:350,329]];
      M.mover(ctx,clock,{start,end:start+3.7,sample:time=>{
        const u=F.smooth(F.seg(time,start,start+3.7));
        return {point:M.moverPoint(path,u),alpha:1-F.smooth(F.seg(u,.38,1))};
      }});
      M.arrival(ctx,F.seg(clock,start+1.7,start+2),{x:o.mode==='conditions'?510:95,y:237,w:o.mode==='conditions'?115:500,h:91});
    }
    });
  }
  K.register('oceanZones',{draw,bands,depthY,pressureAt,anchor:(name,V)=>H.anchor(ANCH,name,V)});
})();
