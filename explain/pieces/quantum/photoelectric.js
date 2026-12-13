/* EXPLAIN.quantumPhotoelectric.draw(ctx,V,{p,t,alpha,labels,highlight,
   workEV:2.3 [1,6],lowRatio:.8 [.2,.99],highRatio:1.4 [1.01,2],
   lowIntensity:3 [1,3] integer,highIntensity:1 [1,3] integer}).
   solve(ratio,workEV)->{photonEV,thresholdTHz,frequencyTHz,emits,kineticEV}.
   Two monochromatic beams on identical ideal surfaces, single-photon regime.
   Intensity changes symbolic photon flux at each FIXED frequency, not Kmax.
   t drives schematic absorption/emission cycles; no flight-time or current calibration. */
(function(){
  'use strict';const EX=window.EXPLAIN,F=window.FLAT,H=EX.quantumKit,C=F.C,hEV=6.62607015e-34/1.602176634e-19,K=EX.kit;
  function solve(ratio=1.4,workEV=2.3){ratio=H.bound(ratio,1.4,.2,2);workEV=H.bound(workEV,2.3,1,6);const photonEV=ratio*workEV;return {ratio,workEV,photonEV,thresholdTHz:workEV/hEV/1e12,frequencyTHz:photonEV/hEV/1e12,emits:ratio>1,kineticEV:ratio>=1?Math.max(0,photonEV-workEV):null};}
  function draw(ctx,V,o={}){return H.stage(ctx,V,{...o,p:1},s=>{const time=K.number(s.t,{min:0,max:16}),work=H.bound(o.workEV,2.3,1,6),specs=[['below',60,H.bound(o.lowRatio,.8,.2,.99),Math.round(H.bound(o.lowIntensity,3,1,3))],['above',670,H.bound(o.highRatio,1.4,1.01,2),Math.round(H.bound(o.highIntensity,1,1,3))]];
    H.title(ctx,s,'Photoelectric effect: frequency first','Threshold f₀ = Φ/h; above it, Kmax = hf − Φ');
    for(const [id,x,ratio,intensity] of specs)H.part(ctx,s,id,'card',q=>{
      const m=solve(ratio,work),count=Math.round(2*intensity),u=F.mod(16/3,1);
      H.ink(ctx,q,()=>H.box(ctx,x,155,550,456,C.indigo));
      H.content(ctx,s,'heading',(m.emits?'Above':'Below')+' threshold',x+22,205,{color:m.emits?C.tealLt:C.blueLt});
      H.content(ctx,s,'frequency','f = '+H.fixed(ratio,2)+' f₀',x+22,250);
      H.part(ctx,s,'metal','region',b=>{H.ink(ctx,b,()=>H.box(ctx,x+235,295,42,210,H.accent(s,'metal',C.tealDk),6));H.content(ctx,s,'label','Metal',x+208,554);});
      H.part(ctx,s,'photons','group',()=>{for(let i=0;i<count;i++)H.part(ctx,s,'photon-'+i,'mark',b=>H.ink(ctx,b,()=>{
        const yy=310+i*32;H.line(ctx,[[x+35,yy],[x+215,yy]],F.rgba(C.amber,.3),2);
        if(u<.5)H.dot(ctx,x+35+u*400,yy,6,H.accent(s,'photon-'+i,C.amber));
      }));});
      H.part(ctx,s,'electrons','group',()=>{
        if(m.emits)for(let i=0;i<count;i++)H.part(ctx,s,'electron-'+i,'mark',b=>H.ink(ctx,b,()=>{
          const yy=310+i*32;H.line(ctx,[[x+285,yy],[x+495,yy]],F.rgba(C.blueLt,.3),2,[4,7]);
          if(u>=.5)H.dot(ctx,x+285+(u-.5)*400,yy,7,H.accent(s,'electron-'+i,C.blueLt));
        }));
        (m.emits ? H.content(ctx,s,'result',m.emits?'Electrons':'None emitted',x+298,292,{color:C.blueLt}) : H.label(ctx,s,'result',m.emits?'Electrons':'None emitted',x+298,292,{color:C.blueLt}));
      });
      H.label(ctx,s,'flux','Intensity ×'+H.fixed(intensity,0),x+22,590);
      H.label(ctx,s,'kinetic',m.emits?'Kmax '+H.fixed(m.kineticEV,2)+' eV':'hf < Φ',x+280,590,{color:C.amberCore});
    });
    H.label(ctx,s,'work','Same surface: Φ = '+H.fixed(work,2)+' eV; f₀ ≈ '+H.fixed(solve(1,work).thresholdTHz,0)+' THz',60,635);
    H.note(ctx,s,'Fixed f: intensity adds flux. Single-photon model.');
    // Retained photon marks show the original symbolic flux; one shared token
    // demonstrates absorption at a time. Low-energy photons never accumulate.
    for(const [start,which,lane] of [[1.2,0,0],[4.1,0,1],[7,1,0],[11.1,1,1]]){
      const [,x,ratio]=specs[which],m=solve(ratio,work),y=310+lane*32;
      EX.motion.mover(ctx,time,{start,end:start+1.8,path:[[x+35,y],[x+256,y]]});
      EX.motion.arrival(ctx,F.seg(time,start+1.8,start+2.2),{x:x+235,y:295,w:42,h:210});
      if(m.emits){
        EX.motion.mover(ctx,time,{start:start+2.2,end:start+3.4,path:[[x+285,y],[x+495,y]]});
        EX.motion.arrival(ctx,F.seg(time,start+3.4,start+3.8),{x:x+275,y:558,w:250,h:48});
      }else EX.motion.arrival(ctx,F.seg(time,start+2.2,start+2.6),{x:x+290,y:255,w:250,h:48});
    }
  });}
  K.register('quantumPhotoelectric',{draw,solve});
})();
