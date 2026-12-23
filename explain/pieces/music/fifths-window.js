/* Seven neighboring notes form one major scale. Sliding the same band swaps
   one note at its ends. Shared model and motion; music ledger C001-C012. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const notes=['C','G','D','A','E','B','F♯','C♯','G♯','D♯','A♯','F'];
  const slides=[[2.8,4.8],[6,8],[9.2,11.2]],fills=[[0,0],[4.8,5.8],[8,9],[11.2,12.4]];
  const point=(i,r=196)=>[350+r*Math.sin(i*Math.PI/6),408-r*Math.cos(i*Math.PI/6)];
  const spelling=s=>s.replaceAll('#','♯');
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock,scales=['C','G','D','A'].map(key=>E.musicCircle.model(key));
    // The shared sampler supplies all travel and easing on the uneven beats.
    const progress=(a,b)=>M.moverPoint([[0,0],[1,0]],F.seg(t,a,b),{ease:F.smooth})[0];
    const changes=slides.map(([a,b])=>progress(a,b)),shift=changes.reduce((a,b)=>a+b,0);
    const landed=slides.filter(([,b])=>t>=b).length;
    const start=-1+shift,end=5+shift,moving=slides.some(([a,b])=>t>=a&&t<b);
    const step=slides.findIndex(([a,b])=>t>=a&&t<b);
    const sweep=progress(.6,2.6),cursor=-1+6*sweep;
    H.title(ctx,o,'Circle of fifths');
    H.stage(ctx,o,t<2.8?'1. Seven neighbors make C major':t<4.8?'2. One step: F out, F♯ in':
      t<6?'3. That is G major: 1 sharp':t<9.2?'4. Again: C out, C♯ in':'5. Each step adds one sharp');
    H.part(ctx,o,'scale-band','band',hot=>{
      // Round caps add angular reach: trim it to a seven-neighbor window.
      const trim=(2*Math.asin(52/392)-Math.PI/12)/(Math.PI/6);
      const arc=Array.from({length:121},(_,i)=>point(start+trim+(end-start-2*trim)*i/120));
      K.path(ctx,{points:arc,stroke:hot||C.teal,width:104,cap:'round'});
    });
    // The outline travels behind the fixed note faces, keeping their names clear.
    H.part(ctx,o,'home-outline','outline',hot=>{
      const [x,y]=point(shift);
      K.marker(ctx,{x,y,rx:47,fill:null,stroke:hot||(moving?C.amber:C.text),width:4});
    });
    notes.forEach((name,i)=>{
      const [x,y]=point(i),j=i===11?-1:i;
      // The common six remain fully lit; only the two end positions exchange.
      let lit=0;
      for(let k=0;k<4;k++){
        const weight=k===0?1-changes[0]:k===3?changes[2]:changes[k-1]-changes[k];
        if(j>=k-1&&j<=k+5)lit+=weight;
      }
      const swell=t>=.6&&t<=2.6&&j>=-1&&j<=5?Math.max(0,1-Math.abs(j-cursor)/.65):0;
      // During a slide, amber marks the one note leaving and the one arriving.
      const swap=step>=0&&(j===step-1||j===step+6);
      H.part(ctx,o,'note-'+i,'note',hot=>{
        K.marker(ctx,{x,y,rx:41+3*swell,fill:H.mix(C.navy,C.tealDk,lit),
          stroke:hot||(swap?C.amber:H.mix(C.blue,C.tealLt,lit)),width:swap?6:3});
      });
      H.part(ctx,o,'note-name-'+i,'label',hot=>H.text(ctx,name,x,y+14,
        {size:40,align:'center',color:hot||H.mix(C.textDim,C.text,lit)}));
    });
    H.part(ctx,o,'scale-home','label',hot=>H.text(ctx,spelling(scales[landed].major),350,414,
      {size:84,align:'center',color:hot||C.text}));
    H.part(ctx,o,'scale-kind','label',hot=>H.text(ctx,'major',350,465,
      {size:40,align:'center',color:hot||C.text}));
    // A transient reading cursor follows the outside edge, clear of note names.
    M.mover(ctx,t,{start:0,end:2.6,echoes:0,diameter:30,color:C.amber,
      point:M.moverPoint(Array.from({length:121},(_,i)=>point(-1+6*i/120,248)),sweep)});
    H.part(ctx,o,'scale-heading','label',hot=>H.text(ctx,'scale',670,196,{color:hot||C.textDim}));
    H.part(ctx,o,'sharps-heading','label',hot=>H.text(ctx,'sharps',924,196,{color:hot||C.textDim}));
    scales.forEach((scale,i)=>{
      const [begin,finish]=fills[i],q=i===0?1:progress(begin,finish),ready=i===0||t>=finish;
      const active=i>0&&t>=begin&&t<finish,y=222+112*i,baseline=y+63;
      H.part(ctx,o,'row-'+i,'row',hot=>{
        K.box(ctx,{x:654,y,w:594,h:94,radius:12,fill:null,stroke:hot||C.blue,width:2});
        K.box(ctx,{x:657,y:y+3,w:4+584*q,h:88,radius:9,fill:hot||C.tealDk});
      });
      H.part(ctx,o,'scale-name-'+i,'label',hot=>H.text(ctx,spelling(scale.major)+' major',670,baseline,
        {size:44,color:hot||(ready?C.text:C.textDim)}));
      H.part(ctx,o,'sharp-count-'+i,'number',hot=>H.text(ctx,ready?String(scale.count):'?',950,baseline,
        {size:64,align:'center',color:hot||(active||i===landed?C.amber:ready?C.text:C.textDim)}));
      H.part(ctx,o,'sharp-names-'+i,'label',hot=>{
        if(!ready)return H.text(ctx,'—',988,baseline,{size:40,color:hot||C.textDim});
        if(!scale.altered.length)return H.text(ctx,'none',988,baseline,{size:40,color:hot||C.text});
        let x=988;
        scale.altered.forEach((name,j)=>{
          const text=spelling(name);
          H.text(ctx,text,x,baseline,{size:40,color:hot||(j===scale.altered.length-1?C.amber:C.text)});
          ctx.font=F.font(40,500);x+=ctx.measureText(text+' ').width;
        });
      });
    });
    ctx.save();ctx.font=F.font(36,500);
    const note='Each circle is a note. The outlined one is home.';
    const noteFits=ctx.measureText(note).width<=1152;ctx.restore();
    H.note(ctx,o,noteFits?note:'Each circle is a note. Outline = home.');
  });}
  K.register('musicFifthsWindow',{draw},{prefix:'music'});
})();
