/* EXPLAIN.synthDeepfake.draw(ctx,V,{p,t,alpha,labels,highlight})
   A classic face swap as four-stage Transformation. Retained features shrink
   into a small pose/expression code, grow into A's features with B's pose,
   then the mask seam softens. No dissolve between two finished faces.
   Invented people; dots stand for a learned code, not literal landmarks.
   Source: synth ledger S024-S031. Design frame 1280 x 720. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,K=EX.kit,H=EX.synthKit,M=EX.motion,F=window.FLAT,C=F.C;
  const stages=[{label:"Person B's frame",transition:'The encoder boils the face down to a code'},
    {label:'The code: pose and expression',transition:"A's decoder redraws the code as A"},
    {label:"A's face, B's expression",transition:'Blend it back: match colour, smooth the seam'},
    {label:'One finished frame. Repeat for every frame.'}];
  // Every outline has the same samples, so retained shapes contract into dots.
  function oval(x,y,rx,ry){return Array.from({length:32},(_,i)=>{const a=i*F.TAU/32;return [x+rx*Math.cos(a),y+ry*Math.sin(a)];});}
  const blend=(a,b,p)=>a.map((v,i)=>[F.lerp(v[0],b[i][0],p),F.lerp(v[1],b[i][1],p)]);
  const headB=oval(0,0,100,145),headA=Array.from({length:32},(_,i)=>{const a=i*F.TAU/32;return [136*Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.72,130*Math.sin(a)];});
  const points=[[-43,-63],[43,-63],[-43,-20],[43,-20],[0,10],[0,65],[-76,88],[76,88],[0,138],[-70,-110],[0,-143],[70,-110]];
  // One continuous cap becomes one long hairstyle, with a shared collapsed root.
  function contour(vertices){
    const edges=vertices.map((a,i)=>Math.hypot(a[0]-vertices[(i+1)%vertices.length][0],a[1]-vertices[(i+1)%vertices.length][1]));
    const length=edges.reduce((a,b)=>a+b,0);
    return Array.from({length:32},(_,i)=>{
      let d=i*length/32,j=0;while(j<edges.length-1&&d>edges[j])d-=edges[j++];
      const a=vertices[j],b=vertices[(j+1)%vertices.length],t=d/edges[j];
      return [F.lerp(a[0],b[0],t),F.lerp(a[1],b[1],t)];
    });
  }
  const hairB=contour([[-100,-50],[-104,-92],[-87,-127],[-55,-151],[-14,-159],[30,-154],[70,-138],[96,-112],[105,-76],[94,-48],[78,-83],[42,-95],[0,-90],[-43,-99],[-78,-84]]),
    hairA=contour([[-146,102],[-148,-53],[-134,-108],[-104,-139],[-56,-154],[0,-160],[56,-154],[104,-139],[134,-108],[148,-53],[146,102],[114,112],[110,-38],[91,-95],[45,-111],[0,-107],[-45,-111],[-91,-95],[-110,-38],[-114,112]]);
  function feature(i,identity){const [x,y]=points[i];
    if(i<2)return oval(x,y,identity?29:22,identity?7:3);
    if(i<4)return oval(x,y,identity?8:7,identity?8:7);
    if(i===4)return oval(x,y,identity?8:5,15);
    if(i===5)return oval(x,y,identity?20:17,27);
    // Boundary code points have no area on either finished face.
    const a=Math.atan2(y/145,x/100),bx=identity?136*Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.72:100*Math.cos(a),by=(identity?130:145)*Math.sin(a);
    return oval(bx,by,0,0);
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'How a deepfake face swap is made');
    M.transformation(ctx,o.clock,{stages,hold:2,draw(c,s){
      const q=s.phase==='change'?s.p:0,encode=s.from===0?q:1,decode=s.from>=2?1:s.from===1?q:0,
        finish=s.from===3?1:s.from===2?q:0,code=encode*(1-decode);
      H.stage(c,o,s.label);
      H.part(c,o,'frame','group',hot=>{
        K.box(c,{x:64,y:174,w:744,h:472,radius:24,fill:C.navy,stroke:hot||C.blue,width:3});
        K.box(c,{x:92,y:202,w:140,h:182,radius:10,fill:C.indigo});
        K.path(c,{points:[[92,405],[780,405]],stroke:hot||C.dusk,width:4});
        K.path(c,{points:[[240,620],[260,550],[340,510],[510,510],[600,550],[628,620]],closed:true,fill:hot||C.blue,stroke:null});
      });
      const decoding=s.from>=2||(s.from===1&&s.phase==='change'),encoding=s.from>=1||s.phase==='change';
      H.part(c,o,'frame-label','label',hot=>{
        if(encoding&&!decoding){
          H.text(c,'The code:',88,212,{color:hot||C.text});
          H.text(c,'pose and expression',88,252,{color:hot||C.text});
        }else H.text(c,decoding?"A's face, B's expression":"Person B's frame",88,224,{color:hot||C.text});
      });
      H.part(c,o,'face','group',hot=>{
        c.save();c.translate(432,432);c.rotate(-10*Math.PI/180);
        // The same head flattens to a thin pose ring, then grows a new outline.
        const shape=blend(headB,headA,decode),skin=H.mix(C.blueLt,H.mix(C.teal,C.tealLt,.22*finish),decode);
        K.path(c,{points:shape,closed:true,fill:hot||H.mix(skin,C.navy,code),stroke:hot||(code>0?C.amber:C.blueLt),width:F.lerp(5,2,code)});
        const hair=blend(blend(hairB,oval(0,-143,0,0),encode),hairA,decode);
        K.path(c,{points:hair,closed:true,fill:hot||H.mix(C.dusk,C.tealDk,decode),stroke:null});
        for(let i=0;i<12;i++){
          const dot=oval(points[i][0],points[i][1],5,5),form=blend(blend(feature(i,0),dot,encode),feature(i,1),decode);
          const pigment=i>=6?C.blue:C.ink;
          K.path(c,{points:form,closed:true,fill:hot||H.mix(pigment,C.amber,code),stroke:null});
        }
        // Filled annuli avoid zero-width strokes: glasses grow from the eye dots.
        for(const x of [-43,43]){
          const outer=oval(x,-20,32*decode,32*decode),inner=oval(x,-20,26*decode,26*decode).reverse();
          K.path(c,{points:[...outer,outer[0],...inner,inner[0]],closed:true,fill:hot||C.ink,stroke:null});
        }
        const bridge=blend([[-43,-23],[-43,-23],[-43,-23],[-43,-23]],[[-14,-23],[14,-23],[14,-17],[-14,-17]],decode);
        K.path(c,{points:bridge,closed:true,fill:hot||C.ink,stroke:null});
        c.restore();
      });
      H.part(c,o,'seam','line',hot=>{
        c.save();c.translate(432,432);c.rotate(-10*Math.PI/180);
        const ring=oval(0,0,153,166),warm=decode*(1-finish);
        K.path(c,{points:ring,closed:true,fill:null,stroke:hot||H.mix(C.blue,C.amber,warm),width:1.5+5*warm});c.restore();
      });
      H.part(c,o,'method-routes','route',hot=>{
        const routes=[[[1050,286],[1050,330]],[[1050,394],[1050,420],[920,420],[920,448]],[[1050,420],[1210,420],[1210,584],[1190,584]]];
        routes.forEach((points,i)=>K.path(c,{points,stroke:hot||(s.from>=1&&i<2?C.amber:C.blue),width:3,arrow:true}));
      });
      const active=s.from===0?'encoder':s.from===1?(s.phase==='change'?'decoder-a':'code'):'decoder-a';
      for(const [id,x,y,w,h,label] of [['encoder',880,204,336,82,'Shared encoder'],['code',970,330,160,64,'code'],
        ['decoder-a',880,448,310,68,"A's decoder"],['decoder-b',880,550,310,68,"B's decoder"]]){
        H.part(c,o,id,'card',hot=>{
          K.box(c,{x,y,w,h,fill:C.navy,stroke:hot||(id===active?C.amber:C.blue),width:id===active?4:2});
          H.text(c,label,x+w/2,y+h/2+13,{align:'center',color:hot||C.text});
        });
      }
      H.part(c,o,'example','label',hot=>H.text(c,'Invented faces',880,178,{color:hot||C.textDim}));
    }});
    H.note(ctx,o,'People spot deepfakes about as often as chance.');
  });}
  K.register('synthDeepfake',{draw});
})();
