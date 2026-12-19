/* Seven retained long vowels change on the shared IPA reference chart.
   Transformation; unchanged spellings, schematic chronology, GA endpoints. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const stages=[{label:'Seven long vowels',transition:'Top vowels split; middle vowels rise'},
    {label:'Middle vowels raised',transition:'Lower vowels rise'},
    {label:'Lower vowels raised',transition:'Merger, then modern glides'},
    {label:'The sounds moved; the spellings stayed'}];
  const beats=[0,.6,5,5,8.4,8.4,12.8,16],clock=[0,2,14/3,20/3,28/3,34/3,14,16];
  function beatTime(t){let i=0;while(i<beats.length-2&&t>=beats[i+1])i++;
    return F.lerp(clock[i],clock[i+1],F.seg(t,beats[i],beats[i+1]));}
  const words=['bite','meet','meat','name','boat','boot','house'];
  const starts=['i','e','ɛ','a','ɔ','o','u'];
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // Reserve the left word lane even with unusually wide fallback metrics.
    ctx.save();ctx.font=F.font(36,500);const wide=ctx.measureText('close-mid').width>220;ctx.restore();
    const scale=.9,left=wide?450:382;
    const chart=([x,y])=>[left+scale*(x-360),290+scale*(y-210)];
    const point=id=>{const v=E.sounds.vowels.find(v=>v.id===id);return chart([v.x,v.y]);};
    H.title(ctx,o,'How English vowels moved');
    M.transformation(ctx,beatTime(o.clock),{duration:16,hold:2,ease:'linear',stages,draw(c,s){
      const progress=i=>s.from>i?1:s.from===i&&s.to>i?s.p:0;
      const a=progress(0),b=progress(1),d=progress(2);
      const q=(v,start,end)=>F.smooth(F.seg(v,start,end));
      const splitB=q(a,0,1.1/4.4),splitH=q(a,1.1/4.4,2.2/4.4);
      const riseM=q(a,2.2/4.4,3.3/4.4),riseB=q(a,3.3/4.4,1);
      const meat1=q(b,0,1.1/3.4),boat=q(b,1.1/3.4,2.2/3.4),name1=q(b,2.2/3.4,1);
      const meat2=q(d,0,1.1/4.4),name2=q(d,1.1/4.4,2.2/4.4);
      const biteNow=q(d,2.2/4.4,3.3/4.4),houseNow=q(d,3.3/4.4,1);
      const lerp=(a,b,p)=>a.map((v,i)=>F.lerp(v,b[i],p));
      const i=point('i'),u=point('u'),e=point('e'),mid=point('ə'),open=point('a');
      const pos=[i,lerp(e,i,riseM),lerp(lerp(point('ɛ'),e,meat1),i,meat2),
        lerp(lerp(open,point('ɛ'),name1),e,name2),lerp(point('ɔ'),point('o'),boat),
        lerp(point('o'),u,riseB),u];
      // Separate schematic starts keep the two glides distinct at every stage.
      const midB=[mid[0]-55,mid[1]],midH=[mid[0]+55,mid[1]];
      const openH=[(open[0]+chart([1040,540])[0])/2,open[1]];
      const splitStart=(from,to,p)=>[F.lerp(from[0],to[0],1-(1-p)*(1-p)),F.lerp(from[1],to[1],p**6)];
      const glideStart=[splitStart(i,lerp(midB,open,biteNow),splitB),splitStart(u,lerp(midH,openH,houseNow),splitH)];
      const glideEnd=[lerp(i,point('ɪ'),biteNow),lerp(u,point('ʊ'),houseNow)];
      const spans=[[.6,1.7],[2.8,3.9],[5,6.1],[7.2,8.4],[6.1,7.2],[3.9,5],[1.7,2.8]];
      const extra={0:[10.6,11.7],2:[8.4,9.5],3:[9.5,10.6],6:[11.7,12.8]};
      const active=n=>[spans[n],extra[n]].filter(Boolean).some(([a,b])=>o.clock>=a&&o.clock<b);
      const label=o.clock<.6?'Seven long vowels, before the shift':o.clock<2.8?"1. Top vowels can't rise: they split":
        o.clock<5?'2. meet and boot move up a step':o.clock<8.4?'3. The lower vowels follow':
        o.clock<10.6?'4. meat merges; name rises again':o.clock<12.8?'5. Today: glides start lower':stages[3].label;
      H.stage(c,o,label);
      H.part(c,o,'date','label',hot=>H.text(c,o.clock<2.8?'about 1400':o.clock<8.4?'about 1500':o.clock<10.6?'about 1600':'today',950,205,
        {size:56,align:'right',color:hot||((o.clock>=2.8&&o.clock<3.9)||(o.clock>=8.4&&o.clock<9.5)||(o.clock>=10.6&&o.clock<11.7)?C.amber:C.text)}));
      const corners=[[360,210],[540,540],[1040,540],[1040,210]].map(chart);
      H.part(c,o,'chart','chart',hot=>K.path(c,{points:corners,closed:true,stroke:hot||C.tealLt,width:2}));
      for(const [name,source] of [['close','i'],['close-mid','e'],['open-mid','ɛ'],['open','a']]){
        const y=point(source)[1],left=F.lerp(corners[0][0],corners[1][0],(y-corners[0][1])/(corners[1][1]-corners[0][1]));
        H.part(c,o,'row-'+name,'label',hot=>H.text(c,name,wide?20:64,y+12,{color:hot||C.textDim}));
        H.part(c,o,'guide-'+name,'line',hot=>K.path(c,{points:[[left,y],[corners[2][0],y]],stroke:hot||C.blueLt,alpha:.2,width:2,dash:[4,9]}));
      }
      for(const [name,x] of [['front',corners[0][0]+95],['back',corners[3][0]-95]])
        H.part(c,o,name,'label',hot=>H.text(c,name,x,250,{align:'center',color:hot||C.textDim}));
      // All seven 1400 rings exist beneath the opening tokens. Later tokens
      // cover a ring when they occupy the same sound spot.
      words.forEach((word,n)=>H.part(c,o,word+'-ghost','origin',hot=>{
        const start=point(starts[n]);
        c.save();c.setLineDash([7,5]);
        K.marker(c,{x:start[0],y:start[1],rx:27,fill:null,stroke:hot||C.textDim,width:3,alpha:.65});
        c.restore();
      }));
      const ipa=[splitB<1?'iː':biteNow<1?'əi':'aɪ',riseM<1?'eː':'iː',meat2===1?'iː':meat1===1?'eː':'ɛː',
        o.clock>=10.6?'eɪ':name2===1?'eː':name1===1?'ɛː':'aː',o.clock>=10.6?'oʊ':boat===1?'oː':'ɔː',riseB===1?'uː':'oː',splitH<1?'uː':houseNow<1?'əu':'aʊ'];
      words.forEach((word,n)=>{
        const glide=n===0?0:n===6?1:null;
        const head=glide===null?pos[n]:glideEnd[glide];
        const tail=glide===null?head:glideStart[glide];
        const center=tail,lit=active(n);
        // The IPA circle is the glide's start; the arrowhead is its end.
        H.part(c,o,word+'-sound','vowel',hot=>{
          const tone=hot||(lit?C.amber:C.blueLt);
          const extent=glide===null?0:Math.hypot(head[0]-tail[0],head[1]-tail[1]);
          // An occupied end quality is reached at its circle's rim, keeping
          // the arriving meet/boot IPA clear of the glide's arrowhead.
          let length=extent;
          if(extent>0)for(const j of [1,2,3,4,5]){
            const dx=pos[j][0]-tail[0],dy=pos[j][1]-tail[1];
            const along=(dx*(head[0]-tail[0])+dy*(head[1]-tail[1]))/extent;
            const across2=dx*dx+dy*dy-along*along;
            if(Math.hypot(pos[j][0]-head[0],pos[j][1]-head[1])<60&&across2<34*34){
              const edge=along-Math.sqrt(34*34-across2);
              if(edge>28&&edge<length)length=edge;
            }
          }
          const tip=extent?lerp(tail,head,length/extent):head;
          K.path(c,{points:[tail,tip],stroke:tone,width:3.5,arrow:true,head:Math.min(20,length*.4),headAngle:.55});
          K.marker(c,{x:center[0],y:center[1],rx:28,fill:C.navy,stroke:tone,width:2.5});
        });
        H.part(c,o,word+'-ipa','symbol',hot=>H.text(c,ipa[n],center[0],center[1]+12,{align:'center',color:hot||(lit?C.amberCore:C.text)}));
        const front=n<4;
        const split=glide===null?0:n===0?splitB:splitH;
        c.save();c.font=F.font(36,500);const wordWidth=c.measureText(word).width;c.restore();
        const x=center[0]+(glide===null?(front?-48:44):F.lerp((front?-1:1)*(44+wordWidth/2),front?30:60,split));
        const y=glide===null?head[1]+(n===1?F.lerp(12,4,riseM):n===2?F.lerp(12,48,meat2):12):
          center[1]+F.lerp(58,64,split)+(n===0?160*biteNow*(1-biteNow):0);
        const join=glide===null?[center[0]+(front?-30:30),center[1]]:
          [center[0]+(front?-30:30)*(1-split),center[1]+30*split];
        const attach=glide===null?[x+(front?8:-8),y-12]:[F.lerp(x+(front?wordWidth/2:-wordWidth/2),center[0]+30,split),y-F.lerp(12,29,split)];
        H.part(c,o,word+'-attachment','link',hot=>K.path(c,{points:[join,attach],stroke:hot||C.textDim,width:1.5}));
        H.part(c,o,word+'-word','label',hot=>H.text(c,word,x,y,{align:glide===null?(front?'right':'left'):'center',color:hot||C.text}));
      });
    }});
    // Keep the caveat on one line even with a wide system fallback font.
    ctx.save();ctx.font=F.font(36,500);
    const full='Schematic chart. Which vowel moved first is still debated.';
    const note=ctx.measureText(full).width<=1152?full:'Schematic; order still debated.';ctx.restore();
    H.note(ctx,o,note);
  });}
  K.register('greatVowelShift',{draw});
})();
