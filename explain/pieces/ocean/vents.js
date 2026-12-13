/* EXPLAIN.hydrothermalVents.draw(ctx,V,{p:1,t:0,labels:true,alpha:1,
   highlight:'chimney'|'chemicals'|'microbes'|'worms'|'oxygen'}).
   One sulfide-based deep-vent ecosystem: hot fluid, microbial production,
   and tubeworm hosts with microbial symbionts. Not every vent uses this exact
   chemistry or fauna. Particle counts/speeds are symbolic. anchor(name,V).
   The plume is mineral particles in water, not smoke, fire or boiling water. */
(function () {
  'use strict';
  const {oceanHelpers:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  const ANCH={chimney:[350,435],chemicals:[375,280],microbes:[760,455],worms:[1060,465],oxygen:[890,340]};
  function draw(ctx,V,options={}) {
    const clock=K.number(options.t,{min:0,max:16}),M=EXPLAIN.motion;
    const o=K.state({...options,p:1,t:16},{labels:'boolean'});return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
    H.title(ctx,o,'Hydrothermal vents · life from chemical energy');
    P.leaf(ctx,String("vent"),'region',()=> (H.item(ctx,o,0,4,640,565,()=> {
      P.fragment(ctx,'seabed','region',null,()=> (H.round(ctx,60,550,1160,95,C.tealDk,22)));
      for(let i=0;i<35;i++)P.fragment(ctx,'seabed','region',null,()=> (H.dot(ctx,85+i*32,580+Math.sin(i*2.4)*13,3,F.rgba(C.blueLt,0.3))));
      P.fragment(ctx,'chimney','region',null,()=> (H.path(ctx,[[280,550],[300,460],[315,442],[321,360],[361,350],[374,430],[397,452],[420,550]],H.color(o,'chimney',C.teal),1,true,true)));
      P.fragment(ctx,'chimney','region',null,()=>{K.marker(ctx,{...H.ellipseInk,x:341,y:359,rx:21,ry:8,
      fill:C.ink});
      for(let i=0;i<7;i++)H.path(ctx,[[310+i*12,480],[316+i*10,530]],C.tealDk,4);
      F.glow(ctx,341,365,45,C.amber,0.22+0.05*Math.sin(o.t*2));});
    })));
    P.part(ctx,String("chemicals"),'region',()=> (H.item(ctx,o,1,4,370,300,()=> {
      for(let i=0;i<46;i++) {
        const u=F.mod(i/46+o.t*0.055,1), x=341+Math.sin(i*2.1+u*5)*(10+u*55), y=351-u*175;
        H.dot(ctx,x,y,3+u*5,F.rgba(C.blueLt,0.45*(1-u)));
      }
      H.flow(ctx,[[378,371],[520,405],[670,432],[745,453]],P.progress(H.progress(o,1,4)),o.t,H.color(o,'chemicals',C.amber),{energy:true,width:5});
      H.flow(ctx,[[930,270],[905,330],[840,400],[795,445]],P.progress(H.progress(o,1,4)),o.t,H.color(o,'oxygen',C.blueLt),{width:4});
    })));
    P.part(ctx,String("microbes"),'region',()=> (H.item(ctx,o,2,4,760,465,()=> {
      for(let i=0;i<16;i++) {
        const a=i*2.4, r=18+Math.sqrt(i)*10, x=760+Math.cos(a)*r,y=465+Math.sin(a)*r*0.6;
        K.marker(ctx,{...H.ellipseInk,x:x,y:y+Math.sin(o.t*1.4+i)*2,rx:12,ry:6,
      fill:H.color(o,'microbes',F.mixHex(C.tealDk,C.tealLt,F.smooth(F.seg(clock,8,9.1))))});
        H.dot(ctx,x+3,y,2,C.tealDk);
      }
    })));
    P.part(ctx,String("worms"),'region',()=> (H.item(ctx,o,3,4,1060,500,()=> {
      for(let i=0;i<7;i++) {
        const x=982+i*22,top=465-Math.sin(i*2)*26, sway=Math.sin(o.t*1.1+i)*4;
        H.path(ctx,[[x,550],[x+2,510],[x+sway,top]],C.blueLt,9);
        K.marker(ctx,{...H.ellipseInk,x:x+sway,y:top-9,rx:13,ry:22,
      fill:H.color(o,'worms',C.coral)});
        H.path(ctx,[[x+sway,top+7],[x+sway,top-22]],C.tealDk,2);
      }
    })));
    H.call(ctx,o,'chimney',ANCH.chimney,[60,230],'Vent chimney','Hot vent fluid');
    H.call(ctx,o,'chemicals',ANCH.chemicals,[590,150],'Reduced chemicals','e.g. hydrogen sulfide');
    K.scope(ctx,{id:'label',kind:'label',label:String('O₂')},()=>K.text(ctx,{text:'O₂',x:935,y:267,p:P.progress(o.p),shadow:true,color:C.blueLt}));
    H.call(ctx,o,'worms',ANCH.worms,[940,335],'Tubeworms','with symbionts');
    H.call(ctx,o,'microbes',ANCH.microbes,[560,570],'Chemosynthesis','Microbes make food');
    // The mineral plume, microbes and worms are calm. Existing arrows and
    // their fixed direction marks remain; one signal carries the explanation.
    M.mover(ctx,clock,{start:1.3,end:4.4,path:F.sample([[378,371],[520,405],[670,432],[745,453]],false,8)});
    M.arrival(ctx,F.seg(clock,4.4,4.7),{x:760,y:465,r:60});
    M.mover(ctx,clock,{start:5.1,end:8,path:F.sample([[930,270],[905,330],[840,400],[795,445]],false,8).slice(5)});
    M.arrival(ctx,F.seg(clock,8,8.3),{x:760,y:465,r:60});
    // Food production follows both chemical energy and oxygen, then reaches
    // the host; the outside microbes are the page's association diagram.
    M.mover(ctx,clock,{start:9.4,end:13.2,path:[[825,485],[900,485],[930,485],[960,485]],label:'food'});
    M.arrival(ctx,F.seg(clock,13.2,13.5),{x:965,y:405,w:180,h:145});
    H.note(ctx,o,'Deep vents: primary production without sunlight.');});
  }
  K.register('hydrothermalVents',{draw,anchor:(name,V)=>H.anchor(ANCH,name,V)});
})();
