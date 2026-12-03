/* EXPLAIN.benchPress.draw(ctx,V,{p,t,phase:0..1,labels,highlight,alpha}).
   phase: chest -> press finish; see compoundLift.js for shared states/limits. */
(function(){'use strict';const E=window.EXPLAIN;E.strengthHelpers.register('benchPress',{draw:(c,v,o={})=>E.compoundLift.draw(c,v,Object.assign({},o,{lift:'benchPress'})),pose:(p)=>E.compoundLift.pose('benchPress',p)});})();
