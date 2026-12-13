/* EXPLAIN.gamedesignMDA.draw(ctx,V,o={p,t,alpha,labels,highlight,
   perspective:'designer'|'player'}). Defaults to designer. Fixed MDA vocabulary;
   toy jumping example. Aesthetics means felt experience, not visual style alone.
   Parts: mechanics,dynamics,aesthetics; perspective; mechanics-to-dynamics,
   dynamics-to-aesthetics (IDs denote relation, direction follows perspective). */
(function(){'use strict';
  const {kit:K,gamedesignKit:H}=EXPLAIN,C=FLAT.C;
  function draw(ctx,V,s={}){s=K.state(H.options(s));return K.view(ctx,{...H.V,view:V,alpha:s.alpha},()=>{
    const player=s.perspective==='player';
    H.heading(ctx,s,'MDA: rules, play and experience','Aesthetics = felt experience; example, not a guarantee.');
    H.subtitle(ctx,s,'Mechanics, dynamics and aesthetics');
    H.annotation(ctx,s,'perspective',player?'Player lens: experience toward underlying rules':'Designer lens: rules toward the player experience',640,207,36,'center',C.amber);
    const links=[['mechanics-to-dynamics',232,640],['dynamics-to-aesthetics',640,1048]];
    links.forEach(([id,a,b])=>H.edge(ctx,s,id,player?[[b-36,247],[a+36,247]]:[[a+36,247],[b-36,247]],C.blueLt));
    H.card(ctx,s,'mechanics',56,292,352,240,'Mechanics','Rules\nJump + gravity');
    H.card(ctx,s,'dynamics',464,292,352,240,'Dynamics','Patterns in play\nTime a leap',C.blue);
    H.card(ctx,s,'aesthetics',872,292,352,240,'Aesthetics','Experience\nTension / mastery');
    H.annotation(ctx,s,'qualification','MDA is an analysis and design framework.',640,598,36,'center',C.textDim);
  });}K.register('gamedesignMDA',{draw},{prefix:'gamedesign'});
})();
