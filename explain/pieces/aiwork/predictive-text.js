/* Two invented caption gaps and one scoring rule. The first three guesses
   depend only on the preceding text and stay fixed under the cover. P001-P010. */
(function(){
  'use strict';
  const EXPLAIN=window.EXPLAIN,K=EXPLAIN.kit,M=EXPLAIN.motion,F=window.FLAT,C=F.C;
  const H=EXPLAIN.pageKit;
  const guesses=['road','street','bridge'],prefix='a bus on the';
  const frame={x:64,y:148,w:1152,h:504},paper=H.mix(C.navy,C.indigo,.55);
  const viewTop=frame.y-6,viewBottom=frame.y+frame.h+6;
  const visibleCard=(y,h)=>y-4<viewBottom&&y+h+4>viewTop;
  const rows=[{id:'shown',word:guesses[1],mean:5.55},{id:'hidden',word:'avenue',mean:6.69}];
  const stages=[[0,'1. Three guesses come first'],[3.8,'2. This word is one of them'],
    [5.4,'3. Guesses hidden, word typed'],[8.8,'4. Not one of the same three'],
    [10.6,'5. Hidden: about one more outside']];

  function width(c,s,size,weight=500){
    c.font=F.font(size,weight);
    return c.measureText(s).width;
  }
  function fit(c,s,x,y,size,max,paint){
    c.save();c.translate(x,y);c.scale(Math.min(1,max/width(c,s,size)),1);
    c.translate(-x,-y);paint();c.restore();
  }
  function card(c,o,row,y,z){
    const t=o.clock,{id,word}=rows[row],L=(a,b)=>F.lerp(a,b,z);
    const part=(name,kind,paint)=>H.part(c,o,id+'-'+name,kind,paint);
    const across=F.smooth(F.seg(z,.56,1));
    const cx=F.lerp(798,640,across),pitch=F.lerp(262,344,across),w=F.lerp(242,308,across),h=L(54,112);
    const top=y+L(14,124),base=y+L(124,418),size=L(42,64);
    const lift=row?F.seg(t,8.8,10.05):0,outside=row&&lift===1;
    const landed=!row&&t>=5.2,choosing=!row&&t>=3.8&&t<5.2;
    const name='guesses '+id;
    part('card','card',hot=>{
      K.box(c,{x:64,y,w:1152,h:L(152,504),radius:18,fill:paper,stroke:hot||C.blue,width:hot?7:3});
      if(z===0)K.path(c,{points:[[378,y+18],[378,y+134]],stroke:hot||C.dusk,width:3});
    });
    // The row name moves up before the first key expands to the left.
    const nameY=y+F.lerp(89,64,F.seg(z,0,.35));
    part('name','label',hot=>fit(c,name,92,nameY,36,272,()=>{
      H.text(c,name,92,nameY,{color:hot||C.blueLt});
    }));
    if(z===1&&(!row||t>=8.8))part('tag','label',hot=>{
      const tag=row?'hidden from the writer':'before the first letter';
      H.text(c,tag,1176,y+64,{align:'right',color:hot||(row?C.text:C.amber)});
    });
    const edge=top+h;
    if(landed||choosing)part('link','edge',hot=>{
      const end=choosing?F.lerp(edge,base-64/3-45,F.smooth(F.seg(t,3.8,5.2))):base-size*.84;
      K.path(c,{points:[[cx,edge],[cx,end]],stroke:hot||C.blueLt,width:hot?7:3});
    });
    const key=i=>({x:cx+(i-1)*pitch-w/2,y:top,w,h,radius:12});
    guesses.forEach((s,i)=>part(s,'cell',hot=>{
      const x=cx+(i-1)*pitch,sz=L(38,56);
      const picked=!row&&i===1&&(choosing||landed);
      c.save();
      if(row)c.setLineDash([14,9]);
      K.box(c,{...key(i),fill:C.indigo,stroke:hot||(picked?(choosing?C.amber:C.blueLt):C.blue),
        width:hot?7:picked?4:row?3:2});
      c.restore();
      H.text(c,s,x,top+h/2+sz/3,{size:sz,align:'center',color:hot||(row?C.textDim:C.text)});
    }));
    const left=cx-pitch-w/2-12,right=2*cx-left;
    if(row&&lift<1)part('cover','mark',hot=>{
      c.save();c.beginPath();c.rect(left,top-7,right-left,h+14);c.clip();
      const [,cy]=M.moverPoint([[cx,top-5],[cx,top-h-16]],lift);
      const cloth=H.mix(C.dusk,C.blue,.38);
      K.box(c,{x:left+4,y:cy,w:right-left-8,h:h+10,radius:10,
        fill:cloth,stroke:hot||C.blueLt,width:hot?7:3});
      // Only the key edges show through the opaque sliding cover.
      c.beginPath();c.rect(left,cy,right-left,h+8);c.clip();
      guesses.forEach((_,i)=>K.box(c,{...key(i),fill:null,stroke:H.mix(cloth,C.blueLt,.58),width:3}));
      c.restore();
    });
    if(!row&&z===1&&t>=1.2&&t<3.8)part('outline','mark',hot=>{
      const pad=26,a=top-pad,b=edge+pad,l=key(0).x-pad,r=key(2).x+w+pad;
      K.path(c,{points:[[l,a],[r,a],[r,b],[l,b],[l,a]],join:'round',
        trim:true,p:F.seg(t,1.2,3.8),stroke:hot||C.amber,width:hot?15:9});
    });
    const span=width(c,word,size,600),start=cx-span/2,len=Math.max(span+12,L(164,252));
    const pre=cx-len/2-L(15,23);
    part('caption','label',hot=>fit(c,prefix,pre,base,size,pre-L(400,96),()=>{
      H.text(c,prefix,pre,base,{size,align:'right',color:hot||C.text});
    }));
    part('gap','mark',hot=>{
      const line=base+L(12,19);
      const ink=outside?C.coral:!row&&t<5.2?C.amber:C.blueLt;
      K.path(c,{points:[[cx-len/2,line],[cx+len/2,line]],stroke:hot||ink,width:(outside?7:4)+(hot?4:0)});
      if(!row&&landed)H.text(c,word,cx,base,{size,weight:600,align:'center',color:hot||C.text});
      if(row&&t>=6.4){
        const p=F.seg(t,6.4,8.5),n=Math.min(6,Math.floor(6*p+1e-8));
        const written=word.slice(0,n);
        if(n)H.text(c,written,start,base,{size,weight:600,color:hot||(outside?C.coral:C.text)});
        if(n<6){
          const x=start+F.lerp(width(c,written,size,600),width(c,word.slice(0,n+1),size,600),H.sub(p,n,6));
          K.path(c,{points:[[x+5,base-size*.8],[x+5,base+4]],stroke:hot||C.amber,width:6});
        }
      }
    });
    if(outside)part('outside','label',hot=>{
      const x=cx+pitch;
      H.text(c,'outside',x,base,{align:'center',color:hot||C.coral});
      if(hot)K.path(c,{points:[[x-94,base+10],[x+94,base+10]],stroke:hot,width:6});
    });
    if(choosing)M.mover(c,t,{start:3.8,end:5.2,echoes:0,label:word,size:64,height:90,
      path:[[cx,edge+45],[cx,base-64/3]]});
    if(landed&&z===1)M.arrival(c,F.seg(t,5.2,5.4),{x:start-16,y:base-64,w:span+32,h:86});
  }
  function results(c,o){
    const x=240,unit=120,max=rows[1].mean*unit,common=rows[0].mean*unit;
    const length=max*F.seg(o.clock,11.2,13.4);
    H.part(c,o,'measure','label',hot=>H.text(c,'Words outside the three, per caption',64,514,{color:hot||C.text}));
    H.part(c,o,'zero','mark',hot=>K.path(c,{points:[[x,531],[x,649]],stroke:hot||C.blueLt,width:hot?7:3}));
    rows.forEach(({id,mean},i)=>{
      const y=558+64*i,limit=mean*unit,bar=Math.min(limit,length);
      H.part(c,o,id+'-bar-name','label',hot=>fit(c,id,64,y+12,36,154,()=>{
        H.text(c,id,64,y+12,{color:hot||C.textDim});
      }));
      if(bar>0)H.part(c,o,id+'-bar','bar',hot=>{
        K.box(c,{x,y:y-17,w:Math.min(common,bar),h:34,radius:0,fill:hot||C.blueLt});
        if(bar>common)K.box(c,{x:x+common,y:y-17,w:bar-common,h:34,radius:0,fill:C.coral,
          stroke:hot,width:hot?7:0});
        if(bar===limit)fit(c,mean.toFixed(2),x+limit+20,y+19,56,154,()=>{
          H.text(c,mean.toFixed(2),x+limit+20,y+19,{size:56,weight:600,color:hot||C.amber});
        });
      });
    });
  }
  function inside(c,o){
    const [,dy]=M.moverPoint([[0,0],[0,-520]],F.seg(o.clock,5.4,6.4),{ease:F.smooth});
    for(const i of [0,1]){
      const y=148+dy+i*520;
      if(visibleCard(y,504))card(c,o,i,y,1);
    }
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    const t=o.clock,row=t>=10.6?1:0,focus={...frame,y:148+166*row,h:152};
    // Keep the type upright on a full-width card. During the camera trip the
    // text and keys reflow on the expanding panel at the shared zoom progress.
    function spread(c,z){
      const y=F.lerp(focus.y,148,z),bottom=y+F.lerp(152,504,z);
      card(c,o,row,y,z);
      const other=row?y-166:bottom+14;
      if(visibleCard(other,152))card(c,o,1-row,other,0);
      const shift=row?bottom-466:bottom-300;
      if(shift<170){c.save();c.translate(0,shift);results(c,o);c.restore();}
    }
    ctx.save();ctx.beginPath();ctx.rect(58,viewTop,1164,viewBottom-viewTop);ctx.clip();
    // The moving cards supply their own rounded edges throughout the zoom.
    M.zoom(ctx,t,{direct:true,dim:0,frame,focus,ground:'transparent',border:'transparent',lit:'transparent',
      stops:[.6,1.2,1.2001,10.5999,10.6,11.2],
      from:{draw:c=>{if(t<=.6||t>=11.2)spread(c,0);},focus:()=>{}},
      inside:(c,s)=>{if(s.camera===1)inside(c,o);},
      overlay:(c,s)=>{if(s.camera>0&&s.camera<1)spread(c,F.smooth(F.seg(s.camera,.2,1)));}});
    ctx.restore();
    const title='One word, checked against three guesses',note='Made-up example. Averages from 109 writers.';
    fit(ctx,title,64,72,44,1152,()=>H.title(ctx,o,title));
    H.stage(ctx,o,stages.filter(([at])=>at<=t).at(-1)[1]);
    fit(ctx,note,64,694,36,1152,()=>H.note(ctx,o,note));
  });}
  K.register('aiwPredictiveText',{draw});
})();
