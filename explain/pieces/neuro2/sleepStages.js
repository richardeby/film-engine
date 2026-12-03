/* EXPLAIN.sleepStages.draw(ctx,V,{p,t,labels,highlight,page,stage,alpha})
   page:0 N1/N2, 1 N3/REM; stage:'N1'|'N2'|'N3'|'REM' shows one large trace.
   highlight: stage id. waveform(stage,seconds=4) yields synthetic EEG samples.
   Seconds are calibrated; amplitudes are RELATIVE, not microvolts. t moves a
   reading cursor, not the EEG features. EEG alone does not establish REM. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  const stages={N1:['Theta (4-7 Hz)','Light transition'],N2:['Spindles; K-complex','Characteristic events'],
    N3:['Slow waves','High-amplitude delta'],REM:['Low-amplitude','Mixed frequencies']};
  function waveform(stage,seconds=4) {
    const duration=F.clamp(H.num(seconds,4),0.1,20),out=[];
    for(let i=0;i<=Math.ceil(duration*240);i++) {
      const t=Math.min(duration,i/240); let y;
      if(stage==='N2') y=0.09*Math.sin(F.TAU*6*t)+0.55*Math.sin(F.TAU*13*t)*F.bump(t,2.7,0.55)
        -0.85*F.bump(t,0.82,0.16)+0.55*F.bump(t,1.08,0.23);
      else if(stage==='N3') y=0.78*Math.sin(F.TAU*1*t)+0.1*Math.sin(F.TAU*2.2*t);
      else if(stage==='REM') y=0.13*Math.sin(F.TAU*6.3*t)+0.08*Math.sin(F.TAU*17*t)+0.06*Math.sin(F.TAU*3.2*t);
      else y=0.26*Math.sin(F.TAU*5.8*t)+0.07*Math.sin(F.TAU*3.5*t);
      out.push([t,y]);
    }
    return out;
  }
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o))return;
    const selected=stages[o.stage]?[o.stage]:(o.page===1?['N3','REM']:['N1','N2']);
    selected.forEach((stage,i)=>{ return window.EXPLAIN.parts.part(ctx, stage, 'group', () => {
      const top=selected.length===1?265:180+i*235, h=selected.length===1?230:120;
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.content(ctx,stage,60,top+46,o,{size:44,color:H.hot(o,stage)?C.coral:C.text,i,n:selected.length})));
      stages[stage].forEach((s,j)=>window.EXPLAIN.parts.part(ctx, "stages-stage" + '-' + (j + 1), 'group', () => (H.content(ctx,s,60,top+102+j*45,o,{color:C.textDim,weight:400,i,n:selected.length}))));
      EX.signalChart.draw(ctx,null,Object.assign({},o,{p:H.g(o,i,selected.length),rect:[505,top,680,h],
        xDomain:[0,4],yDomain:[-1,1],xTicks:[{value:0,label:'0 s'},{value:2,label:'2 s'},{value:4,label:'4 s'}],
        series:[{id:stage,points:waveform(stage),color:stage==='REM'?C.tealLt:C.amber}],
        cursor:o.animate===false?null:F.mod(H.t(o)*0.45,4)}));
    }); });
    if(selected.includes('N2')) {
      const top=selected.length===1?265:415,h=selected.length===1?230:120,data=waveform('N2');
      const target=t=>{const pt=data[Math.round(t*240)];
        return EX.signalChart.project(pt[0],pt[1],{rect:[505,top,680,h],xDomain:[0,4],yDomain:[-1,1]});};
      window.EXPLAIN.parts.leaf(ctx, "label-k-complex", 'label', () => (H.call(ctx,target(0.82),565,top-38,'K-complex',o,{color:C.blueLt})));
      window.EXPLAIN.parts.leaf(ctx, "label-spindle", 'label', () => (H.call(ctx,target(2.7),1185,top-38,'Spindle',o,{side:'left',color:C.blueLt})));
    }
    window.EXPLAIN.parts.leaf(ctx, "label-illustrative-eeg-relative-amplitude-rem-also-needs-eye-muscle-si", 'label', () => (H.note(ctx,'Illustrative EEG; relative amplitude. REM also needs eye / muscle signals.',o)));
    H.end(ctx);
  }
  H.register('sleepStages',{draw,waveform,stages});
})();
