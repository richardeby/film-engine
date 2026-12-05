/* Movers pack review: independent 1280x720 stills. Catalogue: assets/movers/showcase.json.
   Deterministic teaching layout, 36 px captions, no narration or external resources. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,K=window.FLAT,V={ox:0,oy:0,s:1};
  const titles=['One move / three views','Flat light / FIGURE light','Narration cues','A performance track','Editable hands','Two people / handshake','A seeded crowd','Aim at a library part','Build and fade','Exploded parts'];
  const clips=[{move:'idle',beats:2},{move:'wavehello',beats:4},{move:'talkhands',beats:4}];
  window.SCENE={explain:true,fps:24,duration:titles.length/24,draw(ctx,t,frame){
    const n=Math.max(0,Math.min(titles.length-1,Math.floor(frame)));
    K.ground(ctx,1280,720,1.1,{motes:{n:20,seed:40}});K.label(ctx,titles[n],48,62,1,{size:44});
    if(n===0)['side','3q','front'].forEach((view,i)=>EX.mover.draw(ctx,V,{x:230+410*i,y:590,move:'wavehello',beat:3,view,label:view}));
    if(n===1)[undefined,'figure'].forEach((look,i)=>EX.mover.draw(ctx,V,{x:380+520*i,move:'walk',beat:1,look,label:i?'FIGURE':'FLAT'}));
    if(n===2)EX.mover.draw(ctx,V,{move:'wavehello',t:2.7,cues:[{beat:0,at:0},{beat:3,at:2.7},{beat:6,at:4}],label:'Beat 3 lands at “hello” / 2.7 s'});
    if(n===3)EX.mover.draw(ctx,V,{track:clips,beat:4,cast:'scientist',label:'Idle → hello → explain'});
    if(n===4){EX.mover.draw(ctx,V,{x:390,move:'wavehello',beat:3,highlight:'hand-R',label:'Highlighted hand'});EX.mover.draw(ctx,V,{x:890,move:'wavehello',beat:3,parts:{'person/hand-R':{dx:80,dy:-50}},label:'Moved hand'});}
    if(n===5)EX.moverPair.draw(ctx,V,{move:'handshake',beat:4,view:'side',cast:['scientist','builder'],label:'One shared pair phase'});
    if(n===6)EX.moverCrowd.draw(ctx,V,{count:12,height:140,y:550,move:'clap',beat:1,layoutOptions:{cols:6},label:'Seeded people / shared clock'});
    if(n===7){EX.mover.draw(ctx,V,{x:930,cast:'builder'});EX.mover.draw(ctx,V,{x:350,move:'idle',look:{piece:{name:'mover',V,o:{x:930,cast:'builder'}},id:'person/head'},point:[930,330],label:'Look and point'});}
    if(n===8)[.15,.5,1].forEach((p,i)=>EX.mover.draw(ctx,V,{x:220+420*i,p,move:'idle',label:'Build '+p}));
    if(n===9){const parts={};for(const [i,id] of EX.moversHelpers.ids.entries())parts['person/'+id]={dx:(i%2?1:-1)*35,dy:(i-6)*6};EX.mover.draw(ctx,V,{move:'idle',parts,highlight:'head',label:'Stable semantic parts'});}
  }};
})();
