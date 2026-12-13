/* EXPLAIN.gamedesignPlayerMotivations.draw(ctx,V,o={p,t,alpha,labels,highlight}).
   Bartle's original four-type MUD model, not all players or a personality test.
   Axes: world (left) / players (right), acting (top) / interacting (bottom).
   Parts: axes; achievers,killers,explorers,socializers own name/detail; emphasis.
   t pulses a reading marker at the selected quadrant; default explorers. */
(function(){'use strict';
  const {kit:K,gamedesignKit:H}=EXPLAIN,C=FLAT.C;
  const types=[['achievers','Achievers','Achieve goals',90,220],['killers','Killers','Impose on others',720,220],['explorers','Explorers','Discover systems',90,420],['socializers','Socializers','Build relationships',720,420]];
  function draw(ctx,V,s={}){s=K.state(H.options(s));return K.view(ctx,{...H.V,view:V,alpha:s.alpha},()=>{
    H.heading(ctx,s,"Player motivations: Bartle's model",'One MUD model; interests can overlap and change.');
    H.scope(ctx,s,'axes',()=>{
      H.text(ctx,s,'world','WORLD',330,183,36,'center',C.blueLt);
      H.text(ctx,s,'players','PLAYERS',950,183,36,'center',C.blueLt);
      H.text(ctx,s,'acting','ACTING',640,131,36,'center',C.tealLt);
      H.text(ctx,s,'interacting','INTERACTING',640,622,36,'center',C.tealLt);
      H.line(ctx,s,'horizontal',[[76,396],[1204,396]],C.blueLt,2);
      H.line(ctx,s,'vertical',[[640,194],[640,590]],C.blueLt,2);
    },'axis');
    types.forEach(([id,title,body,x,y])=>H.card(ctx,s,id,x,y,470,160,title,body));
    const chosen=types.find(v=>H.selected(s,v[0]))||types[2];
    H.marker(ctx,s,'emphasis',chosen[3]+24,chosen[4]+28);
  });}K.register('gamedesignPlayerMotivations',{draw},{prefix:'gamedesign'});
})();
