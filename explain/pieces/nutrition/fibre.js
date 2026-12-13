/* EXPLAIN.fibre.draw(ctx,V,{p,t,labels,alpha,highlight:'soluble'|'insoluble',
     gel:0..1,bulk:0..1})
   Two reusable water/fibre motifs. gel and bulk are illustrative state blends,
   not dose-response relationships. Soluble does NOT always mean gel-forming;
   fermentability and viscosity vary independently. Foods contain mixtures.
   No claim that either category acts identically in everyone. */
(function(){
  'use strict';
  const {nutritionHelpers:H,kit:K,parts:P,motion:M}=window.EXPLAIN, F=window.FLAT, C=F.C;
  function draw(ctx,V,o={}){
    const q=K.state(o,{labels:'boolean'});
    const clock=F.clamp(q.t,0,16);q.p=1;q.t=16;
    return K.view(ctx,{view:V,alpha:q.alpha,skip:P.build(q.p)<=0||q.alpha<=0},()=>{
    const gel=F.clamp(K.number(o.gel,{fallback:1}))*(F.smooth(F.seg(clock,3,3.8))+F.smooth(F.seg(clock,6.5,7.3)))/2,
      bulk=F.clamp(K.number(o.bulk,{fallback:1}))*(F.smooth(F.seg(clock,10,10.8))+F.smooth(F.seg(clock,13.5,14.3)))/2;
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.titleInk,text:'Fibre: different properties, different jobs',p:P.progress(q.p)});
    K.text(ctx,{...H.subInk,text:'Plant fibres resist digestion by our small-intestinal enzymes',p:P.progress(q.p)});
})));
    ['soluble','insoluble'].forEach((id,i)=>P.part(ctx, id, 'group', () => (H.item(ctx,q,i,2,p=>{
      const x=48+i*608,cx=x+288;
      K.box(ctx,{...H.boxInk,x,y:151,w:576,h:474,stroke:F.mixHex(C.dusk,C.coral,K.hot(q.highlight,{id}))});
      K.box(ctx,{...H.boxInk,x:x+100,y:236,w:376,h:181,fill:C.indigo,radius:44});
      if(i===0){
        K.box(ctx,{...H.boxInk,x:x+122,y:251,w:332,h:151,fill:F.rgba(C.teal,0.22+0.48*gel),radius:52});
        for(let k=0;k<7;k++){
          const yy=270+k*17;
          H.stroke(ctx,[[x+151,yy],[x+215,yy+Math.sin(k+q.t)*6],[x+281,yy-7],[x+350,yy+5],[x+420,yy]],C.tealLt,3);
        }
      }else{
        for(let k=0;k<7;k++){
          const xx=x+139+k*45;
          H.stroke(ctx,[[xx,258],[xx+18,322],[xx-4,394]],C.tealLt,6);
        }
        for(let k=0;k<4;k++)H.stroke(ctx,[[x+133,275+k*33],[x+285,288+k*31],[x+437,274+k*33]],C.teal,5);
        K.box(ctx,{...H.boxInk,x:x+241,y:288,w:Math.max(0,94+26*bulk),h:Math.max(0,58+24*bulk),fill:C.blue,radius:26});
      }
      for(let k=0;k<10;k++){
        const xx=x+131+F.mod(k*31+q.t*4,314),yy=266+F.mod(k*23,127)+Math.sin(q.t+k)*2;
        K.marker(ctx,{...H.dotInk,x:xx,y:yy,rx:3,fill:C.blueLt});
      }
      K.scope(ctx,H.labelPart,()=> (H.nameCall(ctx,q,[cx,242],x+26,202,i===0?'Soluble fibre':'Insoluble fibre',null,C.tealLt,'right',p)));
      {
        [
      {id:"label",text:i===0?'Some forms make gels':'Helps add stool bulk',y:468},
      {id:"label",text:i===0?'Can slow glucose absorption':'Can help bowel regularity',y:514,color:C.textDim},
      {id:"label",text:i===0?'Foods: oats, beans':'Foods: wheat bran, vegetables',y:593,color:C.textDim}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,x:x+24,p:P.progress(p),...caption})));
      }
    }))));
    // Four water encounters, one at a time: two gel changes, then two bulk changes.
    // These are qualitative blends, never a numerical dose-response claim.
    for(let round=0;round<4;round++){
      const start=1.2+round*3.5,x=round<2?48:656;
      const path=[[x+156,385],[x+190,367],[x+230,345],[x+290,328]];
      M.mover(ctx,clock,{start,end:start+1.8,path:F.sample(path,false,12)});
      M.arrival(ctx,F.seg(clock,start+1.8,start+2.6),round<2?
        {x:x+122,y:251,w:332,h:151}:{x:x+241,y:288,w:120,h:82});
    }
    P.leaf(ctx, "label-many-fibres-feed-gut-microbes-foods-contain-mixtures", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.noteInk,text:'Many fibres feed gut microbes; foods contain mixtures.',p:P.progress(q.p)});
})));
    });
  }
  K.register('fibre',{draw});
})();
