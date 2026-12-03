/* EXPLAIN.progressiveOverload.draw(ctx,V,{mode:'load'|'reps'|'sets',data,
   p,t,labels,highlight,alpha}). data optionally replaces the example {x,y} points.
   Separate metrics avoid treating load, reps and sets as interchangeable units.
   Defaults are illustrative weekly plans, not expected progress or prescriptions. */
(function(){
  'use strict';
  const E=window.EXPLAIN;
  const examples={
    load:{values:[50,50,52.5,52.5,55,55],unit:'Load (kg)',sub:'Example: same exercise, sets and reps',max:60},
    reps:{values:[8,9,10,10,11,12],unit:'Reps per set',sub:'Example: same exercise, load and set count',max:15},
    sets:{values:[2,2,3,3,3,4],unit:'Sets per session',sub:'Example: same exercise, load and reps',max:6}
  };
  function draw(c,v,o={}){
    const m=Object.prototype.hasOwnProperty.call(examples,o.mode)?examples[o.mode]:examples.load;
    E.dataChart.draw(c,v,Object.assign({},o,{data:o.data===undefined?m.values.map((y,i)=>({x:i+1,y})):o.data,
      title:'Progressive overload',subtitle:m.sub,yLabel:m.unit,xLabel:'Week',yMin:0,yMax:o.data===undefined?m.max:undefined,values:true,
      note:'Illustrative plan; progression need not rise every week.'}));
  }
  E.strengthHelpers.register('progressiveOverload',{draw,examples});
})();
