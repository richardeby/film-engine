/* Five named example costs sort into two piles, merge into a large stack,
   then divide into eight equal average shares. Hiring ledger K001-K016. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const costs=[
    ['job-ads','Job ads $8,000',8000,238,[0,1]],
    ['agency-fee','Agency fee $18,000',18000,306,[2,3]],
    ['fair-travel','Job fair, travel $4,000',4000,374,[4]],
    ['recruiter-pay',"Recruiters' pay $15,000",15000,502,[5,6]],
    ['office-share','Office share $3,000',3000,570,[7]]
  ];
  const stages=[{label:'Quarter costs',transition:'Sort costs'},
    {label:'Two piles',transition:'Add costs and count hires'},
    {label:'One total',transition:'Divide; leave post-hire costs out'},
    {label:'Average cost per hire'}];
  const beats=[0,.6,6.2,6.21,8.8,8.81,13.2,16];
  const clock=[0,2,14/3,20/3,28/3,34/3,14,16];
  function beatTime(t){let i=0;while(i<beats.length-2&&t>beats[i+1])i++;
    return F.lerp(clock[i],clock[i+1],F.seg(t,beats[i],beats[i+1]));}
  const money=n=>'$'+Math.round(n).toLocaleString('en-US');
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'Cost per hire');
    M.transformation(ctx,beatTime(o.clock),{duration:16,hold:2,ease:'linear',stages,draw(c,s){
      const progress=i=>s.from>i?1:s.from===i&&s.to>i?s.p:0;
      const sort=progress(0),combine=progress(1),divide=progress(2);
      const sorted=costs.map((_,i)=>F.smooth(F.seg(sort,i/5,(i+1)/5)));
      const gathering=F.seg(combine,0,1.39/2.59);
      const reflow=F.smooth(F.seg(gathering,0,.35));
      const merge=F.smooth(F.seg(gathering,.30,1));
      const topMove=F.smooth(F.seg(merge,.06,.40)),finish=F.smooth(F.seg(merge,.85,1));
      const total=F.seg(merge,.18,1);
      const hiresUp=F.smooth(F.seg(finish,.65,.9)),captionMove=F.smooth(F.seg(finish,.75,1));
      const light=F.seg(combine,1.39/2.59,1);
      const split=F.seg(divide,0,1.39/4.39);
      const quotient=F.seg(divide,1.39/4.39,2.79/4.39);
      const strike=F.seg(divide,2.79/4.39,1);
      const time=o.clock,px=F.lerp(482,32,reflow),rx=F.lerp(932,482,reflow);
      H.stage(c,o,time<6.2?"1. Sort the quarter's costs":time<7.6?'2. Add both piles':
        time<8.8?'3. Hires in that quarter':time<11.6?'4. Divide into equal shares':'Left out: after the hire');
      H.part(c,o,'period','label',hot=>H.text(c,'One quarter (example)',64,172,{color:hot||C.textDim}));
      H.part(c,o,'result-panel','panel',hot=>K.box(c,{x:rx,y:196,w:1248-rx,h:454,radius:18,
        fill:null,stroke:hot||C.blue,width:2}));
      for(const [id,name,y0,h0] of [['external','External',188,252],['internal','Internal',452,184]]){
        const y=F.lerp(y0,id==='external'?188:308,F.smooth(F.seg(reflow,.95,1))),h=F.lerp(h0,96,reflow);
        H.part(c,o,id+'-pile','pile',hot=>K.box(c,{x:px,y,w:430,h,radius:16,
          fill:null,stroke:hot||C.blue,width:2}));
        H.part(c,o,id+'-name','label',hot=>H.text(c,name,px+16,y+38,{color:hot||C.text}));
        const sum=id==='external'?8000*F.seg(sorted[0],.72,1)+18000*F.seg(sorted[1],.72,1)+4000*F.seg(sorted[2],.72,1):
          15000*F.seg(sorted[3],.72,1)+3000*F.seg(sorted[4],.72,1);
        const active=id==='external'?sort>0&&sort<.6:sort>=.6&&sort<1;
        H.part(c,o,id+'-sum','number',hot=>H.text(c,money(sum),px+414,y+38,
          {align:'right',size:48,weight:650,color:hot||(active?C.amber:C.text)}));
      }
      // The same eight retained blocks begin as the five whole cost cards.
      // Their groups remain selectable when the cards become equal slices.
      costs.forEach(([id,label,value,y0,indices],i)=>{
        const q=sorted[i],x0=F.lerp(32,498,q),active=q>0&&q<1||merge>0&&merge<1;
        H.part(c,o,id,'cost',hot=>{
          for(let j=0;j<indices.length;j++){
            const n=indices[j],row=Math.floor(n/4),col=n%4;
            const startY=y0+j*64/indices.length;
            const stackX=500,stackY=352+n*32;
            const cardY=352+i*56+j*56/indices.length;
            const hireX=720+146*col,shareY=row?612:472;
            const sx=F.lerp(x0,stackX,merge),sy=F.lerp(startY,cardY,merge);
            const sw=398,sh=F.lerp(64,56,merge)/indices.length;
            // Open a gap between the rows, then fan along two clear corridors.
            // All slices settle together; the leading ones make room for the
            // following ones at each corner instead of passing through a hire.
            const open=F.seg(split,0,.16),fan=F.seg(split,.16,1);
            const fanP=F.seg(fan,(3-col)*.2,1),startY2=stackY+(row?32*open:0);
            const point=M.moverPoint([[stackX,startY2],[stackX,shareY],[hireX-36,shareY]],fanP,{ease:'linear'});
            H.part(c,o,'share-'+(n+1),'share',selected=>{
              K.box(c,{x:split>0?point[0]:sx,y:split>0?F.lerp(cardY,point[1],open):sy,
                w:F.lerp(sw,72,open),h:F.lerp(sh,28,open),radius:merge*5,
                fill:selected||hot||(merge>0&&merge<1||split>0&&split<1?C.amber:merge>0?C.blueLt:C.navy),
                stroke:null});
            });
          }
          // Whole named cards retain their width through pooling. Names leave
          // only when the pooled total divides into anonymous average shares.
          if(split===0){
            const cx=F.lerp(x0,500,merge),cy=F.lerp(y0,352+i*56,merge);
            const cw=398,ch=F.lerp(64,56,merge);
            K.box(c,{x:cx,y:cy,w:cw,h:ch,radius:10,fill:null,
              stroke:hot||(active?C.amber:C.blueLt),width:2});
            H.text(c,label,cx+12,cy+44,{color:hot||C.text});
          }
        });
      });
      for(let i=0;i<8;i++){
        const row=Math.floor(i/4),col=i%4;
        const x=F.lerp(970+80*col,720+146*col,F.seg(split,0,.16)),headY=F.lerp(row?550:414,row?526:386,captionMove);
        const lit=F.smooth(F.seg(light,row/2,(row+1)/2));
        H.part(c,o,'hire-'+(i+1),'figure',hot=>{
          const ink=hot||H.mix(C.blue,C.text,lit);
          K.marker(c,{x,y:headY,rx:15,fill:ink});
          K.box(c,{x:x-17,y:headY+22,w:34,h:32,radius:11,fill:ink,stroke:null});
          for(const d of [-1,1]){
            K.path(c,{points:[[x+d*15,headY+28],[x+d*28,headY+50]],stroke:ink,width:8});
            K.path(c,{points:[[x+d*9,headY+51],[x+d*20,headY+73]],stroke:ink,width:9});
          }
        });
      }
      H.part(c,o,'total-costs','number',hot=>{
        H.text(c,'Total costs',F.lerp(948,498,topMove),238,{color:hot||C.text});
        H.text(c,money(48000*total),F.lerp(1228,948,topMove),238,
          {align:'right',size:48,weight:650,color:hot||(merge>0&&merge<1?C.amber:C.text)});
      });
      H.part(c,o,'total-hires','number',hot=>{
        H.text(c,'Total hires',F.lerp(948,990,hiresUp),F.lerp(346,238,hiresUp),{color:hot||C.text});
        H.text(c,String(Math.round(light*8)),1228,F.lerp(346,238,hiresUp),
          {align:'right',size:56,weight:650,color:hot||(light>0&&light<1?C.amber:C.text)});
      });
      H.part(c,o,'average','number',hot=>{
        const x=F.lerp(948,492,finish),y=F.lerp(304,312,finish);
        H.text(c,money(F.lerp(48000*total,6000,quotient)),x,y,
          {size:64,weight:650,color:hot||(time<6.2?C.textDim:merge>0&&merge<1||quotient>0&&quotient<1?C.amber:C.text)});
        K.path(c,{points:[[x,y+12],[x+F.lerp(210,100,quotient),y+12]],
          stroke:hot||(quotient>0&&quotient<1?C.amber:C.blueLt),width:4});
      });
      H.part(c,o,'average-name','label',hot=>H.text(c,merge<1?'example':quotient>0?'average cost per hire (example)':'costs to divide (example)',
        F.lerp(948,728,captionMove),F.lerp(384,312,captionMove),{color:hot||C.text}));
      H.part(c,o,'excluded-tray','tray',hot=>{
        K.box(c,{x:850,y:28,w:398,h:152,radius:14,fill:null,stroke:hot||C.textDim,width:2});
        H.text(c,'not counted',866,66,{color:hot||C.textDim});
      });
      for(const [id,text,y] of [['new-pay',"new hires' pay",82],['training','training',132]]){
        H.part(c,o,id,'excluded-cost',hot=>{
          K.box(c,{x:866,y,w:366,h:40,radius:8,fill:C.navy,stroke:hot||C.textDim,width:1});
          H.text(c,text,878,y+32,{color:hot||C.textDim});
          if(strike>0)K.path(c,{points:[[872,y+20],[872+354*strike,y+20]],stroke:hot||C.textDim,width:3});
        });
      }
    }});
    H.note(ctx,o,'Example numbers. Formula: ANSI/SHRM cost-per-hire standard (2012).');
  });}
  K.register('hiringCostPerHire',{draw},{prefix:'hiring'});
})();
