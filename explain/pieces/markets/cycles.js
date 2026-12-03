/* [markets] EXPLAIN.marketsCycles.draw(ctx,V,{p,t,alpha,labels,highlight,
   u:0..1=1}). model(o) returns FIXED illustrative price index [100,120,150,
   135,105,120,144], peak=2,trough=4, and linear marker interpolation.
   Parts: axes, bull-rise, bear-fall, recovery, peak, trough, cursor, title,
   notes. u moves marker over schematic equally spaced time; t pulses it.
   Bull/bear labels are descriptive, not a 20%-threshold classification engine.
   Link econ businessCycle for real output; stock prices are a different series.
   No periodicity, duration, prediction or guaranteed recovery implied. */
(function(){'use strict';const H=window.EXPLAIN.marketsKit,F=window.FLAT,C=F.C;
  function model(o={}){
    const u=H.value(o.u,1);if(!H.valid(u,0,1))return H.bad('Use marker progress u from 0 to 1.');
    const data=[100,120,150,135,105,120,144],time=u*6,i=Math.min(5,Math.floor(time));
    return {ok:true,data,peak:2,trough:4,time,value:F.lerp(data[i],data[i+1],time-i),drawdown:105/150-1,rebound:144/105-1};
  }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,S=>{
    const m=model(o);if(!m.ok)return H.problem(ctx,S,m);
    H.header(ctx,S,'Bull & bear: an illustrative price path','Invented price index; start = 100, no dates or forecast');
    const g=H.axes(ctx,S,{box:[150,226,980,266],xmin:0,xmax:6,ymin:0,ymax:160,xticks:[],yticks:[0,100,150],
      xlabel:(S.labels === false ? 'Time' : 'Time (schematic)'),ylabel:'Price index'});
    [['bull-rise',0,2,C.tealLt],['bear-fall',2,4,C.blueLt],['recovery',4,6,C.tealLt]].forEach(([id,a,b,color])=>H.part(ctx,S,id,'edge',T=>{
      H.line(ctx,T,m.data.slice(a,b+1).map((v,i)=>[g.X(a+i),g.Y(v)]),color,6);
      H.annotation(ctx,T,'label',{ 'bull-rise':'Bull: rising','bear-fall':'Bear: falling',recovery:'Possible recovery'}[id],g.X((a+b)/2),a===0?402:533,{align:'center',color});
    }));
    H.part(ctx,S,'peak','mark',T=>{
      H.dot(ctx,T,g.X(2),g.Y(150),8,C.amber);H.text(ctx,T,'label','Peak 150',g.X(2),176,{align:'center'});
    });
    H.part(ctx,S,'trough','mark',T=>{
      H.dot(ctx,T,g.X(4),g.Y(105),8,C.amber);H.text(ctx,T,'label','105: down 30%',g.X(4)+25,352,{align:'center'});
    });
    H.part(ctx,S,'cursor','mark',T=>H.dot(ctx,T,g.X(m.time),g.Y(m.value),9,C.amber,true));
    H.footer(ctx,S,['Market phases are irregular; recovery is not guaranteed.','Prices differ from real output. Labels are illustrative.']);
  });}
  H.register('marketsCycles',{draw,model});
})();
