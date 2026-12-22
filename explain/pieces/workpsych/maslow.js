/* Five retained bands become simultaneous partial need satisfaction.
   Shared Transformation; figures are Maslow's illustration, never data.
   Work psychology ledger M001-M012. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const needs=['Physiological','Safety','Love and belonging','Esteem','Self-actualization'];
  const values=[85,70,50,40,10];
  const stages=[{label:'Popular picture'},{label:'Five rows'},{label:'Partly satisfied'},{label:'Links to well-being'}];
  const beats=[0,.6,4.6,4.6,6.2,6.2,13.4,16],clock=[0,2,14/3,20/3,28/3,34/3,14,16];
  function beatTime(t){let i=0;while(i<beats.length-2&&t>=beats[i+1])i++;
    return F.lerp(clock[i],clock[i+1],F.seg(t,beats[i],beats[i+1]));}
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock;
    H.title(ctx,o,"Maslow's hierarchy of needs");
    H.stage(ctx,o,t<4.6?'1. The popular picture':t<6.2?'2. From pyramid to rows':
      t<9.2?'3. Partly met, all at once':t<11.2?'4. Each need tied to well-being':'5. Even with others unmet');
    M.transformation(ctx,beatTime(t),{duration:16,hold:2,ease:'linear',stages,draw(c,s){
      const progress=i=>s.from>i?1:s.from===i&&s.to>i?s.p:0;
      const popular=progress(0),reshape=progress(1),last=progress(2);
      const partial=F.seg(last,0,3/7.2);
      c.save();c.font=F.font(36,500);
      const widths=needs.map(name=>c.measureText(name).width),widest=Math.max(...widths);
      const wide=widest>360,center=wide?480:502,rowX=wide?32:412,right=wide?916:972;
      const topW=Math.max(440,widest+76),source="Maslow's illustration, 1943 (not data)";
      c.restore();
      const uncover=F.smooth(F.seg(reshape,0,.3)),travel=F.smooth(F.seg(reshape,.3,.85));
      const spread=F.smooth(F.seg(reshape,.85,1));
      H.part(c,o,'source-name','label',hot=>{
        H.text(c,t<6.2?'the popular version':source,wide?32:420,wide?610:564,
          {color:hot||(t>=6.2&&t<9.2?C.amber:C.textDim)});
      });
      H.part(c,o,'person-name','label',hot=>H.text(c,'One average person',32,wide?164:564,
        {color:hot||C.textDim}));
      for(let i=0;i<5;i++){
        const rank=4-i,baseY=(wide?190:152)+rank*76;
        const startW=F.lerp(900,topW,i/4),startX=center-startW/2;
        const nameX=F.lerp(center-widths[i]/2-(i>0?12:0),32,travel);
        const nameY=F.lerp(baseY+50,baseY+(wide?25:50),travel);
        // First the band's left edge withdraws past its stationary name.
        // Only then does the name travel, with a clear gap beside the band.
        // Wider fonts put the complete name above its own full-length track.
        const clearX=nameX+widths[i]+20;
        const tuckedX=F.lerp(startX,clearX,uncover);
        const x=wide?F.lerp(tuckedX,rowX,spread):Math.max(tuckedX,F.lerp(startX,rowX,uncover));
        const y=F.lerp(baseY,baseY+(wide?45:0),travel);
        const parkedRight=Math.max(startX+startW,Math.min(914,center+widths[i]/2+200));
        const end=F.lerp(F.lerp(startX+startW,parkedRight,uncover),right,travel);
        const w=end-x,h=F.lerp(76,wide?26:72,travel);
        const full=i<4?F.seg(popular,i/4,(i+1)/4):0;
        // Full levels belong only to the explicitly labelled popular picture.
        // The partial-satisfaction stage starts below full, including exact seeks.
        const value=t<6.2?full*100:F.lerp(i<4?99:0,values[i],F.smooth(partial));
        const q=value/100,active=t>=.6+i&&t<1.6+i&&i<4;
        H.part(c,o,'need-'+i,'band',hot=>{
          K.box(c,{x,y,w,h,radius:5,fill:C.navy,stroke:hot||(active?C.amber:C.blueLt),width:3});
          const fx=x+4,fy=F.lerp(y+h-4-(h-8)*q,y+4,uncover);
          const fw=F.lerp(w-8,(w-8)*q,uncover),fh=F.lerp((h-8)*q,h-8,uncover);
          if(q>0)K.box(c,{x:fx,y:fy,w:fw,h:fh,radius:2,fill:hot||C.tealDk});
          // The four existing locks unfold into the row's terminal cap.
          // No vanished parts or extra discarded marks remain in the picture.
          if(i>0){
            const lx=x+w-30,ly=y+h/2,open=t>=.6+i&&i<4?F.smooth(F.seg(t,.6+i,1.6+i)):0;
            const shackle=[[lx-10,ly-2],[lx-10,ly-17],[lx+10,ly-17],[lx+10+10*open,ly-2-16*open]];
            const cap=[[x+w,y+8],[x+w,y+20],[x+w,y+h-20],[x+w,y+h-8]];
            K.path(c,{points:shackle.map((p,j)=>p.map((v,k)=>F.lerp(v,cap[j][k],uncover))),stroke:hot||C.blueLt,width:4});
            const body=[[lx-15,ly-2],[lx+15,ly-2],[lx+15,ly+18],[lx-15,ly+18],[lx-15,ly-2]];
            K.path(c,{points:body.map((p,j)=>p.map((v,k)=>F.lerp(v,k?y+8+(h-16)*j/4:x+w,uncover))),stroke:hot||C.blueLt,width:3});
          }
        });
        H.part(c,o,'name-'+i,'label',hot=>H.text(c,needs[i],nameX,nameY,{color:hot||C.text}));
        H.part(c,o,'value-'+i,'number',hot=>H.text(c,Math.floor(value+1e-8)+'%',1118,baseY+58,
          {size:56,weight:650,align:'right',color:hot||(active||t>=6.2&&t<9.2?C.amber:C.text)}));
      }
      // The percentages belong to the needs; the study belongs to the meter.
      H.part(c,o,'need-met-name','label',hot=>H.text(c,'need met',1118,wide?172:128,{align:'right',color:hot||C.text}));
      const rise1=F.smooth(F.seg(last,4/7.2,5/7.2)),rise2=F.smooth(F.seg(last,6.1/7.2,1));
      H.part(c,o,'wellbeing-meter','gauge',hot=>{
        const h=32+112*rise1+112*rise2;
        K.box(c,{x:1140,y:232,w:110,h:300,radius:8,fill:C.navy,stroke:hot||C.blueLt,width:3});
        K.box(c,{x:1146,y:526-h,w:98,h,radius:3,fill:hot||(t>=10.2&&t<11.2||t>=12.3&&t<13.4?C.amber:C.tealDk)});
      });
      H.part(c,o,'wellbeing-name','label',hot=>{
        H.text(c,'well-being',1250,572,{align:'right',color:hot||C.text});
      });
      H.part(c,o,'wellbeing-study','label',hot=>{
        H.text(c,'(2011 study)',1250,610,{align:'right',color:hot||C.textDim});
      });
      // Tokens depart from the actual fill endpoints and merge under the
      // meter's existing surface. No source or arrival outline is retained.
      for(const [i,dock,a,b] of [[2,494,9.2,10.2],[3,382,11.2,12.3]]){
        const y=(wide?190:152)+(4-i)*76+(wide?58:38);
        const fillEnd=rowX+4+(right-rowX-8)*values[i]/100;
        const gap=(wide?190:152)+(i===2?3:2)*76+79.2;
        const route=[[fillEnd-45,y],...(wide?[[650,y]]:[]),[900,gap],[1164,gap],[1195,dock]];
        c.save();c.beginPath();c.rect(rowX,0,1145-rowX,720);c.clip();
        M.mover(c,t,{start:a,end:b,sample:time=>{
          const point=M.moverPoint(route,F.seg(time,a,b),{ease:F.smooth});
          return {point,width:90,height:F.lerp(wide?26:64,16,F.smooth(F.seg(point[0],900,950)))};
        },
          echoes:0,color:C.amber,outline:C.amberCore});
        c.restore();
      }
    }});
    ctx.save();ctx.font=F.font(36,500);
    const note='The pyramid came from management writing, about 1960.';
    const fits=ctx.measureText(note).width<=1152;ctx.restore();
    H.note(ctx,o,fits?note:'Management, c.1960',fits?608:654);
  });}
  K.register('workpsychMaslow',{draw},{prefix:'workpsych'});
})();
