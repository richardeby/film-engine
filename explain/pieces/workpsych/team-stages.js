/* Five retained bands change the relationships in Tuckman's model.
   Shared Transformation; a schematic small group, without a time scale.
   Work psychology ledger T001-T011. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const stages=[{label:'Forming'},{label:'Storming'},{label:'Norming'},{label:'Performing'}];
  const beats=[0,.6,2.8,2.8,5.6,5.6,13.2,16],clock=[0,2,14/3,20/3,28/3,34/3,14,16];
  function beatTime(t){let i=0;while(i<beats.length-2&&t>=beats[i+1])i++;
    return F.lerp(clock[i],clock[i+1],F.seg(t,beats[i],beats[i+1]));}
  const people=[[640,190],[200,250],[148,425],[1132,425],[1080,250]];
  const ring=[[640,306],[236,366],[188,541],[1092,541],[1044,366]];
  const forming=ring.map((p,i)=>[p,i===0?[640,338]:[640,306]]);
  // An uneven tangle, not a tidy star: each line ends on a different member.
  const crossed=ring.map((p,i)=>[p,ring[[2,4,4,1,0][i]]]);
  const even=ring.map((p,i)=>[p,ring[(i+1)%5]]);
  function person(c,x,y,color){
    K.marker(c,{x,y,rx:18,fill:color});
    K.path(c,{points:[[x,y+35],[x,y+73]],stroke:color,width:28});
    for(const d of [-1,1]){
      K.path(c,{points:[[x+d*10,y+35],[x+d*29,y+66]],stroke:color,width:10});
      K.path(c,{points:[[x,y+68],[x+d*21,y+110]],stroke:color,width:12});
    }
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock;
    ctx.save();ctx.font=F.font(44,500);
    const wide=ctx.measureText('Forming, storming, norming, performing').width>1152;ctx.restore();
    H.title(ctx,o,wide?"Tuckman's four stages":'Forming, storming, norming, performing');
    H.stage(ctx,o,t<2.8?'1. They look to the leader':t<5.6?'2. They pull different ways':
      t<8?'3. They settle how to work':t<11.2?'4. The work gets done':"5. Storming isn't always its own stage");
    M.transformation(ctx,beatTime(t),{duration:16,hold:2,ease:'linear',stages,draw(c,s){
      const progress=i=>s.from>i?1:s.from===i&&s.to>i?s.p:0;
      const first=progress(0),second=progress(1),last=progress(2);
      const reach=F.smooth(F.seg(first,0,1.2/2.2));
      const leader=F.smooth(F.seg(first,1.2/2.2,1));
      const pull=F.smooth(F.seg(second,0,.5));
      const slip=F.smooth(F.seg(second,.5,1));
      const settle=F.smooth(F.seg(last,0,1.2/7.6));
      const restore=F.smooth(F.seg(last,1.2/7.6,2.4/7.6));
      const bypass=F.smooth(F.seg(last,5.6/7.6,7/7.6));
      const dash=F.smooth(F.seg(last,7/7.6,1));
      people.forEach(([x,y],i)=>H.part(c,o,'person-'+i,'figure',hot=>person(c,x,y,hot||C.textDim)));
      H.part(c,o,'leader-name','label',hot=>H.text(c,'leader',590,235,{align:'right',color:hot||C.text}));
      // The three slots stay visible; three matching blocks wait in members' hands.
      for(const [i,x,y] of [[0,490,338],[1,590,338],[2,690,338]])H.part(c,o,'slot-'+i,'slot',hot=>{
        K.box(c,{x,y,w:98,h:84,radius:5,fill:C.navy,stroke:hot||C.blue,width:3});
      });
      for(const [i,x,y] of [[0,490,424],[1,590,424],[2,690,424]])H.part(c,o,'wall-'+i,'block',hot=>{
        // The taut line across the first block drags it out; the even ring lets it back.
        const q=i===0?slip*(1-restore):0;
        c.save();c.translate(x+49-88*q,y+42+16*q);c.rotate(-.24*q);
        K.box(c,{x:-49,y:-42,w:98,h:84,radius:5,fill:hot||(q>0?C.amber:C.tealDk),stroke:hot||C.blueLt,width:3});c.restore();
      });
      // These five bands are one relationship network throughout.
      // Each band's first endpoint stays with the same neutral person.
      for(let i=0;i<5;i++)H.part(c,o,'line-'+i,'band',hot=>{
        const start=ring[i],target=forming[i][1],q=i===0?leader:reach;
        const stub=[start[0]+(target[0]-start[0])*.08,start[1]+(target[1]-start[1])*.08];
        const end=target.map((v,j)=>F.lerp(stub[j],v,q));
        const tension=end.map((v,j)=>F.lerp(v,crossed[i][1][j],pull));
        // Taut lines tremble while they pull, then rest once the ring is even.
        const strain=7*pull*(1-settle)*Math.sin(t*19+i*2.1);
        const done=tension.map((v,j)=>F.lerp(v,even[i][1][j],settle)+(j?strain:0));
        K.path(c,{points:[start,done],stroke:hot||(t>=.6&&t<6.8?C.amber:C.blueLt),width:10});
      });
      const routes=[[[289,310],[539,380]],[[722,246],[639,380]],[[991,310],[739,380]]];
      routes.forEach((route,i)=>H.part(c,o,'work-block-'+i,'block',hot=>{
        const a=2.4/7.6+i*(3.2/3)/7.6,b=a+(3.2/3)/7.6,q=F.seg(last,a,b);
        const point=M.moverPoint(route,q,{ease:F.smooth});
        K.box(c,{x:point[0]-49,y:point[1]-42,w:98,h:84,radius:5,
          fill:hot||(q>0&&q<1?C.amber:C.tealDk),stroke:hot||C.blueLt,width:3});
      }));
      const names=['forming','storming','norming','performing'];
      c.save();c.font=F.font(36,500);
      const widths=names.map(name=>Math.max(260,c.measureText(name).width+28));c.restore();
      const gap=18,total=widths.reduce((a,b)=>a+b,0)+3*gap,left=(1280-total)/2;
      const centers=widths.map((w,i)=>left+widths.slice(0,i).reduce((a,b)=>a+b,0)+gap*i+w/2);
      const current=t<2.8?0:t<5.6?1:t<8?2:3;
      names.forEach((name,i)=>{
        const x=centers[i]-widths[i]/2;
        H.part(c,o,'chip-'+i,'chip',hot=>{
          K.box(c,{x,y:594,w:widths[i],h:56,radius:12,fill:C.navy,
            stroke:hot||(i===current&&t<11.2?C.amber:C.blueLt),width:3});
          // The continuous edge is progressively separated into dashes.
          if(i===1&&dash>0){
            K.box(c,{x,y:594,w:widths[i],h:56,radius:12,fill:null,stroke:C.navy,width:5});
            c.save();c.setLineDash([12,12*dash]);
            K.box(c,{x,y:594,w:widths[i],h:56,radius:12,fill:null,stroke:hot||C.blueLt,width:3});c.restore();
          }
        });
        H.part(c,o,'chip-name-'+i,'label',hot=>H.text(c,name,centers[i],635,{align:'center',color:hot||C.text}));
      });
      H.part(c,o,'bypass','link',hot=>{
        const route=[[centers[0],590],[centers[0],576],[centers[0]+22,564],[centers[2]-22,564],[centers[2],576],[centers[2],590]];
        // A short, calm blue stub already exists at the first chip at zero.
        K.path(c,{points:route,p:.025+.975*bypass,trim:true,stroke:hot||(t>=11.2?C.coral:C.blueLt),width:8});
      });
    }});
    H.note(ctx,o,wide?"Tuckman's model, 1965; therapy groups.":"Tuckman's model, 1965, built mainly from therapy groups.");
  });}
  K.register('workpsychTeamStages',{draw},{prefix:'workpsych'});
})();
