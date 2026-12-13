/* EXPLAIN.gamedesignOnboarding.draw(ctx,V,o={p,t,alpha,labels,highlight,
   minute:2.5}). minute is an explicit illustrative time in [0,5]; never a real
   completion promise. t pulses the marker. Parts: goal,try,feedback,practice,
   choice own name/detail; timeline owns ticks/label; current; principle.
   Five equal one-minute blocks are one sample plan, not a standard recipe. */
(function(){'use strict';
  const {kit:K,gamedesignKit:H}=EXPLAIN,C=FLAT.C;
  function draw(ctx,V,s={}){s=K.state(H.options(s));return K.view(ctx,{...H.V,view:V,alpha:s.alpha},()=>{
    H.heading(ctx,s,'Onboarding: the first five minutes','Example plan; timing depends on game and player.');
    H.subtitle(ctx,s,'Make the next action understandable and worth trying');
    const minute=s.minute===undefined?2.5:s.minute;
    if(!Number.isFinite(minute)||minute<0||minute>5)return H.invalid(ctx,s,'Minute must be a number from 0 to 5.');
    const items=[['goal','Goal','See a\npurpose'],['try','Try','Act in\nsafety'],['feedback','Feedback','See what\nhappened'],['practice','Practice','Repeat\nunaided'],['choice','Choice','Make a\ndecision']];
    items.forEach(([id,title,body],i)=>H.card(ctx,s,id,70+i*230,240,218,225,title,body,i%2?C.blue:C.teal));
    H.scope(ctx,s,'timeline',()=>{
      H.line(ctx,s,'line',[[70,530],[1220,530]],C.blueLt,4);
      for(let i=0;i<=5;i++){
        H.line(ctx,s,'tick-'+i,[[70+i*230,519],[70+i*230,542]],C.blueLt,3);
        H.text(ctx,s,'value-'+i,String(i),70+i*230,580,36,'center',C.textDim);
      }
      H.text(ctx,s,'label','minutes',1220,626,36,'right',C.textDim);
    },'axis');
    H.marker(ctx,s,'current',70+minute*230,530);
    H.annotation(ctx,s,'principle','Invite action, give feedback, then allow agency.',70,626,36,'left');
  });}K.register('gamedesignOnboarding',{draw},{prefix:'gamedesign'});
})();
