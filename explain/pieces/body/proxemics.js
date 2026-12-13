/* EXPLAIN.bodyProxemics.draw(ctx,V,{p,t,labels,highlight,alpha,parts,only,except}).
   Hall's (1966) selected US distance zones, not universal rules. Fixed linear
   ruler: x=100+feet*65, drawn 0..16 ft; the public zone continues past the ruler.
   Feet are source units; metre bounds rounded to 2 decimals (1 ft=.3048 m).
   Parts: intimate,personal,social,public (band,leader,caption),distance-axis.
   t animates highlight only; p builds bands. No preferred-distance estimate. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.bodyKit,F=window.FLAT,C=F.C,K=EX.kit;
  const zones=Object.freeze([
    {id:'intimate',label:'Intimate',lo:0,hi:1.5,feet:'0–1.5 ft',metres:'0–0.46 m',color:C.tealLt},
    {id:'personal',label:'Personal',lo:1.5,hi:4,feet:'1.5–4 ft',metres:'0.46–1.22 m',color:C.teal},
    {id:'social',label:'Social',lo:4,hi:12,feet:'4–12 ft',metres:'1.22–3.66 m',color:C.blue},
    {id:'public',label:'Public',lo:12,hi:null,feet:'12+ ft',metres:'3.66+ m',color:C.dusk}
  ].map(Object.freeze));
  H.register('bodyProxemics',(ctx,S)=>{
    H.header(ctx,S,'Proxemics: Hall’s distance zones','Approximate US cultural model (1966); not universal');
    zones.forEach((z,i)=>H.group(ctx,S,z.id,'group',T=>{
      const a=100+z.lo*65,b=100+(z.hi===null?16:z.hi)*65,x=185+i*305;
      H.paint(ctx,T,'band','region',U=>{ctx.fillStyle=H.color(U,z.color);ctx.fillRect(a,205,(b-a)*F.ease.out(U.p),86);});
      if(z.hi===null)H.arrow(ctx,T,'continues',[[1140,248],[1200,248]],C.blueLt);
      H.paint(ctx,T,'leader','edge',U=>H.line(ctx,[[(a+b)/2,299],[(a+b)/2,345],[x,345],[x,383]],H.color(U,C.blueLt),2));
      H.text(ctx,T,'name',z.label,x,429,{align:'center',size:40});
      H.text(ctx,T,'feet',z.feet,x,483,{align:'center'});
      H.text(ctx,T,'metres','≈ '+z.metres,x,532,{align:'center',color:C.textDim});
    }));
    H.group(ctx,S,'distance-axis','axis',T=>{
      [0,4,8,12,16].forEach(n=>H.text(ctx,T,'tick-'+n,String(n),100+n*65,180,{align:'center'}));
      H.text(ctx,T,'units','feet',1213,180,{align:'center'});
    });
    H.footer(ctx,S,'Relationships, setting and culture change comfortable space.');
  },{zones,feetToMetres:feet=>K.num(feet)*.3048});
})();
