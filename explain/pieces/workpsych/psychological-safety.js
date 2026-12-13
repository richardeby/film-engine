/* EXPLAIN.workpsychPsychologicalSafety.draw(ctx,V,{p,t,alpha,labels,highlight}).
   Edmondson's team-level belief about interpersonal risk. Three illustrative
   speech acts are examples, not questionnaire items, instructions or outcome data.
   Parts: team (surface/name/definition, ask/admit/challenge with bubble/words),
   standards, title, evidence. t pulses highlighted card accents; no people dependency. */
(function(){
  'use strict';const H=EXPLAIN.workpsychKit,C=FLAT.C;
  H.enableMechanism('workpsychPsychologicalSafety');
  H.register('workpsychPsychologicalSafety',(ctx,s)=>{
    // Three speech acts enter the shared team space, one at a time. The
    // broad shared band fills as the remarks are received, not a score.
    const time=s.clock,rounds=[1.5,5.7,9.9];
    const received=rounds.reduce((sum,start)=>sum+FLAT.smooth(FLAT.seg(time,start+2.5,start+3.4)),0)/3;
    H.heading(ctx,s,'Psychological safety in teams','Edmondson · a shared belief about interpersonal risk');
    H.panel(ctx,s,'team',48,169,1184,349,()=>{
      H.paint(ctx,s,'receiving','mark',(q,hot)=>{
        H.box(ctx,70,202,1140,58,C.indigo);
        if(received>0){
          ctx.save();ctx.beginPath();ctx.rect(70,202,1140*received,58);ctx.clip();
          H.box(ctx,70,202,1140,58,hot?C.coral:FLAT.mixHex(C.teal,C.tealLt,.18+.22*received));
          ctx.restore();
        }
        rounds.forEach(start=>EXPLAIN.motion.arrival(ctx,FLAT.seg(time,start+2.5,start+2.5+.3),[70,202,1140,58]));
      });
      H.text(ctx,s,'name','Safe to speak up',640,232,{size:42,align:'center'});
      H.text(ctx,s,'definition','Questions, mistakes and concerns can be discussed.',640,499,{align:'center',color:C.textDim});
      [['ask','Could you explain?'],['admit','I made a mistake.'],['challenge','I see a problem.']].forEach((d,i)=>{
        const x=72+i*390;
        H.group(ctx,d[0],'card',()=>{
          H.paint(ctx,s,'bubble','region',(q,hot)=>{
            H.box(ctx,x,336,356,114,C.indigo,hot?C.coral:undefined);
            ctx.beginPath();ctx.moveTo(x+48,449);ctx.lineTo(x+48,475);ctx.lineTo(x+80,449);ctx.closePath();ctx.fillStyle=C.indigo;ctx.fill();
          });
          H.text(ctx,s,'words',d[1],x+178,404,{align:'center'});
          H.paint(ctx,s,'speech','mark',(q,hot)=>{
            EXPLAIN.motion.mover(ctx,time,{start:rounds[i],end:rounds[i]+2.5,
              path:[[x+178,392],[x+178,301],[640,301],[640,232]],label:d[1]});
            if(hot)H.line(ctx,[[x+24,456],[x+332,456]],C.coral,4);
          });
        });
      });
    },C.teal);
    H.annotation(ctx,s,'standards','Speaking up can coexist with high standards.',640,582,{align:'center',color:C.amber});
    H.footer(ctx,s,'Linked with team learning; context and study design matter.',
      'Illustrative speech; no guarantee of comfort or performance.');
  });
})();
