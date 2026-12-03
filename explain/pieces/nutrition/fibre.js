/* EXPLAIN.fibre.draw(ctx,V,{p,t,labels,alpha,highlight:'soluble'|'insoluble',
     gel:0..1,bulk:0..1})
   Two reusable water/fibre motifs. gel and bulk are illustrative state blends,
   not dose-response relationships. Soluble does NOT always mean gel-forming;
   fermentability and viscosity vary independently. Foods contain mixtures.
   No claim that either category acts identically in everyone. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.nutritionHelpers;
  function draw(ctx,V,o={}){
    const q=H.begin(ctx,V,o);if(!q)return;
    const gel=F.clamp(H.num(o.gel,1)),bulk=F.clamp(H.num(o.bulk,1));
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,q,'Fibre: different properties, different jobs','Plant fibres resist digestion by our small-intestinal enzymes')));
    ['soluble','insoluble'].forEach((id,i)=>window.EXPLAIN.parts.part(ctx, id, 'group', () => (H.item(ctx,q,i,2,p=>{
      const x=48+i*608,cx=x+288;
      window.EXPLAIN.parts.leaf(ctx, id, 'mark', () => (H.box(ctx,x,151,576,474,C.navy,H.accent(q,id))));
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,x+100,236,376,181,C.indigo,undefined,44)));
      if(i===0){
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,x+122,251,332,151,F.rgba(C.teal,0.22+0.48*gel),undefined,52)));
        for(let k=0;k<7;k++){
          const yy=270+k*17;
          window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[x+151,yy],[x+215,yy+Math.sin(k+q.t)*6],[x+281,yy-7],[x+350,yy+5],[x+420,yy]],C.tealLt,3)));
        }
      }else{
        for(let k=0;k<7;k++){
          const xx=x+139+k*45;
          window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[xx,258],[xx+18,322],[xx-4,394]],C.tealLt,6)));
        }
        for(let k=0;k<4;k++)window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[x+133,275+k*33],[x+285,288+k*31],[x+437,274+k*33]],C.teal,5)));
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,x+241,288,94+26*bulk,58+24*bulk,C.blue,undefined,26)));
      }
      for(let k=0;k<10;k++){
        const xx=x+131+F.mod(k*31+q.t*4,314),yy=266+F.mod(k*23,127)+Math.sin(q.t+k)*2;
        window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,xx,yy,3,C.blueLt)));
      }
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.nameCall(ctx,q,[cx,242],x+26,202,i===0?'Soluble fibre':'Insoluble fibre',null,C.tealLt,'right',p)));
      {
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => ((H.text(ctx,i===0?'Some forms make gels':'Helps add stool bulk',x+24,468,p,36))));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => ((H.text(ctx,i===0?'Can slow glucose absorption':'Can help bowel regularity',x+24,514,p,36,C.textDim))));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => ((H.text(ctx,i===0?'Foods: oats, beans':'Foods: wheat bran, vegetables',x+24,593,p,36,C.textDim))));
      }
    }))));
    window.EXPLAIN.parts.leaf(ctx, "label-many-fibres-feed-gut-microbes-foods-contain-mixtures", 'label', () => (H.note(ctx,q,'Many fibres feed gut microbes; foods contain mixtures.')));
    H.end(ctx);
  }
  EX.fibre={draw};window.EXPLAIN.parts.attach(EX.fibre,'fibre',2); EX.pieces.fibre=EX.fibre;
})();
