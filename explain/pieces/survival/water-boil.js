/* EXPLAIN.survivalWaterBoil.draw(ctx,V,o={p,t,alpha,labels,highlight,
   phase:'boil'|'cool',parts,only,except}). Default boil. US CDC boil guidance:
   rolling boil 1 minute, 3 minutes above 6,500 ft (~2,000 m). t is decorative,
   NEVER elapsed treatment time. Pot, water, bubbles, heat, lid and steps move. */
(function(){'use strict';const E=window.EXPLAIN,F=window.FLAT,H=E.survivalKit,C=F.C;
  function draw(ctx,V,o={}){return H.draw(ctx,V,o,q=>{
    const cool=o.phase==='cool';
    H.header(ctx,q,'Safer water • boiling',cool?'After the full boil • cool and cover':'Treat pathogens • use a rolling boil');
    H.group(ctx,'pot',()=>{
      H.paint(ctx,q,'body',()=>{H.box(ctx,173,335,350,185,H.color(q,'pot',C.tealDk));H.line(ctx,[[173,359],[135,359],[135,414],[173,414]],C.blueLt,9);H.line(ctx,[[523,359],[562,359],[562,414],[523,414]],C.blueLt,9);});
      H.paint(ctx,q,'water',()=>H.water(ctx,194,358,308,112));
      if(!cool)H.paint(ctx,q,'bubbles',()=>{for(let i=0;i<14;i++){const x=216+(i*67)%269,y=452-F.mod(q.t*38+i*17,86);H.dot(ctx,x,y,5+i%4,C.blueLt);}},'mark');
      if(cool)H.paint(ctx,q,'lid',()=>{H.box(ctx,162,319,372,18,C.blueLt);H.box(ctx,312,297,63,20,C.teal);});
      H.text(ctx,q,'label',cool?'Cool before drinking':'Rolling boil',215,273,{color:C.tealLt});
    });
    if(!cool)H.paint(ctx,q,'heat',()=>H.flame(ctx,347,616,q.t,.68),'mark');
    H.guide(ctx,q,'method',cool?'Store safely':'Time AFTER boiling starts',cool?
      ['Let the water cool.','Use a clean container.','Keep it covered.','Avoid recontamination.']:
      ['Rolling boil: 1 minute.','Above 6,500 ft: 3 minutes.','(~2,000 m elevation)','Cloudy? Settle or strain','through clean cloth first.','Then cool and cover.']);
    H.footer(ctx,q,['Boiling kills pathogens; it does not remove toxins.',
      'Animation is symbolic • not a treatment timer.']);
  });} H.register('survivalWaterBoil',{draw});})();
