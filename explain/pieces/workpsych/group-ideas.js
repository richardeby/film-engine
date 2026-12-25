/* Four people on each side. Shared Flow cards illustrate waiting, not counts.
   Different-idea averages: work psychology G001-G009. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const LEFT=[118,261,404,547],RIGHT=[728,871,1014,1157];
  function person(c,x,ink){
    K.marker(c,{x,y:212,rx:18,fill:ink});
    K.path(c,{points:[[x-39,314],[x-39,257],[x-26,238],[x+26,238],[x+39,257],[x+39,314]],
      fill:C.navy,closed:true,stroke:ink,width:5,join:'round'});
  }
  function card(c,x,y,w,h,ink,fill=C.navy,lines=true,width=2){
    K.box(c,{x:x-w/2,y:y-h/2,w,h,radius:4,fill,stroke:ink,width});
    if(lines)for(const d of [-.14,.14])K.path(c,{
      points:[[x-w*.29,y+h*d],[x+w*.29,y+h*d]],stroke:ink,width:2});
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock;
    // Progress and all travel positions come from the shared Flow component.
    const q=(a,b)=>M.moverPoint([[0,0],[1,0]],F.seg(t,a,b),{ease:'linear'})[0];
    ctx.save();ctx.font=F.font(36,500);
    const wide=ctx.measureText('alone: different ideas, four lists combined').width>1152;
    const footer=ctx.measureText('1987 student study: three groups of four in each.').width>1152?
      '1987 students: three groups per side.':'1987 student study: three groups of four in each.';
    ctx.restore();
    H.title(ctx,o,'Ideas in a group and alone');
    H.stage(ctx,o,t<4.2?'1. In a group, one talks and three wait':t<7.8?'2. Alone, nobody has to wait':
      t<10.2?'3. Count the different ideas: groups':'4. Then four people alone, lists combined');
    for(const [side,xs,name,cx] of [['group',LEFT,'four in a group',332],['alone',RIGHT,'four working alone',947]]){
      H.part(ctx,o,side+'-name','label',hot=>H.text(ctx,name,cx,180,{align:'center',color:hot||C.text}));
      xs.forEach((x,i)=>{
        H.part(ctx,o,side+'-person-'+(i+1),'figure',hot=>person(ctx,x,hot||C.blueLt));
        H.part(ctx,o,side+'-ready-'+(i+1),'card',hot=>card(ctx,x,284,92,56,hot||C.blue));
      });
      H.part(ctx,o,side+'-wall','wall',hot=>{
        const openings=side==='group'?[332]:RIGHT;
        let x=side==='group'?40:655;
        for(const center of openings){
          K.path(ctx,{points:[[x,381],[center-60,381]],stroke:hot||C.blueLt,width:14});
          x=center+60;
        }
        K.path(ctx,{points:[[x,381],[side==='group'?625:1240,381]],stroke:hot||C.blueLt,width:14});
      });
      H.part(ctx,o,side==='group'?'shared-table':'separate-rooms','furniture',hot=>{
        if(side==='group')K.path(ctx,{points:[[64,321],[601,321]],stroke:hot||C.blue,width:4});
        else for(let i=0;i<3;i++)K.path(ctx,{points:[[(xs[i]+xs[i+1])/2,200],[(xs[i]+xs[i+1])/2,368]],stroke:hot||C.blue,width:2});
      });
      H.part(ctx,o,side+'-shelf','shelf',hot=>K.path(ctx,{
        points:[[side==='group'?64:674,442],[side==='group'?601:1220,442]],stroke:hot||C.blueLt,width:5}));
    }
    // Empty outlined landing places exist from zero. Each arrival fills its
    // own place and stays there; the source always retains the next card.
    const trips=[];
    for(let i=0;i<3;i++)trips.push({id:'group-landed-'+(i+1),start:.6+1.2*i,end:1.8+1.2*i,
      path:[[LEFT[i],284],[LEFT[i],344],[332,344],[332,420],[[170,494,332][i],420]],w:76,h:32});
    for(let j=0;j<3;j++)for(let i=0;i<4;i++){
      const endX=RIGHT[i]+(j-1)*42;
      trips.push({id:'alone-landed-'+(i+1)+'-'+(j+1),start:4.2+1.2*j,end:5.4+1.2*j,
        path:[[RIGHT[i],284],[endX,362],[endX,418]],w:36,h:28});
    }
    for(const trip of trips){
      const end=trip.path.at(-1),done=t>=trip.end;
      H.part(ctx,o,trip.id,'card',hot=>card(ctx,end[0],end[1],trip.w,trip.h,
        hot||(done?C.blueLt:C.blue),C.navy,done));
    }
    for(const trip of trips){
      if(t>=trip.start&&t<trip.end){
        const p=q(trip.start,trip.end),point=M.moverPoint(trip.path,p,{ease:'linear'});
        const shrink=F.seg(p,0,.5),w=F.lerp(92,trip.w,shrink),h=F.lerp(56,trip.h,shrink);
        M.mover(ctx,t,{start:trip.start,end:trip.end,echoes:0,color:C.amber,outline:C.amberCore,
          sample:()=>({point,width:w,height:h})});
        E.parts.unowned(ctx,()=>{
          for(const d of [-.14,.14])K.path(ctx,{
            points:[[point[0]-w*.29,point[1]+h*d],[point[0]+w*.29,point[1]+h*d]],stroke:C.ink,width:2});
        });
      }
    }
    for(const [id,name,y,len,a,b] of [
      ['group','group: different ideas',502,560,7.8,10.2],
      ['alone',wide?'different ideas, four lists combined':'alone: different ideas, four lists combined',608,1060,10.2,13]
    ]){
      const fill=len*q(a,b),active=t>=a&&t<b;
      H.part(ctx,o,id+'-bar-name','label',hot=>H.text(ctx,name,64,y-16,{color:hot||C.text}));
      H.part(ctx,o,id+'-bar','bar',hot=>{
        K.box(ctx,{x:64,y,w:1060,h:48,radius:0,fill:null,stroke:hot||C.blue,width:hot?5:2});
        if(fill>0)K.box(ctx,{x:64,y,w:Math.min(560,fill),h:48,radius:0,fill:hot||(active?C.amber:C.blueLt)});
      });
      if(id==='alone')H.part(ctx,o,'extra-ideas','difference',hot=>{
        // A retained zero-width start grows on the same zero-based scale.
        K.path(ctx,{points:[[624,y+24],[624+Math.max(0,fill-560),y+24]],stroke:hot||C.coral,width:hot?54:48,cap:'butt'});
      });
      H.part(ctx,o,id+'-total','number',hot=>H.text(ctx,t>=b?(id==='group'?'56':'106'):'?',
        id==='group'?648:1112,y+43,{size:56,weight:650,align:id==='group'?'left':'right',
          color:hot||(id==='alone'&&t>=b?C.ink:C.text)}));
    }
    H.note(ctx,o,footer);
  });}
  K.register('workpsychGroupIdeas',{draw},{prefix:'workpsych'});
})();
