/* EXPLAIN.bodyLieCues.draw(ctx,V,{p:1,t:0,labels:true,highlight,alpha:1,
   mode:'accuracy'|'cues',parts,only,except}). All labels are fixed research claims.
   Accuracy is the rounded pooled 54% correct judgment rate, NOT the probability
   that a person is lying. 50% is a balanced binary-chance reference. No cue score.
   Parts: accuracy/{bar,chance,axis,value,...} OR gaze,fidgeting,posture;
   plus title,scope-note,research-caveat. t animates highlight emphasis only. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.bodyKit,F=window.FLAT,C=F.C;
  H.register('bodyLieCues',(ctx,S)=>{
    const clock=EX.kit.number(S.t,{min:0,max:16});
    S={...S,p:1,t:16};
    H.header(ctx,S,'No single reliable lie cue','Bond & DePaulo (2006): pooled judgment accuracy');
    if(S.mode==='cues') {
      [['gaze','Gaze aversion',220],['fidgeting','Fidgeting',640],['posture','Posture',1060]].forEach(([id,label,x],i)=>{
        H.group(ctx,S,id,'group',T=>{
          H.person(ctx,T,'person',x,443,.86,{gaze:i===0?-1:0,openness:i===2?0:.5,lean:i===1?Math.sin(S.t*2)*.3:0});
          H.text(ctx,T,'caption',label,x,505,{align:'center'});
          H.annotation(ctx,T,'limit','No reliable verdict',x,550,{align:'center',color:C.amberCore});
          const start=1+i*4.6,side=i===2?-1:1;
          EX.motion.mover(ctx,clock,{start,end:start+2.9,path:[[x+side*78,245],[x+side*96,315],[x+side*96,455],[x+side*210,455],[x+side*210,540]]});
          if(S.labels)EX.parts.unowned(ctx,()=>EX.kit.path(ctx,{
            points:[[x+side*150,562],[x-side*150,562]],stroke:C.amberCore,width:3,trim:true,
            p:F.smooth(F.seg(clock,start+2.9,start+3.5))*(1-F.smooth(F.seg(clock,start+3.8,start+4.3)))
          }));
        });
      });
      H.footer(ctx,S,'About 54% correct overall does not validate these cues.');
    } else {
      H.group(ctx,S,'accuracy','group',T=>{
        H.text(ctx,T,'chart-label','Correct judgments',100,205);
        H.paint(ctx,T,'track','region',U=>H.box(ctx,100,247,680,80,H.color(U,C.indigo),12));
        H.paint(ctx,T,'bar','bar',U=>H.box(ctx,100,247,680*.54*F.ease.out(U.p),80,H.color(U,C.teal),12));
        H.paint(ctx,T,'chance','edge',U=>H.line(ctx,[[440,230],[440,361]],H.color(U,C.amber),4,[8,7]));
        H.group(ctx,T,'axis','axis',U=>{
          H.paint(ctx,U,'line','edge',A=>H.line(ctx,[[100,363],[780,363]],H.color(A,C.blueLt),2));
          [0,50,100].forEach(n=>H.text(ctx,U,'tick-'+n,n+'%',100+n*6.8,409,{align:'center'}));
        });
        H.text(ctx,T,'chance-label',(S.labels === false ? '50% chance' : '50% chance*'),440,470,{align:'center',color:C.amberCore});
        H.text(ctx,T,'value','≈54%',1010,310,{size:88,align:'center',color:C.tealLt});
        H.text(ctx,T,'value-label','Correct overall',1010,370,{align:'center'});
        H.annotation(ctx,T,'difference','≈4 percentage points above chance',640,542,{align:'center'});
      });
      H.footer(ctx,S,'*Balanced truth/lie choices; a pooled mean, not a cue test.');
    }
  },{correctRate:.54,chanceRate:.5});
})();
