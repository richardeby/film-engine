/* Physics asset review ONLY: one still per integer frame. Not a film.
   Matching labels: assets/physics/showcase.json. Fixed t per card, p=1.
   No narration, cues, fetches, audio, state accumulation or external assets. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN;
  const cards=[
    ['forces',{t:0,highlight:'net'}],
    ['forces',{mode:'pair',applied:12}],
    ['motionGraphs',{t:2,coefficients:[0,0,1]}],
    ['motionGraphs',{t:2.4,coefficients:[0,6,-1],highlight:'velocity'}],
    ['projectile',{t:0.8,highlight:'vertical'}],
    ['projectile',{t:2.1,highlight:'horizontal'}],
    ['pendulum',{t:0,highlight:'potential'}],
    ['pendulum',{t:3.6,damping:0.22,highlight:'heat'}],
    ['coaster',{progress:0.5,loss:0,highlight:'kinetic'}],
    ['coaster',{progress:0.78,loss:0.2,highlight:'heat'}],
    ['waves',{mode:'transverse',t:0.2,highlight:'amplitude'}],
    ['waves',{mode:'longitudinal',t:0.3,highlight:'particle'}],
    ['interference',{phase:0,t:0.15,highlight:'sum'}],
    ['interference',{phase:Math.PI,t:0.15,highlight:'sum'}],
    ['standingWave',{harmonic:2,t:0,highlight:'nodes'}],
    ['standingWave',{harmonic:3,t:1/12,highlight:'antinodes'}],
    ['spectrum',{selected:'Visible'}],
    ['spectrum',{mode:'visible'}],
    ['circuits',{topology:'series',t:0.6}],
    ['circuits',{topology:'parallel',t:0.6}],
    ['barMagnet',{}],
    ['wireField',{current:5,radius:0.05}],
    ['induction',{t:0,highlight:'current'}],
    ['induction',{t:2,highlight:'current'}],
    ['reflection',{angle:40}],
    ['refraction',{n1:1,n2:1.5,angle:40}],
    ['refraction',{n1:1.5,n2:1,angle:50}],
    ['prism',{}],
    ['lenses',{focal:3,distance:8,height:1.5}],
    ['lenses',{focal:-3,distance:8,height:1.5}],
    ['physicsHeatPump',{p:1}],
    ['physicsHeatPump',{p:0}],
    ['physicsHeatPump',{p:0.5}],
    ['physicsSkyBlue',{p:1}], // Four sky directions; sunlight above the viewer; fixed factor.
    ['physicsSkyBlue',{p:0}], // Warm white sunlight; four sky sources; outlined air dots.
    ['physicsSkyBlue',{p:0.5}], // Straight stripes; outlined molecules; six angled blue arrows each.
    ['physicsDoppler',{p:1}],
    ['physicsDoppler',{p:0}],
    ['physicsDoppler',{p:0.5}],
    ['physicsPulley',{p:1}],
    ['physicsPulley',{p:0}],
    ['physicsPulley',{p:0.5}]
  ];
  window.SCENE={
    explain:true,fps:24,duration:cards.length/24,
    // Exposed for offline consistency checks and downstream review tooling.
    cards,
    draw(ctx,t,frame){
      const i=F.clamp(Math.floor(Number.isFinite(frame)?frame:0),0,cards.length-1),card=cards[i];
      const time=card[1].t||0;
      F.ground(ctx,1280,720,time,{motes:{n:32,seed:71}});
      EX[card[0]].draw(ctx,{ox:0,oy:0,s:1},{p:1,labels:true,...card[1]});
      F.vignette(ctx,1280,720,0.25);
    }
  };
})();
