/* Ocean asset review board: one frozen, fully built state per frame, 0..14.
   NOT a film or a narration timeline. Render the listed stills for review.
   The frame list is also assets/ocean/showcase.json. Draws only through FLAT.
   Piece-local t is intentional: these stills freeze useful animation moments. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.oceanHelpers, C=F.C;
  const frames=[
    ['oceanZones',{mode:'zones',highlight:'hadal'}],
    ['oceanZones',{mode:'conditions',highlight:'light'}],
    ['seafloor',{highlight:'ridge'}],
    ['thermohaline',{highlight:'sinking'}],
    ['gyres',{hemisphere:'both'}],
    ['tides',{kind:'spring',highlight:'high'}],
    ['tides',{kind:'neap',highlight:'moon'}],
    ['oceanWaves',{mode:'deep',t:2.25,highlight:'particle'}],
    ['oceanWaves',{mode:'breaking',highlight:'crest'}],
    ['acidification',{mode:'chemistry',highlight:'hydrogen'}],
    ['acidification',{mode:'shells',highlight:'carbonate'}],
    ['hydrothermalVents',{highlight:'microbes'}],
    ['marineFoodWeb',{highlight:'phyto'}],
    ['oceanMolecule',{}],
    ['oceanChart',{}],
    ['oceanElNino',{p:1}],
    ['oceanElNino',{p:0}],
    ['oceanElNino',{p:0.5}],
    ['oceanTsunami',{p:1}],
    ['oceanTsunami',{p:0}],
    ['oceanTsunami',{p:0.5}],
    ['oceanSalt',{p:1}],
    ['oceanSalt',{p:0}],
    ['oceanSalt',{p:0.5}],
  ];
  window.SCENE={
    explain:true,fps:24,duration:frames.length/24,
    draw(ctx,t,frame) {
      const i=Math.max(0,Math.min(frames.length-1,Math.floor(Number.isFinite(frame)?frame:0))), [name,opt]=frames[i];
      const o=Object.assign({p:1,t:2.8,labels:true},opt);
      F.ground(ctx,1280,720,o.t,{motes:{n:24,seed:47,alpha:0.35}});
      if(name==='oceanMolecule') {
        H.title(ctx,o,'Reusable molecule library');
        [['CO2',240,290],['H2O',640,290],['H2CO3',1040,290]].forEach(([kind,x,y])=>EX.oceanMolecule.draw(ctx,{ox:x,oy:y,s:1},{...o,kind}));
        H.call(ctx,o,'molecule',[240,290],[60,160],'Carbon dioxide');
        H.call(ctx,o,'molecule',[640,290],[550,160],'Water');
        H.call(ctx,o,'molecule',[1040,217],[900,160],'Carbonic acid');
        H.text(ctx,o,'C: carbon · O: oxygen · H: hydrogen',640,530,{align:'center'});
        H.text(ctx,o,'Also: bicarbonate, carbonate, ions, O₂ and H₂S.',640,593,{align:'center'});
        H.note(ctx,o,'Conventional 2D structures; sizes and colours symbolic.');
      } else if(name==='oceanChart') {
        H.title(ctx,o,'Reusable chart · pH is logarithmic');
        EX.oceanChart.draw(ctx,{ox:0,oy:0,s:1},{...o,data:[{label:'pH 8.2',value:1},{label:'pH 8.1',value:1.259},{label:'pH 8.0',value:1.585}],box:[190,220,900,320],domain:[0,2],ticks:[0,1,2],title:'H⁺ relative to pH 8.2',highlight:'pH 8.1'});
        H.note(ctx,o,'Illustrative pH scenarios, not a time series or forecast.');
      } else EX[name].draw(ctx,{ox:0,oy:0,s:1},o);
    },
  };
})();
