/* EXPLAIN.survivalExposure.draw(ctx,V,o={p,t,alpha,labels,highlight,
   mode:'heat'|'cold',parts,only,except}). FIRST STEPS ONLY, not diagnosis.
   Heat: exhaustion signs and stroke emergency; cold: possible hypothermia.
   t is a symbolic thermal cue, not changing temperature or symptom severity.
   Both states end with the exact instruction 'get medical help'. */
(function(){'use strict';const E=window.EXPLAIN,H=E.survivalKit,C=window.FLAT.C;
  function draw(ctx,V,o={}){return H.draw(ctx,V,o,q=>{
    const cold=o.mode==='cold';
    H.header(ctx,q,cold?'Cold exposure • possible hypothermia':'Heat illness • recognise the emergency','First steps only • signs vary; do not wait for all of them');
    H.group(ctx,'thermal-cue',()=>{
      H.paint(ctx,q,'thermometer',()=>{H.box(ctx,96,238,34,214,C.indigo);H.box(ctx,108,275,10,175,cold?C.blueLt:C.coral,5);H.dot(ctx,113,462,35,cold?C.blueLt:C.coral);});
      H.flow(ctx,q,'heat-flow',cold?[[130,510],[176,554]]:[[176,554],[130,510]],cold?C.blueLt:C.coral);
    });
    H.group(ctx,'signs',()=>{
      H.text(ctx,q,'heading','Watch for',211,209,{color:cold?C.blueLt:C.amber});
      const lines=cold?['Shivering, exhaustion','Clumsy or slurred speech','Confusion, drowsiness','Shivering may stop.']:
        ['Heavy sweating','Weakness, dizziness','Confusion or collapse:','suspect heatstroke.','Skin can be sweaty.'];
      lines.forEach((s,i)=>H.text(ctx,q,'sign-'+i,s,211,268+i*52,{color:!cold&&i>=2?C.coral:C.text}));
    });
    H.guide(ctx,q,'first-steps',cold?'Handle gently; keep warm':'Heatstroke: act immediately',cold?
      ['Get shelter; handle gently.','Replace wet clothing.','Insulate body, head, ground.','Warm the core gradually.','No rubbing or direct heat.','Call emergency services','for confusion or collapse.']:
      ['Call emergency help now.','Move to shade or cool air.','Cool rapidly: wet skin; fan.','Cold-water immersion if','safe and supervised.','If confused: no drinks.']);
    H.text(ctx,q,'extra',cold?'Do not give alcohol. Monitor breathing.':'Milder illness: sip water only if alert and able to swallow.',48,608,{color:C.textDim});
    H.text(ctx,q,'scope','First steps only • arrange urgent assessment',48,650,{color:C.textDim});
    H.text(ctx,q,'medical-help','get medical help',48,694,{color:C.coral});
  });} H.register('survivalExposure',{draw});})();
