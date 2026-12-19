/* chem2 still-review page, NOT a film. One fully built diagram/key state per
   integer frame. Labels mirror assets/chem2/showcase.json. Do not play this
   as a lesson: the frame order is an asset catalogue, with fixed review times. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.chem2,C=F.C;
  const frames=[
    {asset:'chem2Molecule',label:'Carbon: methane has four single C–H bonds',o:{molecule:'methane',highlight:'group'}},
    {asset:'functionalGroups',label:'Hydroxyl, carbonyl and carboxyl with neutral examples',o:{page:0}},
    {asset:'functionalGroups',label:'Amine and ester with neutral examples',o:{page:1}},
    {asset:'isomers',label:'Structural isomers: butane and 2-methylpropane',o:{mode:'structural'}},
    {asset:'isomers',label:'Geometric isomers: cis- and trans-2-butene',o:{mode:'geometric'}},
    {asset:'polymer',label:'Addition: a polyethylene segment built from ethene',o:{mode:'addition',u:1,highlight:'bond'}},
    {asset:'polymer',label:'Formal peptide condensation: two glycines form a dipeptide and water',o:{mode:'condensation',u:1,highlight:'bond'}},
    {asset:'enzyme',label:'Lock-and-key model: substrate fits a fixed active site',o:{model:'lockKey',bind:1,highlight:'site'}},
    {asset:'enzyme',label:'Induced fit: the active site adjusts during binding',o:{model:'inducedFit',bind:0.5,highlight:'site'}},
    {asset:'activationEnergy',label:'Catalyzed and uncatalyzed free-energy profiles share endpoints',o:{cursor:0.5,highlight:'catalyzed'}},
    {asset:'chemChart',label:'Reusable XY chart with arbitrary illustrative data',o:{domain:[0,4],range:[0,1],box:[170,210,960,320],xTicks:[[0,'0'],[1,'1'],[2,'2'],[3,'3'],[4,'4']],yTicks:[[0,'0'],[0.5,'0.5'],[1,'1']],xLabel:'x (arbitrary units)',yLabel:'y (arbitrary units)',series:[{points:[[0,0.2],[1,0.6],[2,0.4],[3,0.9],[4,0.7]],color:C.tealLt}],cursor:2}},
    {asset:'atp',label:'ATP before hydrolysis: adenosine and three phosphate groups',o:{u:0,highlight:'terminal'}},
    {asset:'atp',label:'ATP hydrolysis products: ADP and inorganic phosphate',o:{u:1,highlight:'energy'}},
    {asset:'respiration',label:'Aerobic respiration overview: approximately 30–32 ATP per glucose',o:{highlight:'etc'}},
    {asset:'galvanicCell',label:'Daniell cell: oxidation, reduction, electron and salt-bridge ion routes',o:{highlight:'bridge'}},
    {asset:'lithiumIon',label:'Lithium-ion discharge: Li+ and external electrons move to positive electrode',o:{mode:'discharge',highlight:'ions'}},
    {asset:'lithiumIon',label:'Lithium-ion charge: both routes reverse under external power',o:{mode:'charge',highlight:'electrons'}},
    {asset:'nucleus',label:'Reusable nucleus: carbon-14 contains six protons and eight neutrons',o:{A:14,Z:6,r:130,symbol:'carbon-14',highlight:'protons'}},
    {asset:'decay',label:'Alpha and beta-minus: balanced examples and nuclear A/Z changes',o:{kind:'compare',u:1,highlight:'emission'}},
    {asset:'decay',label:'Gamma emission lowers nuclear energy without changing A or Z',o:{kind:'gamma',u:1,highlight:'daughter'}},
    {asset:'halfLife',label:'Half-life: expected parent population halves each interval',o:{halfLife:1,n0:100,unit:'time unit',elapsed:2,highlight:'curve'}},
    {asset:'fission',label:'Fission: one balanced U-235 channel emits three neutrons',o:{u:0.7,highlight:'neutrons'}},
    {asset:'fission',label:'Chain reaction: two emitted neutrons cause further fissions',o:{u:1,highlight:'fragments'}},
    {asset:'fusion',label:'Solar fusion: the net multi-step proton-proton process',o:{u:1,highlight:'core'}},
    {asset:'chem2Soap',label:"Soap: coated grease leaves with the rinse",o:{p:1}},
    {asset:'chem2Soap',label:"Soap: water alone leaves grease behind",o:{p:0}},
    {asset:'chem2Soap',label:"Soap: a coated piece lifts from the edge",o:{p:0.5}},
  ];
  window.SCENE={explain:true,fps:24,duration:frames.length/24,
    reviewFrames:frames,
    draw(ctx,t,frame){
      const k=Math.max(0,Math.min(frames.length-1,Math.floor(Number.isFinite(frame)?frame:0))),f=frames[k];
      const o=Object.assign({p:1,t:2.35,labels:true},f.o);
      F.ground(ctx,1280,720,2.35,{motes:{n:30,seed:22,alpha:0.5}});
      if(f.asset==='chem2Molecule'){
        H.title(ctx,'Carbon bonding · methane, CH₄',o);
        EX.chem2Molecule.draw(ctx,{ox:640,oy:340,s:1.3},Object.assign({},o,{labels:false,atomSize:36}));
        H.call(ctx,o,610,340,90,200,'carbon','four covalent bonds');
        H.call(ctx,o,831,340,945,260,'hydrogen','one covalent bond');
        H.note(ctx,'Simplified: flat connectivity; real methane is tetrahedral.',o,620);
        H.note(ctx,'Neutral carbon here has a total bond order of four.',o);
      }else if(f.asset==='nucleus'){
        H.title(ctx,'Inside a nucleus · A = Z + N',o);
        EX.nucleus.draw(ctx,{ox:640,oy:345,s:1},o);
        const pa=EX.nucleus.particle(14,1,130),na=EX.nucleus.particle(14,8,130);
        H.call(ctx,o,640+pa[0],345+pa[1],95,260,'protons','Z = 6','right','protons');
        H.call(ctx,o,640+na[0],345+na[1],980,300,'neutrons','N = 8');
        H.note(ctx,'A = 14 nucleons. Flat packing and colours are conventions.',o);
      }else{
        EX[f.asset].draw(ctx,null,o);
        if(f.asset==='chemChart'){H.title(ctx,'Reusable chart · illustrative data',o);H.note(ctx,'Example values only; this frame makes no scientific claim.',o);}
      }
    }
  };
})();
