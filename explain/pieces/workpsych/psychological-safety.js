/* EXPLAIN.workpsychPsychologicalSafety.draw(ctx,V,{p,t,alpha,labels,highlight}).
   Edmondson's team-level belief about interpersonal risk. Three illustrative
   speech acts are examples, not questionnaire items, instructions or outcome data.
   Parts: team (surface/name/definition, ask/admit/challenge with bubble/words),
   standards, title, evidence. t pulses highlighted card accents; no people dependency. */
(function(){
  'use strict';const H=EXPLAIN.workpsychKit,C=FLAT.C;
  H.register('workpsychPsychologicalSafety',(ctx,s)=>{
    H.heading(ctx,s,'Psychological safety in teams','Edmondson · a shared belief about interpersonal risk');
    H.panel(ctx,s,'team',48,169,1184,349,()=>{
      H.text(ctx,s,'name','Safe to speak up',640,232,{size:42,align:'center'});
      H.text(ctx,s,'definition','Questions, mistakes and concerns can be discussed.',640,286,{align:'center',color:C.textDim});
      [['ask','Could you explain?'],['admit','I made a mistake.'],['challenge','I see a problem.']].forEach((d,i)=>{
        const x=72+i*390;
        H.group(ctx,d[0],'card',()=>{
          H.paint(ctx,s,'bubble','region',(q,hot)=>{
            H.box(ctx,x,336,356,114,C.indigo,hot?C.coral:undefined);
            ctx.beginPath();ctx.moveTo(x+48,449);ctx.lineTo(x+48,475);ctx.lineTo(x+80,449);ctx.closePath();ctx.fillStyle=C.indigo;ctx.fill();
          });
          H.text(ctx,s,'words',d[1],x+178,404,{align:'center'});
        });
      });
    },C.teal);
    H.annotation(ctx,s,'standards','Speaking up can coexist with high standards.',640,582,{align:'center',color:C.amber});
    H.footer(ctx,s,'Linked with team learning; context and study design matter.',
      'Illustrative speech; no guarantee of comfort or performance.');
  });
})();
