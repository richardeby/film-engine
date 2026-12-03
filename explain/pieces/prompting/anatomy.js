/* EXPLAIN.promptingAnatomy.draw(ctx,V,{p,t,alpha,labels,highlight,parts,only,except}).
   Six prompt ingredients around an original schematic courier illustration.
   highlight: subject/style/composition/lighting/lens/mood/preview or part IDs.
   t drives a small attention marker; this is not an image generator or lens
   simulation. V defaults to identity; common options in prompting/_helpers.js. */
(function(){'use strict';
  const E=window.EXPLAIN,H=E.promptingKit,F=window.FLAT,C=F.C;
  const ingredients=[['subject','Subject','A courier'],['style','Style','Flat drawing'],['composition','Composition','Space on right'],['lighting','Lighting','Warm side light'],['lens','Lens','Wide-angle feel'],['mood','Mood','Quiet, hopeful']];
  function draw(ctx,V,options){H.draw(ctx,V,options,o=>{
    H.heading(ctx,o,'Anatomy of an image prompt','Six useful ingredients; no universal formula');
    H.part(ctx,o,'preview','group',o.p,(q,h)=>{
      H.box(ctx,454,170,372,428,q,C.indigo,h?C.coral:C.blueLt);
      H.part(ctx,o,'ground','region',q,(r,b)=>H.poly(ctx,[[455,545],[825,505],[825,596],[455,596]],r,b?C.coral:C.tealDk));
      H.sun(ctx,o,'light',770,245,q);
      H.person(ctx,o,'courier',560,545,1.45,q);
      H.part(ctx,o,'space','region',q,(r,b)=>H.box(ctx,672,330,115,150,r,F.rgba(C.navy,.32),b?C.coral:C.dusk));
      H.annotation(ctx,o,'caption','Schematic',640,635,q,36,C.textDim,'center');
    });
    ingredients.forEach((a,i)=>{
      const right=i>2,x=right?865:60,y=170+(i%3)*147,p=F.stagger(o.p,i,6,.45);
      H.card(ctx,o,a[0],x,y,355,126,p,a[1],[a[2]],(q,hot)=>{
        H.part(ctx,o,'attention','mark',q,(r,b)=>H.dot(ctx,x+330,y+26,5,r*(.55+.45*Math.sin(o.t*2-i)**2),b||hot?C.coral:C.amber));
      });
    });
    H.note(ctx,o,'Lens words suggest a look; they do not guarantee optics.');
  });}
  H.register('promptingAnatomy',draw);
})();
