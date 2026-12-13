/* EXPLAIN.promptingResponsibility.draw(ctx,V,{p,t,alpha,labels,highlight,
     focus:'likeness'|'copyright'|'disclosure',...parts}).
   Editorial review prompts, not jurisdiction-specific legal advice or a rights
   certification. No permissions are inferred. t pulses the attention dot;
   focus pins its panel (default cycles every 2s). Parts: likeness,copyright,
   disclosure; all own icon and text. Labels are authored recommendations. */
(function(){'use strict';
    const E=window.EXPLAIN,K=E.kit,H=E.promptingKit,F=window.FLAT,C=F.C;
  const ids=['likeness','copyright','disclosure'];
  function draw(ctx,V,options){H.draw(ctx,V,options,(o,time)=>{
    const focus=H.choice(o.focus,ids,ids[F.mod(Math.floor(o.t/2),3)]);
    H.heading(ctx,o,'Likeness, copyright and disclosure','Questions to resolve before sharing');
    const entries=[['likeness','Likeness',['Seek consent for',"a real person's",'likeness. Avoid','implying their','endorsement.']],
      ['copyright','Copyright',['Check rights to','inputs and reuse.','Keep records of','your sources.']],
      ['disclosure','Disclosure',['Label AI media','when needed for','context. Do not','mislead viewers.']]];
    entries.forEach((a,i)=>{const x=60+i*400;
      H.card(ctx,o,a[0],x,180,360,430,F.stagger(o.p,i,3,.4),a[1],[],(q,h)=>{
        H.part(ctx,o,'icon','group',q,(r,b)=>{
          if(i===0){H.dot(ctx,x+180,300,30,r,b?C.coral:C.amberCore);H.box(ctx,x+132,342,96,42,r,b?C.coral:C.teal,null);}
          else if(i===1){H.box(ctx,x+130,267,100,117,r,C.indigo,b?C.coral:C.blueLt);for(let k=0;k<3;k++)H.line(ctx,[[x+150,293+k*28],[x+211,293+k*28]],r,C.tealLt,4);}
          else{H.box(ctx,x+98,282,164,83,r,C.indigo,b?C.coral:C.tealLt);H.text(ctx,o,'label','AI',x+180,341,r,44,C.text,'center');}
        });
        a[2].forEach((line,j)=>H.text(ctx,o,'advice-'+j,line,x+180,420+j*40,q,36,C.text,'center'));
        H.part(ctx,o,'attention','mark',q,(r,b)=>H.dot(ctx,x+326,212,6,r*(focus===a[0]?(.6+.4*Math.sin(o.t*2)**2):.2),b||h?C.coral:C.amber));
      });
    });
    H.note(ctx,o,'Review prompts. Check applicable rules for your use.');
  },false);}
  K.register('promptingResponsibility',{draw});
})();
