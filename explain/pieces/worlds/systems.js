/* EXPLAIN.worldsSystems.draw(ctx,V,{mode='magic'|'technology',attempt='valid'
   |'limit',p,t,alpha,labels,highlight,parts,only,except}). Fictional system
   design cards: rule, cost and limit plus a worked allowed/blocked attempt.
   Technology is an invented semaphore protocol, not an engineering design.
   Magic has no real-world physical claim. t is an illustrative reading cue.
   Parts: rule,cost,limit,example/{heading,body},rule-example, title,note. */
(function(){'use strict';const E=window.EXPLAIN,H=E.worldsKit,C=window.FLAT.C;
  const modes={magic:{title:'Lantern magic: rules, costs, limits',rule:'Light a held\ncrystal',cost:'One salt bead\nper minute',limit:'No light across\nsealed stone',valid:'Held crystal + salt: light for one minute',blocked:'Sealed stone: the light cannot pass'},
    technology:{title:'Signal towers: rules, costs, limits',rule:'Relay visible\nshutter codes',cost:'One operator\nper tower',limit:'No link through\nopaque fog',valid:'Clear view + staffed towers: message relayed',blocked:'Opaque fog: no optical link'}};
  function draw(ctx,V,o){H.run(ctx,V,o,s=>{const m=modes[s.mode==='technology'?'technology':'magic'],blocked=s.attempt==='limit';
    H.heading(ctx,s,m.title,'Invented rules · not real technical specifications');
    ['rule','cost','limit'].forEach((id,i)=>H.card(ctx,s,id,60+i*400,205,360,220,['Rule','Cost','Limit'][i],m[id],i===1?C.blue:C.teal,i,3));
    H.edge(ctx,s,'rule-example',[[240,432],[240,476]],{motion:!blocked,color:blocked?C.coral:C.amber});
    H.card(ctx,s,'example',60,490,1160,140,blocked?'Blocked attempt':'Allowed attempt',blocked?m.blocked:m.valid,blocked?C.blue:C.teal);
  });}
  H.register('worldsSystems',{draw,modes});
})();
