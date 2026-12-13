/* EXPLAIN.promptingAnatomy.draw(ctx,V,{p,t,alpha,labels,highlight,parts,only,except}).
   Six prompt ingredients around an original schematic courier illustration.
   highlight: subject/style/composition/lighting/lens/mood/preview or part IDs.
   t drives a small attention marker; this is not an image generator or lens
   simulation. V defaults to identity; common options in prompting/_helpers.js. */
(function(){'use strict';
  const E=window.EXPLAIN,H=E.promptingKit,F=window.FLAT,C=F.C;
  const ingredients=[['subject','Subject','A courier'],['style','Style','Flat drawing'],['composition','Composition','Space on right'],['lighting','Lighting','Warm side light'],['lens','Lens','Wide-angle feel'],['mood','Mood','Quiet, hopeful']];
  function draw(ctx,V,options){H.draw(ctx,V,options,o=>{
    o.p=1; const time=H.clock(o);
    // All cards, characters and labels are present before the mechanism starts.
    const visits=[3,2,4,5],starts=[1.2,4.5,7.6,10.8];
    const beats=ingredients.map((_,i)=>{
      const visit=visits.indexOf(i);
      return visit<0?null:H.beat(time,starts[visit],1.2,1.45);
    });
    const v=i=>beats[i]?beats[i].value:1;
    const figureX=640-80*v(2),figureScale=1.1+.35*v(4);
    H.heading(ctx,o,'Anatomy of an image prompt','Six useful ingredients; no universal formula');
    H.part(ctx,o,'preview','group',1,(q,h)=>{
      H.box(ctx,454,170,372,428,q,F.mixHex(C.ink,C.indigo,v(5)),h?C.coral:C.blueLt);
      H.part(ctx,o,'ground','region',q,(r,b)=>H.poly(ctx,[[455,545],[825,580-75*v(4)],[825,596],[455,596]],r,b?C.coral:C.tealDk));
      ctx.save();ctx.translate(770,245);H.sun(ctx,o,'light',0,0,q);ctx.restore();
      H.person(ctx,o,'courier',figureX,545,figureScale,q);
      // A widening wash crosses the existing figure from the light-facing side.
      // The original courier remains fully painted underneath from frame zero.
      H.part(ctx,o,'warm-light','region',q,(r,b)=>{
        if(v(3)<=0)return;
        ctx.save();
        const width=120*v(3),right=figureX+89;
        ctx.beginPath();ctx.rect(right-width,290,width,260);ctx.clip();
        ctx.globalAlpha*=.65;
        const warm=new Proxy(ctx,{
          get(target,key){const value=target[key];return typeof value==='function'?value.bind(target):value;},
          set(target,key,value){target[key]=(key==='fillStyle'||key==='strokeStyle')&&value!==C.ink?(b?C.coral:F.mixHex(value,C.amber,.85)):value;return true;}
        });
        H.person(warm,o,'courier',figureX,545,figureScale,r);
        ctx.restore();
      });
      H.part(ctx,o,'space','region',q,(r,b)=>H.box(ctx,672,330,115,150,r,F.rgba(C.navy,.32),b?C.coral:C.dusk));
      H.annotation(ctx,o,'caption','Schematic',640,635,q,36,C.textDim,'center');
    });
    ingredients.forEach((a,i)=>{
      const right=i>2,x=right?865:60,y=170+(i%3)*147,p=1;
      H.card(ctx,o,a[0],x,y,355,126,p,a[1],[a[2]],(q,hot)=>{
        H.part(ctx,o,'attention','mark',q,(r,b)=>H.dot(ctx,x+330,y+26,5,r,b||hot?C.coral:C.amber));
      });
    });
    const destinations=[[560,340],[480,550],[640,415],[690,390],[800,535],[800,300]];
    ingredients.forEach((a,i)=>{
      const right=i>2,y=196+(i%3)*147,source=[right?845:435,y],dest=destinations[i],beat=beats[i];
      const route=[source,[source[0],dest[1]],dest];
      if(beat){
        H.carrier(ctx,o,'ingredient-flow-'+a[0],route,time,beat.start,beat.arrival);
        H.arrival(ctx,o,'ingredient-arrival-'+a[0],[dest[0]-24,dest[1]-24,48,48],time,beat.arrival);
      }else{
        // Subject/style are already specified. Retain their addressable parts
        // without adding two more deliveries to the four-ingredient example.
        H.part(ctx,o,'ingredient-flow-'+a[0],'mark',1,(q,h)=>{if(h)H.line(ctx,route,q,C.coral,3);});
        H.part(ctx,o,'ingredient-arrival-'+a[0],'mark',1,(q,h)=>{if(h)H.dot(ctx,...dest,14,q,C.coral);});
      }
    });
    H.note(ctx,o,'Lens words suggest a look; they do not guarantee optics.');
  });}
  H.register('promptingAnatomy',draw);
})();
