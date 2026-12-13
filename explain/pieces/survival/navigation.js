/* EXPLAIN.survivalNavigation.draw(ctx,V,o={p,t,alpha,labels,highlight,
   mode:'stars'|'sun',day:0..1 optional,parts,only,except}). Default stars.
   North-polar schematic based on approximate J2000 RA/declination (degrees).
   Sun is an equinox, 40 N, south-facing profile, NOT a real-time compass.
   day/t moves Sun through an illustrative daylight arc. No clock-time claim. */
(function(){'use strict';const K=window.EXPLAIN.kit,E=window.EXPLAIN,F=window.FLAT,H=E.survivalKit,C=F.C;
  const stars=[['dubhe',165.93,61.75],['merak',165.46,56.38],['phecda',178.46,53.69],
    ['megrez',183.86,57.03],['alioth',193.51,55.96],['mizar',200.98,54.93],['alkaid',206.89,49.31],['polaris',37.95,89.26]];
  const point=s=>{const a=(s[1]-170)*Math.PI/180,r=(90-s[2])*6.2;return [350+r*Math.sin(a),200+r*Math.cos(a)];};
  function draw(ctx,V,o={}){return H.draw(ctx,V,o,q=>{
    const sun=o.mode==='sun';
    H.header(ctx,q,sun?'Navigation • the Sun is a rough cue':'Navigation • find north with Polaris',
      sun?'Example: equinox • 40° N • facing south':'Northern Hemisphere • sky pattern orientation varies');
    if(sun){
      H.paint(ctx,q,'horizon',()=>H.line(ctx,[[91,480],[613,480]],C.tealLt,5),'axis');
      const path=Array.from({length:61},(_,i)=>{const a=Math.PI*i/60;return [112+480*i/60,480-250*Math.sin(a)];});
      H.paint(ctx,q,'sun-path',p=>H.arrow(ctx,path,F.ease.out(p),C.amber),'edge');
      const u=o.day===undefined?F.mod(q.t/12,1):K.unit(o.day,0);
      H.sun(ctx,q,112+480*u,480-250*Math.sin(Math.PI*u));
      H.content(ctx,q,'east','East',96,542);H.content(ctx,q,'west','West',521,542);
      H.text(ctx,q,'noon','South at solar noon',169,603);
      H.guide(ctx,q,'limits','Use several clues',['Generally rises eastward','and sets westward.','Due east/west only near','the equinoxes here.','Seasons and latitude','change the path.']);
      H.footer(ctx,q,['Solar noon is not necessarily 12:00 on a clock.',
        'Schematic arc • confirm with map and compass.']);
    }else{
      const pts=stars.map(point);
      H.group(ctx,'dipper',()=>{
        H.paint(ctx,q,'pattern',()=>H.line(ctx,[pts[0],pts[1],pts[2],pts[3],pts[0]],C.tealDk,3),'edge');
        H.paint(ctx,q,'handle',()=>H.line(ctx,[pts[3],pts[4],pts[5],pts[6]],C.tealDk,3),'edge');
        stars.slice(0,7).forEach((s,i)=>H.paint(ctx,q,s[0],()=>H.dot(ctx,...pts[i],7,H.color(q,s[0],C.blueLt)),'mark'));
        H.text(ctx,q,'label','Big Dipper • pointer stars',70,567);
      });
      H.group(ctx,'polaris',()=>{H.paint(ctx,q,'star',()=>H.dot(ctx,...pts[7],10+Math.sin(q.t*2),H.color(q,'polaris',C.amber)),'mark');
        H.text(ctx,q,'label','Polaris',395,211,{color:C.amber});});
      H.flow(ctx,q,'pointer', [pts[1],pts[0],pts[7]],C.amber);
      H.text(ctx,q,'dubhe-label','Dubhe',142,373);H.text(ctx,q,'merak-label','Merak',141,449);
      H.paint(ctx,q,'leaders',()=>{if(!q.labels)return;H.line(ctx,[[258,366],pts[0]],C.blueLt,2);H.line(ctx,[[255,438],pts[1]],C.blueLt,2);},'edge');
      H.guide(ctx,q,'method','Merak → Dubhe → Polaris',['Extend roughly five gaps','beyond Dubhe.','Polaris is close to the','north celestial pole.','Face it for roughly north.','Not the brightest star.']);
      H.footer(ctx,q,['Clouds, terrain and latitude can hide these stars.',
        'Schematic sky chart • confirm with map and compass.']);
    }
  });} H.register('survivalNavigation',{draw,stars});})();
