/* EXPLAIN.electronicsBreadboard.draw(ctx,V,{selected:'a3',railSplit:true,p,t,labels,alpha,highlight})
   Deliberately shortened 6-row breadboard: a-e and f-j form separate five-hole
   strips. Two isolated rails, optionally split after row 3. Not a universal board.
   net(hole,o)-> sorted connected hole IDs or [] for invalid input. Hole IDs:
   a1..j6, plus1..plus6, minus1..minus6. t pulses selected contacts, not charge.
   Parts: board > left-row-N/right-row-N > aN..jN; board > rail-plus/minus > segment.
   Power rails have no intrinsic voltage; +/− are intended-use markings only. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.electronicsKit,C=window.FLAT.C;
  function net(hole,o={}){
    const m=/^(plus|minus|[a-j])([1-6])$/.exec(String(hole));if(!m)return [];
    const n=+m[2],s=m[1];
    if(s==='plus'||s==='minus'){const start=o.railSplit===false?1:n<=3?1:4,end=o.railSplit===false?6:start+2;return Array.from({length:end-start+1},(_,i)=>s+(start+i));}
    return (s<='e'?'abcde':'fghij').split('').map(c=>c+n);
  }
  function draw(ctx,V,options={}){return H.stage(ctx,V,options,o=>{
    const selected=typeof o.selected==='string'?o.selected:'a3',connected=net(selected,o),split=o.railSplit!==false;
    H.title(ctx,o,'Inside a solderless breadboard','Cutaway overlay • six rows shown • no power source connected');
    const hole=(id,x,y)=>H.part(ctx,o,id,'cell',(_,col)=>{H.dot(ctx,x,y,11,col(C.ink));if(connected.includes(id))H.dot(ctx,x,y,6+Math.sin(o.t*2),C.amber);});
    H.part(ctx,o,'board','group',()=>{
      H.part(ctx,o,'body','region',(_,col)=>H.box(ctx,56,180,680,400,col(C.indigo),22));
      H.part(ctx,o,'channel','region',()=>{H.box(ctx,443,215,40,329,C.ink,10);H.text(ctx,o,'label','gap',463,604,{align:'center'});});
      ['abcde','fghij'].forEach((letters,side)=>{
        const x=side?510:250;
        for(let row=1;row<=6;row++)H.part(ctx,o,(side?'right':'left')+'-row-'+row,'row',(_,col)=>{
          const y=200+row*50,ids=letters.split('').map(c=>c+row),active=ids.includes(selected);
          H.part(ctx,o,'strip','edge',()=>H.line(ctx,[[x,y],[x+160,y]],active?C.amber:col(C.teal),16));
          ids.forEach((id,j)=>hole(id,x+j*40,y));
        });
        letters.split('').forEach((letter,j)=>H.text(ctx,o,'column-'+letter,letter,x+j*40,222,{align:'center'}));
      });
      ['plus','minus'].forEach((rail,i)=>H.part(ctx,o,'rail-'+rail,'group',()=>{
        const x=110+i*50;H.text(ctx,o,'mark',i?'−':'+',x,222,{align:'center',color:i?C.blueLt:C.coral});
        const groups=split?[[1,3],[4,6]]:[[1,6]];
        groups.forEach(([a,b],j)=>H.part(ctx,o,'segment-'+(j+1),'region',(_,col)=>{
          H.line(ctx,[[x,200+a*50],[x,200+b*50]],connected.includes(rail+a)?C.amber:col(i?C.blue:C.coral),9);
          for(let r=a;r<=b;r++)hole(rail+r,x,200+r*50);
        }));
      }));
      for(let r=1;r<=6;r++)H.text(ctx,o,'row-number-'+r,r,206,212+r*50,{align:'center'});
    });
    (H.annotationEnabled(o, "selection-summary") ? H.part(ctx,o,'explanation','card',(_,col)=>{
      H.box(ctx,780,180,444,437,col(C.indigo));
      const rows=['Five holes per strip.','a–e connect.','f–j connect.','The gap isolates','the two halves.',split?'Middle rail breaks.':'Continuous rails.'];
      rows.forEach((s,i)=>H.annotation(ctx,o,'line-'+i,s,808,235+i*51));
      (H.annotationEnabled(o, "selection-summary") ? H.text(ctx,o,'selection',connected.length?'Selected: '+selected:'Unknown hole ID',808,571,{color:C.amber}) : undefined);
    }) : undefined);
    H.note(ctx,o,'Boards vary • verify connections with continuity, power off, before wiring.');return {selected,connected,railSplit:split};
  });}
  H.register('electronicsBreadboard',{draw,net});
})();
