/* EXPLAIN.peopleHistorical.draw(ctx,x,feetY,height,o) -> anchors.
   o: {period:'ancient'|'medieval'|'1800s'|'1940s',character,view,facing,
     pose,expression,p:build,t,highlight,labels,label,lx,ly,side,alpha,motion}.
   These are generic selected costume traditions, not portraits and not
   universal world-period uniforms. .periods gives precise scope strings.
   No real person, dynasty, nation, unit or exact dated costume is claimed. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.peopleHelpers;
  const periods=Object.freeze({ancient:'Ancient Mediterranean',medieval:'Medieval Europe','1800s':'1800s European-inspired','1940s':'1940s civilian-inspired'});
  function draw(ctx,x,y,size,o={}) {
    const period=H.pick(o.period,Object.keys(periods),'ancient');
    const a=H.person(ctx,x,y,size,Object.assign({},o,{period}));
    if(H.unit(o.alpha)>0) window.EXPLAIN.parts.link(ctx, "label", 'label', "person", () => (H.label(ctx,o.label||periods[period],a.feet,o)));
    return a;
  }
  H.register('peopleHistorical',{draw,periods});
})();
