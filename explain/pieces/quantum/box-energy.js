/* EXPLAIN.quantumBoxEnergy.draw(ctx,V,{p,t,alpha,labels,highlight,n:2 [1,4],
   lengthNm:1 [.2,5]}). model(o) returns four electron energy levels in eV,
   selected n and E1; energy(n,lengthNm) returns eV. Ideal nonrelativistic electron
   in a 1D infinite well. Level y is linear in E/E1. t is E1*time/hbar;
   selected wave is Re[psi_n exp(-i n²t)], not a string displacement. */
(function(){
  'use strict';const EX=window.EXPLAIN,F=window.FLAT,H=EX.quantumKit,C=F.C,K=EX.kit;
  const h=6.62607015e-34,e=1.602176634e-19,me=9.1093837e-31;
  function energy(n=1,lengthNm=1){n=Math.round(H.bound(n,1,1,4));const L=H.bound(lengthNm,1,.2,5)*1e-9;return n*n*h*h/(8*me*L*L*e);}
  function model(o={}){const n=Math.round(H.bound(o.n,2,1,4)),lengthNm=H.bound(o.lengthNm,1,.2,5),E1=energy(1,lengthNm);return {n,lengthNm,E1,levels:[1,2,3,4].map(k=>({n:k,energyEV:energy(k,lengthNm),ratio:k*k}))};}
  function draw(ctx,V,o={}){return H.stage(ctx,V,o,s=>{const m=model(o),y=n=>550-21*n*n;
    H.title(ctx,s,'Quantised energy: a particle in a box','Eₙ = n²h²/(8mL²),  n = 1, 2, 3, …');
    H.part(ctx,s,'levels','group',()=>{
      H.part(ctx,s,'zero','axis',q=>H.ink(ctx,q,()=>H.line(ctx,[[250,550],[610,550]],C.textDim,2,[5,8])));
      H.label(ctx,s,'zero-label','0: no state',60,592,{color:C.textDim});
      m.levels.forEach(l=>H.part(ctx,s,'n-'+l.n,'group',q=>{
        H.ink(ctx,q,()=>H.line(ctx,[[250,y(l.n)],[610,y(l.n)]],H.accent(s,'n-'+l.n,l.n===m.n?C.amber:C.tealLt),l.n===m.n?7:4));
        H.content(ctx,s,'number','n = '+l.n,60,y(l.n)+12);H.content(ctx,s,'ratio',l.ratio+' E₁',625,y(l.n)+12);
      }));
      H.content(ctx,s,'scale','Linear energy scale',60,174,{color:C.textDim});
    });
    H.part(ctx,s,'eigenstate','group',()=>{
      H.content(ctx,s,'heading','Selected n = '+m.n,815,190,{color:C.amberCore});
      H.part(ctx,s,'walls','region',q=>H.ink(ctx,q,()=>{for(const x of [810,1180])H.line(ctx,[[x,230],[x,480]],C.blueLt,6);}));
      H.part(ctx,s,'wave','edge',q=>H.ink(ctx,q,()=>{H.line(ctx,[[810,355],[1180,355]],C.textDim,2);H.curve(ctx,H.samples(u=>[810+370*u,355-80*Math.sin(m.n*Math.PI*u)*Math.cos(m.n*m.n*s.t)]),q,H.accent(s,'wave',C.tealLt));}));
      H.content(ctx,s,'wave-label',(s.labels ? 'Re ψₙ (scaled)' : 'Re ψₙ'),815,270,{color:C.tealLt});
      H.content(ctx,s,'length','L = '+H.fixed(m.lengthNm)+' nm',815,530);
      H.label(ctx,s,'energy','E = '+H.fixed(energy(m.n,m.lengthNm),3)+' eV',815,590,{color:C.amberCore});
    });
    H.note(ctx,s,'Electron; infinite walls; wave is not a physical bend.');
  });}
  K.register('quantumBoxEnergy',{draw,model,energy});
})();
