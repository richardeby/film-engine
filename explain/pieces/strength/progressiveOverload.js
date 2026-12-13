/* EXPLAIN.progressiveOverload.draw(ctx,V,{mode:'load'|'reps'|'sets',data,
   p,t,labels,highlight,alpha}). data optionally replaces the example {x,y} points.
   Separate metrics avoid treating load, reps and sets as interchangeable units.
   Defaults are illustrative weekly plans, not expected progress or prescriptions. */
(function(){
  'use strict';
  const E=window.EXPLAIN, K=E.kit, F=window.FLAT, M=E.motion;
  const examples={
    load:{values:[50,50,52.5,52.5,55,55],unit:'Load (kg)',sub:'Example: same exercise, sets and reps',max:60},
    reps:{values:[8,9,10,10,11,12],unit:'Reps per set',sub:'Example: same exercise, load and set count',max:15},
    sets:{values:[2,2,3,3,3,4],unit:'Sets per session',sub:'Example: same exercise, load and reps',max:6}
  };
  function draw(c,v,o={}){
    const m=Object.prototype.hasOwnProperty.call(examples,o.mode)?examples[o.mode]:examples.load;
    const clock=16*K.unit(o.p);
    const points=E.dataChart.draw(c,v,Object.assign({},o,{p:1,t:16,data:o.data===undefined?m.values.map((y,i)=>({x:i+1,y})):o.data,
      title:'Progressive overload',subtitle:m.sub,yLabel:m.unit,xLabel:'Week',yMin:0,yMax:o.data===undefined?m.max:undefined,values:true,
      note:'Illustrative plan; progression need not rise every week.'}));
    if(!points?.length)return;
    const data=E.dataChart.clean(o.data===undefined?m.values.map((y,i)=>({x:i+1,y})):o.data);
    K.view(c,{view:v,alpha:K.unit(o.alpha)},()=>{
      // Fixed observations remain readable. A result pill follows each weekly
      // position in a clear lane below the curve, then takes the next load.
      const span=13/Math.max(1,points.length-1);
      for(let i=1;i<points.length;i++){
        const start=1.2+(i-1)*span,end=start+span*.72;
        const from=[points[i-1][0],points[i-1][1]+94],to=[points[i][0],points[i][1]+94];
        const changed=data[i-1].y!==data[i].y;
        M.mover(c,clock,{start,end,sample:time=>({
          point:M.moverPoint([from,to],F.smooth(F.seg(time,start,end))),label:K.format(data[i-1].y)+(o.mode===undefined||o.mode==='load'?' kg':''),
          textAlpha:changed?1-F.smooth(F.seg(time,end-.2,end)):1
        })});
        M.mover(c,clock,{start:end,end:start+span,echoes:0,sample:time=>({
          point:to,label:K.format(data[i].y)+(o.mode===undefined||o.mode==='load'?' kg':''),textAlpha:changed?F.smooth(F.seg(time,end,end+.2)):1
        })});
        M.arrival(c,F.seg(clock,end,start+span),{x:to[0],y:to[1],r:34});
      }
    });
  }
  K.register('progressiveOverload',{draw,examples});
})();
