/* EXPLAIN.longevityExpectancy.draw(ctx,V,{p,t,alpha,labels,highlight,
     mode:'century'|'recent',reveal:1}). .series has fixed NCHS US both-sex
   period life expectancy at birth, years. Century: 1900,1950,2000,2019;
   recent: 2019..2022. NOT global data or a current 2026 estimate.
   Straight connectors between selected years do not reconstruct annual history.
   Parts: axes, series, year-YYYY (point,value), coverage, interpretation.
   reveal builds line left-to-right. t never changes recorded values. */
(function(){
  'use strict';const H=EXPLAIN.longevityKit,C=FLAT.C,K=window.EXPLAIN.kit;
  const series={century:[[1900,47.3],[1950,68.2],[2000,76.8],[2019,78.8]],recent:[[2019,78.8],[2020,77.0],[2021,76.4],[2022,77.5]]};
  H.register('longevityExpectancy',(ctx,S)=>{
    const recent=S.mode==='recent',data=series[recent?'recent':'century'];
    H.header(ctx,S,'US life expectancy at birth',recent?'Vital statistics | selected years 2019–2022':'Historical vital statistics | selected years 1900–2019');
    const xmin=data[0][0],xmax=data[data.length-1][0],ymin=recent?74:0,ymax=recent?80:100;
    const xy=d=>[140+(d[0]-xmin)/(xmax-xmin)*1030,538-(d[1]-ymin)/(ymax-ymin)*325];
    H.group(ctx,'axes','axis',()=>{
      H.mark(ctx,S,'lines','axis',()=>H.line(ctx,[[140,202],[140,538],[1170,538]],C.blueLt));
      H.text(ctx,S,'unit','Years',48,177,{color:C.textDim});
      (recent?[74,76,78,80]:[0,25,50,75,100]).forEach(v=>{
        const y=538-(v-ymin)/(ymax-ymin)*325;
        H.mark(ctx,S,'grid-'+v,'edge',()=>H.line(ctx,[[140,y],[1170,y]],FLAT.rgba(C.blueLt,.18),2));
        H.text(ctx,S,'tick-'+v,String(v),116,y+12,{align:'right',color:C.textDim});
      });
      data.forEach(d=>H.text(ctx,S,'year-'+d[0],String(d[0]),xy(d)[0],585,{align:'center'}));
    });
    H.mark(ctx,S,'series','edge',(q,hot)=>H.line(ctx,FLAT.sub(FLAT.poly(data.map(xy)),0,K.unit(S.reveal)),hot?C.coral:C.tealLt,6));
    data.forEach((d,i)=>{
      const [x,y]=xy(d);
      H.group(ctx,'year-'+d[0],'group',()=>{
        H.mark(ctx,S,'point','mark',(q,hot)=>H.dot(ctx,x,y,8,hot?C.coral:C.tealLt),'year-'+d[0]);
        H.text(ctx,S,'value',d[1].toFixed(1),i===0?x+16:x,y-25,{align:i===0?'left':'center',color:C.amberCore});
      });
    });
    H.annotation(ctx,S,'coverage',recent?'Vertical axis: 74–80 years; recent change is magnified.':'1900: limited registration area; coverage later expanded.',48,648,{color:C.textDim});
    H.annotation(ctx,S,'interpretation','Period estimate; not maximum lifespan or a personal forecast.',48,694,{color:C.textDim});
  },{series});
})();
