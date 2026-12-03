/* EXPLAIN.comedyRuleOfThree.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,
   turn:0..1,highlight,parts,only,except}). turn defaults to seg(t,1.4,2.2).
   highlight: first|second|third|pattern|break. Two circles establish repetition;
   the third changes to a triangle. A craft pattern, not a scientific law or a
   funny joke by itself. t also moves a reading marker; no fixed real timing. */
(function () {
  'use strict';
  const H=window.EXPLAIN.comedyKit,F=window.FLAT,C=F.C;
  function draw(ctx,V,o={}){H.run(ctx,V,o,s=>{
    const turn=H.unit(s.turn,F.seg(s.t,1.4,2.2));
    H.heading(ctx,s,'The rule of three','A craft pattern, not a law: establish, repeat, then vary.');
    const xs=[244,640,1036],ids=['first','second','third'];
    xs.forEach((x,i)=>H.part(ctx,{...s,p:F.stagger(s.p,i,3,.36)},ids[i],'card',a=>{
      H.box(ctx,a,x-172,183,344,350,i===2?C.blue:C.teal);
      H.text(ctx,a,'number',String(i+1),x,244,{size:42,align:'center',color:C.textDim});
      if(i<2)H.token(ctx,a,'motif',x,345,'circle',55);
      else{
        H.part(ctx,{...a,p:a.p*(1-turn)},'expected','mark',b=>H.paint(ctx,b,()=>{
          ctx.strokeStyle=H.color(b,C.blueLt);ctx.lineWidth=4;ctx.setLineDash([9,9]);ctx.beginPath();ctx.arc(x,345,55,0,F.TAU);ctx.stroke();
        }));
        H.token(ctx,{...a,p:a.p*turn},'twist',x,345,'triangle',55,C.amber);
      }
      H.text(ctx,a,'caption',['Establish','Repeat','Vary'][i],x,479,{size:40,align:'center',weight:600});
    }));
    H.part(ctx,s,'pattern','group',a=>{
      H.line(ctx,a,'bracket',[[100,553],[100,571],[782,571],[782,553]],C.tealLt);
      H.annotation(ctx,a,'label','A pattern forms',442,619,{align:'center'});
      H.marker(ctx,a,'reading-marker',[[155,571],[730,571]],F.mod(s.t*.18,1));
    });
    H.part(ctx,s,'break','group',a=>H.annotation(ctx,a,'label','A turn is possible',1036,619,{align:'center',color:C.amber}));
  });}
  H.register('comedyRuleOfThree',draw);
})();
