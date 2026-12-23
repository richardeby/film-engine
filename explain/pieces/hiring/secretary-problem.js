/* A hidden-score hiring puzzle: the first three set a bar, the next
   higher candidate ends the search. Example scores; ledger S001-S012. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const scores=[6,3,8,5,7,10];
  // Leave the last candidate, reach this one, finish seeing the score.
  const visits=[[.6,.6,1.8],[1.8,2.3,3],[3,3.5,4.2],
    [4.2,4.7,5.4],[5.4,5.9,6.6],[6.6,7.2,8.6]];
  const stages=[[0,'1. First three only set the bar'],[4.2,'2. Under the bar: pass'],
    [6.6,'3. Over the bar: hired'],[8.6,'4. Finds the best 4 times in 10'],
    [11.4,'5. A random pick: 1 in 10']];
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock;
    ctx.save();ctx.font=F.font(36,500);
    const squareX=Math.max(342,64+ctx.measureText('random pick').width+24);
    const fullNote='Example scores. In a long line, pass on about 37% first.';
    const note=ctx.measureText(fullNote).width<=1152?fullNote:'Example scores. Long line: pass ~37%.';
    ctx.restore();
    const progress=(a,b)=>M.moverPoint([[0,0],[1,0]],F.seg(t,a,b),{ease:F.smooth})[0];
    const grow=visits.map(([,land,end])=>progress(land,end));
    const bar=6*grow[0]+2*grow[2],barY=430-20*bar,hired=t>=8.6;
    // The first group is marked off from the start: they can never be hired.
    H.part(ctx,o,'group-line','divider',hot=>K.path(ctx,{points:[[405,140],[405,530]],
      stroke:hot||C.textDim,width:3,dash:[10,10]}));
    H.part(ctx,o,'group-name','label',hot=>H.text(ctx,'first three',228,166,{align:'center',color:hot||C.textDim}));
    H.title(ctx,o,'Secretary problem');
    H.stage(ctx,o,stages.filter(([at])=>t>=at).at(-1)[1]);
    for(let i=0;i<10;i++){
      const x=110+118*i,q=grow[i]||0,seen=i<6&&t>=visits[i][2];
      const ink=hired&&i===5?C.tealLt:seen?C.blue:C.blueLt;
      const active=i<6&&t>=visits[i][1]&&t<visits[i][2];
      H.part(ctx,o,'score-column-'+(i+1),'column',hot=>{
        K.box(ctx,{x:x-35,y:230,w:70,h:200,radius:5,fill:null,stroke:hot||C.blue,width:2});
        // A two-pixel empty footing is present before each score is known.
        K.box(ctx,{x:x-33,y:430-Math.max(2,20*(scores[i]||0)*q),w:66,
          h:Math.max(2,20*(scores[i]||0)*q),radius:3,
          fill:hot||(active?C.amber:ink),stroke:null});
      });
      H.part(ctx,o,'score-'+(i+1),'number',hot=>H.text(ctx,
        i<6&&t>=visits[i][1]?String(scores[i]):'?',x,214,
        {align:'center',size:40,color:hot||(active?C.amber:i<6&&q===1?C.text:C.textDim)}));
      H.part(ctx,o,'candidate-'+(i+1),'figure',hot=>{
        const color=hot||(i===5&&active?C.amber:ink);
        K.marker(ctx,{x,y:456,rx:12,fill:color});
        K.box(ctx,{x:x-13,y:471,w:26,h:32,radius:9,fill:color,stroke:null});
        for(const d of [-1,1]){
          K.path(ctx,{points:[[x+d*13,478],[x+d*20,500]],stroke:color,width:7});
          K.path(ctx,{points:[[x+d*7,500],[x+d*9,525]],stroke:color,width:9});
        }
      });
    }
    H.part(ctx,o,'bar','threshold',hot=>K.path(ctx,{points:[[80,barY],[1210,barY]],
      stroke:hot||(t>=.6&&t<1.8||t>=3.5&&t<4.2?C.amber:C.textDim),width:5}));
    H.part(ctx,o,'bar-name','label',hot=>H.text(ctx,'bar',12,barY-12,{color:hot||C.textDim}));
    if(hired)H.part(ctx,o,'hired-tag','label',hot=>H.text(ctx,'hired',700,166,
      {align:'center',color:hot||C.tealLt}));
    // The shared mover samples the same frame throughout, including its rest.
    // Its custom outline surrounds a figure without covering the figure.
    let head;
    M.mover(ctx,t,{start:0,echoes:0,sample:sampleTime=>{
      const leg=visits.findLastIndex(([start])=>sampleTime>=start);
      const x=leg<=0?110:M.moverPoint([[110+118*(leg-1),484],[110+118*leg,484]],
        F.seg(sampleTime,visits[leg][0],visits[leg][1]),{ease:F.smooth})[0];
      head=[x,484];return {point:head,width:104,height:100,alpha:0};
    }});
    E.parts.unowned(ctx,()=>K.box(ctx,{x:head[0]-52,y:434,w:104,h:100,radius:12,
      fill:null,stroke:t>=8.6?C.tealLt:C.amber,width:4}));
    for(const [id,name,y,begin,end,n] of [['rule','this rule',552,8.6,11.4,4],
      ['random','random pick',612,11.4,13.2,1]]){
      H.part(ctx,o,id+'-name','label',hot=>H.text(ctx,name,64,y+31,{color:hot||C.text}));
      for(let i=0;i<10;i++){
        const q=i<n?progress(begin+(end-begin)*i/n,begin+(end-begin)*(i+1)/n):0;
        H.part(ctx,o,id+'-square-'+(i+1),'odds',hot=>{
          K.box(ctx,{x:squareX+50*i,y,w:34,h:34,radius:4,fill:null,stroke:hot||C.blueLt,width:2});
          K.box(ctx,{x:squareX+2+50*i,y:y+32-Math.max(2,30*q),w:30,h:Math.max(2,30*q),radius:2,
            fill:hot||(q>0&&q<1?C.amber:q===1?C.tealLt:C.navy),stroke:null});
        });
      }
      H.part(ctx,o,id+'-result','number',hot=>H.text(ctx,t>=end?(id==='rule'?'4 in 10':'1 in 10'):'?',
        squareX+510,y+37,{size:56,weight:650,color:hot||C.text}));
    }
    // One name for both counts, so the two results can't be misread.
    ['finds the','very best'].forEach((line,i)=>H.part(ctx,o,'result-meaning-'+(i+1),'label',
      hot=>H.text(ctx,line,squareX+698,583+44*i,{color:hot||C.textDim})));
    H.note(ctx,o,note);
  });}
  K.register('hiringSecretaryProblem',{draw},{prefix:'hiring'});
})();
