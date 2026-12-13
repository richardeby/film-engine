/* EXPLAIN.electronicsSoldering.draw(ctx,V,{mode:'steps'|'joints',step,phase,p,t,labels,alpha,highlight})
   Steps 0..4: prepare/tin, heat pad+lead, feed joint, withdraw solder then iron,
   cool/inspect. Without step: 2 s per stage, then hold at 4. phase overrides
   the within-stage progress. These are animation durations, NOT dwell guidance.
   mode:joints compares good wetting and a suspect lumpy/poor-wetting joint.
   Generic through-hole side view; no universal temperature or solder alloy. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.electronicsKit,F=window.FLAT,C=F.C,K=EX.kit;
  function state(o={}){const t=Math.max(0,K.num(o.t)),step=Number.isFinite(o.step)?Math.round(F.clamp(o.step,0,4)):Math.min(4,Math.floor(t/2)),phase=o.phase===undefined?(Number.isFinite(o.step)||step===4?1:F.mod(t,2)/2):K.unit(o.phase);return {step,phase};}
  function joint(ctx,o,id,x,y,bad,built=true){H.part(ctx,o,id,'group',()=>{
    H.part(ctx,o,'board','region',(_,col)=>H.box(ctx,x-170,y,340,32,col(C.tealDk),3));
    H.part(ctx,o,'pad','region',()=>H.box(ctx,x-65,y-9,130,10,C.amber,2));
    H.part(ctx,o,'lead','edge',()=>H.line(ctx,[[x,y-135],[x,y+75]],C.blueLt,10));
    H.part(ctx,o,'fillet','region',(_,col)=>{
      if(!built)return;
      ctx.fillStyle=col(C.blueLt);ctx.beginPath();ctx.moveTo(x-58,y-10);
      if(bad){ctx.bezierCurveTo(x-60,y-110,x+60,y-110,x+58,y-10);}
      else {ctx.bezierCurveTo(x-22,y-12,x-10,y-30,x-5,y-75);ctx.lineTo(x+5,y-75);ctx.bezierCurveTo(x+10,y-30,x+22,y-12,x+58,y-10);}
      ctx.closePath();ctx.fill();
      if(bad){H.line(ctx,[[x-62,y-10],[x-21,y-10]],C.ink,5);H.line(ctx,[[x+21,y-10],[x+62,y-10]],C.ink,5);}
    });
  });}
  function draw(ctx,V,options={}){return H.stage(ctx,V,options,o=>{
    const s=state(o),compare=o.mode==='joints';
    H.title(ctx,o,compare?'Inspect the joint, not just the shine':'Soldering a through-hole connection',compare?'Magnified side view • good wetting versus a suspect joint':'Power off • eye protection • extract fumes • use a stand');
    if(compare){
      joint(ctx,o,'good-joint',330,420,false);joint(ctx,o,'suspect-joint',950,420,true);
      H.part(ctx,o,'good-notes','group',()=>{H.text(ctx,o,'heading','Good wetting',330,210,{align:'center',size:42});H.annotation(ctx,o,'detail','Solder wets pad and lead.',330,545,{align:'center'});H.annotation(ctx,o,'shape','Smooth, concave fillet',330,595,{align:'center',color:C.textDim});});
      H.part(ctx,o,'suspect-notes','group',()=>{H.text(ctx,o,'heading','Poor wetting / suspect',950,210,{align:'center',size:42});H.annotation(ctx,o,'detail','Bead, gaps or disturbed surface',950,545,{align:'center'});H.annotation(ctx,o,'shape','Cold joints may look lumpy.',950,595,{align:'center',color:C.textDim});});
      H.note(ctx,o,'Lead-free joints can be matte • appearance alone cannot prove electrical integrity.');
    }else{
      joint(ctx,o,'workpiece',380,465,false,s.step>=2);
      H.part(ctx,o,'iron','group',()=>{
        const lift=s.step===0?1:s.step===3?F.seg(s.phase,.5,1):s.step===4?1:0,dx=-95*lift,dy=-100*lift;
        H.part(ctx,o,'handle','region',(_,col)=>{H.line(ctx,[[145+dx,230+dy],[245+dx,340+dy]],col(C.teal),38);});
        H.part(ctx,o,'tip','edge',()=>{H.line(ctx,[[245+dx,340+dy],[364+dx,451+dy]],C.blueLt,12);H.line(ctx,[[344+dx,432+dy],[364+dx,451+dy]],C.amberCore,10);});
      });
      H.part(ctx,o,'solder-wire','edge',()=>{
        const lift=s.step<2?1:s.step===3?F.seg(s.phase,0,.4):s.step===4?1:0;
        H.line(ctx,[[650,250],[610,280],[398+lift*160,450-lift*150]],C.blueLt,7);
      });
      H.text(ctx,o,'pad-label','Pad',250,559);H.text(ctx,o,'lead-label','Lead',440,559);
      H.part(ctx,o,'steps','group',()=>{
        const names=['Clean and tin tip','Heat pad + lead','Feed at the joint','Solder off; iron off','Cool; inspect'];
        names.forEach((name,i)=>H.part(ctx,o,'step-'+i,'row',(_,col)=>{
          const y=185+i*82;H.box(ctx,744,y,480,68,col(i===s.step?C.tealDk:C.indigo),12);
          H.text(ctx,o,'label',(i+1)+'. '+name,765,y+45,{color:i===s.step?C.amberCore:C.text});
        }));
      });
      H.note(ctx,o,'Hold still while cooling • timing is symbolic • follow tool/alloy guidance; wash hands.');
    }return {...s,mode:compare?'joints':'steps'};
  });}
  H.register('electronicsSoldering',{draw,state});
})();
