/* EXPLAIN.comedyMisdirection.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,
   reveal:0..1,highlight,parts,only,except}). reveal defaults to seg(t,1,2).
   highlight: cue|favoured-reading|alternative|redirect (or a child ID).
   'Mouse in my office' supplies an invented ambiguity: animal vs computer
   device. This is one mechanism for misdirection, not a complete joke, a
   measured probability tree, or a claim that all misdirection is wordplay. */
(function () {
  'use strict';
  const H=window.EXPLAIN.comedyKit,F=window.FLAT,C=F.C;
  function draw(ctx,V,o={}){H.run(ctx,V,o,s=>{
    const r=H.unit(s.reveal,F.seg(s.t,1,2));
    H.heading(ctx,s,'Misdirection: guide the first reading','Invented example; misdirection can also be nonverbal.');
    H.part(ctx,s,'cue','card',a=>{
      H.box(ctx,a,56,245,420,230);H.text(ctx,a,'name','One cue',84,297,{size:40,weight:600});
      H.text(ctx,a,'line','There is a mouse\nin my office.',84,364,{size:38});
    });
    H.part(ctx,s,'favoured-reading','card',a=>{
      H.box(ctx,a,778,138,446,200,C.blue);
      H.text(ctx,a,'name','First reading: animal',800,185,{size:36,weight:600});
      H.part(ctx,a,'animal','group',b=>{
        H.part(ctx,b,'body','region',d=>H.paint(ctx,d,()=>{
          ctx.fillStyle=H.color(d,C.blue);ctx.beginPath();ctx.ellipse(928,269,61,32,0,0,F.TAU);ctx.fill();
        }));
        H.dot(ctx,b,'ear',957,239,19,C.blueLt);H.dot(ctx,b,'nose',990,270,7,C.tealLt);
        H.line(ctx,b,'tail',[[870,276],[844,289],[830,275]],C.blueLt,5);
      });
      H.text(ctx,a,'meaning','Animal',1065,278,{size:36,align:'center'});
    });
    H.arrow(ctx,s,'attention',[[487,302],[635,240],[753,240]],C.blueLt);
    H.part(ctx,{...s,p:s.p*r},'alternative','card',a=>{
      H.box(ctx,a,778,405,446,210);
      H.text(ctx,a,'name','Other reading: device',800,452,{size:36,weight:600});
      H.part(ctx,a,'device','group',b=>{
        H.part(ctx,b,'shell','region',d=>H.paint(ctx,d,()=>{
          ctx.fillStyle=H.color(d,C.teal);ctx.beginPath();F.rrect(ctx,891,488,74,96,35);ctx.fill();
        }));
        H.line(ctx,b,'buttons',[[928,491],[928,525]],C.navy,4);
        H.line(ctx,b,'cable',[[928,488],[928,474],[953,474]],C.tealLt,3);
      });
      H.text(ctx,a,'meaning','Device',1065,550,{size:36,align:'center'});
    });
    H.part(ctx,{...s,p:s.p*r},'redirect','group',a=>{
      H.arrow(ctx,a,'route',[[487,419],[635,510],[753,510]],C.amber);
      H.text(ctx,a,'label','Reinterpret',520,583,{size:36,color:C.amber});
    });
  });}
  H.register('comedyMisdirection',draw);
})();
