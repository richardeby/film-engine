/* Annual credits: motion is continuous, the ledger is discrete.
   Shared comparison p moves the next credit; only its landing commits a year. */
(function(){
  'use strict';
  const F=window.FLAT,M=window.EXPLAIN.motion,C=F.C;
  const principal=1000,rate=.10,years=5;
  const amount=(year,compound)=>compound?principal*(1+rate)**year:principal*(1+rate*year);
  const money=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
  const text=(c,s,x,y,size=36,color=C.text,align='left')=>F.text(c,s,x,y,{size,color,align});
  const landed=s=>s.step+(s.p===1?1:0);
  function slab(c,x,y,w,h,extra=0){
    c.fillStyle=C.teal;c.fillRect(x,y,w,h);
    if(extra>0){c.fillStyle=C.amber;c.fillRect(x+w*(1-extra),y,w*extra,h);}
    c.strokeStyle=C.ink;c.lineWidth=2;c.strokeRect(x,y,w,h);
    c.fillStyle=C.tealDk;c.beginPath();c.moveTo(x+w,y);c.lineTo(x+w+18,y-10);
    c.lineTo(x+w+18,y+h-10);c.lineTo(x+w,y+h);c.closePath();c.fill();
  }
  function draw(ctx,t){
    ctx.fillStyle=C.ink;ctx.fillRect(0,0,1280,720);
    text(ctx,'Interest can earn interest',64,60,48);
    text(ctx,money(principal)+' at '+(rate*100)+'% yearly',64,111,34,C.textDim);
    return M.comparison(ctx,t,{steps:years,setting:{label:'Interest earns interest',values:[false,true]},sample:amount,
      drawCopy(c,s){
        const x=155+s.index*620,w=330,baseY=598,scale=.22,n=landed(s);
        text(c,s.index?'Compound':'Simple',x+w/2,164,42,C.text,'center');
        for(let j=0;j<10;j++)slab(c,x,baseY-(j+1)*100*scale,w,100*scale);
        for(let year=1;year<=n;year++){
          const credit=amount(year,s.settingValue)-amount(year-1,s.settingValue);
          slab(c,x,baseY-amount(year,s.settingValue)*scale,w,credit*scale,(credit-principal*rate)/credit);
        }
        if(s.p>0&&s.p<1){
          const credit=s.after-s.before,top=baseY-s.after*scale;
          const xx=F.lerp(x-90,x,s.p),yy=F.lerp(231,top,s.p);
          slab(c,xx,yy,w,credit*scale,(credit-principal*rate)/credit);
          text(c,'+'+money(credit),xx+w/2,yy-12,32,C.text,'center');
        }
        text(c,money(amount(n,s.settingValue)),x+w/2,648,48,C.text,'center');
      },drawGap(c,s){
        const n=landed(s);
        text(c,'Year '+n,1216,111,38,C.text,'right');
        text(c,n===years?'Extra earned: '+money(amount(n,true)-amount(n,false)):'Amber: interest on interest',640,697,n===years?42:32,n===years?C.amber:C.textDim,'center');
      }});
  }
  window.SCENE={explain:true,fps:24,duration:16,draw:(ctx,t)=>draw(ctx,t),info:()=>({type:'comparison',principal,rate,years,simple:amount(years,false),compound:amount(years,true),gap:amount(years,true)-amount(years,false),credit:'year-end landing only'})};
})();
