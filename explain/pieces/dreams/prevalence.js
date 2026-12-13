/* EXPLAIN.dreamsPrevalence.draw(ctx,V,{frequency='ever'|'monthly',p,t,
   alpha,labels,highlight,animate}) — Saunders et al. 2016 pooled estimates.
   ever:55%, monthly:23%; rounded, heterogeneous self-report studies, not a
   measured 100-person sample. Each square = one percentage point. t moves a
   small attention marker outside the grid, never changes the estimate.
   Parts: grid/{point-1..100}, estimate/{value,label}, attention, source-note,
   uncertainty-note, unit-note. No other pack dependency. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.dreamsKit,C=F.C,K=EX.kit;
  function draw(ctx,V,o={}){o=H.options(o);H.view(ctx,V,o,()=>{
    const monthly=o.frequency==='monthly',value=monthly?23:55;
    H.part(ctx,'grid','group',o,()=>{
      for(let i=0;i<100;i++)H.part(ctx,'point-'+(i+1),'cell',o,q=>
        H.box(ctx,100+(i%10)*43,170+Math.floor(i/10)*40,32,29,
          H.color(o,'point-'+(i+1),i<value?C.tealLt:C.dusk),q,5),i,100);
    });
    H.part(ctx,'estimate','group',o,()=>{
      H.text(ctx,'value','≈'+value+'%',855,305,o,{align:'center',size:96,color:C.tealLt});
      H.lines(ctx,'label',monthly?['report lucid dreams','at least monthly']:['have had a lucid dream','at least once'],855,386,o,{align:'center',size:38});
      H.annotation(ctx,'basis','Pooled survey estimate',855,511,o,{align:'center',color:C.textDim});
    });
    H.part(ctx,'attention','mark',o,q=>H.oval(ctx,75,170+14+(value>50?5:2)*40+Math.sin(H.time(o))*6,6,6,C.amber,q));
    H.annotation(ctx,'source-note','Saunders et al., 2016 · meta-analysis',640,598,o,{align:'center'});
    H.text(ctx,'unit-note',o.labels === false ? 'Each square = 1 percentage point' : 'Each square = 1 percentage point; rounded estimate.',640,646,o,{align:'center'});
    H.annotation(ctx,'uncertainty-note','Self-reports; study populations and methods vary.',640,694,o,{align:'center',color:C.textDim});
  });}
  K.register('dreamsPrevalence',{draw,estimates:Object.freeze({ever:55,monthly:23})});
})();
