/* EXPLAIN.workpsychFlow.draw(ctx,V,o).
   o={p,t,alpha,labels,highlight,skill:.72,challenge:.75,marker:true}.
   skill/challenge: illustrative 0..1 coordinates, clamped; not psychometric scores.
   High challenge and high skill highlight a flow region; no exact threshold.
   Parts: plot (surface, low-low, challenge-heavy, skill-heavy, flow-region,
   axes and labels), marker (dot/ring), explanation, title, evidence.
   t pulses marker's emphasis ring; marker coordinates never drift with t. */
(function(){
  'use strict';const K=window.EXPLAIN.kit,H=EXPLAIN.workpsychKit,C=FLAT.C;
  H.register('workpsychFlow',(ctx,s)=>{
    H.heading(ctx,s,'Flow: challenge and skill','Conceptual map · Csikszentmihalyi');
    const x=173,y=170,w=640,h=370;
    H.group(ctx,'plot','group',()=>{
      H.paint(ctx,s,'surface','region',(q,hot)=>H.box(ctx,x,y,w,h,C.indigo,hot?C.coral:undefined));
      const area=(id,a,b,ww,hh,col,label,lx,ly)=>H.group(ctx,id,'region',()=>{
        H.paint(ctx,s,'fill','region',(q,hot)=>{ctx.fillStyle=FLAT.rgba(hot?C.coral:col,.28);ctx.fillRect(a,b,ww,hh);});
        H.lines(ctx,s,'name',label,lx,ly,{color:C.text,align:'center'});
      });
      area('challenge-heavy',x,y,w/2,h/2,C.blue,'Anxiety /\nstrain',x+160,y+64);
      area('flow-region',x+w/2,y,w/2,h/2,C.teal,'Flow',x+480,y+42);
      area('low-low',x,y+h/2,w/2,h/2,C.dusk,'Apathy',x+160,y+286);
      area('skill-heavy',x+w/2,y+h/2,w/2,h/2,C.blue,'Boredom /\nrelaxation',x+480,y+230);
      H.paint(ctx,s,'skill-axis','axis',(q,hot)=>H.line(ctx,[[x,y+h+6],[x+w,y+h+6]],hot?C.coral:C.blueLt,4));
      H.paint(ctx,s,'challenge-axis','axis',(q,hot)=>H.line(ctx,[[x-6,y+h],[x-6,y]],hot?C.coral:C.blueLt,4));
      H.text(ctx,s,'skill-name','Perceived skill →',x+w/2,600,{align:'center'});
      H.text(ctx,s,'skill-low','Low',x,582);
      H.text(ctx,s,'skill-high','High',x+w,582,{align:'right'});
      H.text(ctx,s,'challenge-high','High',x-20,y+30,{align:'right'});
      H.text(ctx,s,'challenge-low','Low',x-20,y+h,{align:'right'});
      H.paint(ctx,s,'challenge-name','label',(q,hot)=>{
        ctx.translate(58,358);ctx.rotate(-Math.PI/2);
        FLAT.text(ctx,'Perceived challenge →',0,0,{size:36,align:'center',color:hot?C.coral:C.text});
      });
    });
    if(s.marker!==false){const mx=x+K.unit(s.skill,.72)*w,my=y+(1-K.unit(s.challenge,.75))*h;
      H.group(ctx,'marker','mark',()=>{
        H.paint(ctx,s,'ring','mark',(q,hot)=>H.dot(ctx,mx,my,18+3*Math.sin(s.t*2),hot?C.coral:C.amber,true));
        H.paint(ctx,s,'dot','mark',(q,hot)=>H.dot(ctx,mx,my,8,hot?C.coral:C.amber));
      });
    }
    const explanation='High challenge\nand high skill\ncan support flow.'+
      (s.marker!==false?'\n\nAmber dot:\nillustrative case.':'');
    H.annotationLines(ctx,s,'explanation',explanation,861,206,{leading:49});
    H.footer(ctx,s,'Simplified regions; boundaries are not measured cutoffs.',
      'Balance alone is insufficient; goals and feedback matter.');
  });
})();
