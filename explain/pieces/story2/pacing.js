/* EXPLAIN.pacing.draw(ctx,V,{p,t,alpha,labels,highlight,mode,durations,cells,title,note}).
   mode: 'duration' (default, summary vs scene) | 'tension' (length/tension matrix).
   durations: <=2 {id,label,text,span,effect,compress:boolean}; cells: <=4
   {id,text}. Matrix order: short/low, long/low, short/high, long/high.
   Text lengths and marks are schematic; NO speed/tension ratios or measurements.
   highlight: summary/scene or shortLow/longLow/shortHigh/longHigh by default. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit, H=EX.story2, C=F.C;
  const durations=[{id:'summary',label:'Summary',text:'For a week, Mara searched.',span:'a week',effect:'Compresses events',compress:true},
    {id:'scene',label:'Scene',text:'“Here?” Mara lifted the rug.',span:'a moment',effect:'Unfolds the moment',compress:false}];
  const cells=[{id:'shortLow',text:'A quiet glance'},{id:'longLow',text:'A calm reunion'},
    {id:'shortHigh',text:'A sudden threat'},{id:'longHigh',text:'A slow interrogation'}];
  function draw(ctx,V,options) {
    const o=K.state(options,{labels:'boolean'}); return K.view(ctx,{view:V,alpha:o.alpha,skip:!R.build(o.p)||!o.alpha},()=>{
    if(o.mode==='tension') {
      H.title(ctx,o,'Pacing: length and tension','Possible combinations, not a scoring system');
      {
        H.text(ctx,'Short scene',330,191,390,{p:o.p,weight:600});
        H.text(ctx,'Long scene',790,191,390,{p:o.p,weight:600});
      }
      H.list(o.cells,cells,4).forEach((item,i)=>{ return R.part(ctx,String(item.id),'group',()=>{
        const x=300+(i%2)*470,y=221+Math.floor(i/2)*198,p=R.progress(K.progress(o.p,{i,n:4,spread:.48})),hot=K.hot(o.highlight,{id:item.id});
        H.group(ctx,p,x+220,y+83,()=>{
          K.box(ctx,{x,y,w:440,h:164,fill:C.navy,stroke:hot?C.coral:C.dusk,radius:22,isolate:false,part:H.boxPart});
          H.wrap(ctx,item.text,x+24,y+58,392,2,{p});
          // Length marks only distinguish the two columns, with no time unit.
          const n=i%2?12:4;
          for(let k=0;k<n;k++) K.path(ctx,{points:[[x+26+k*30,y+137],[x+42+k*30,y+137]],stroke:C.tealLt,width:5,dash:[],part:H.linePart});
          if(hot) H.energy(ctx,x+403,y+136,o.t+i,hot);
        });
      }); });
      H.nameCall(ctx,o,{x:281,y:300,lx:60,ly:274,text:'Lower',bareSub:true,sub:'tension',width:200});
      H.nameCall(ctx,o,{x:281,y:498,lx:60,ly:472,text:'Higher',bareSub:true,sub:'tension',width:200,color:C.coral});
      H.footer(ctx,o,'Scene length alone cannot determine tension.');
    } else {
      H.title(ctx,o,'Pacing: summary and scene','Choose how much space a moment receives');
      H.list(o.durations,durations,2).forEach((item,i)=>{ return R.part(ctx,String(item.id),'group',()=>{
        const x=60+i*600,p=R.progress(K.progress(o.p,{i,n:2,spread:.48})),hot=K.hot(o.highlight,{id:item.id});
        H.group(ctx,p,x+280,394,()=>{
          K.box(ctx,{x,y:170,w:560,h:450,fill:C.navy,stroke:hot?C.coral:C.dusk,radius:22,isolate:false,part:H.boxPart});
          H.icon(ctx,'document',x+44,211,o.t+i);
          H.nameCall(ctx,o,{x:x+44,y:240,lx:x+96,ly:217,text:H.str(item.label),width:420,p});
          H.wrap(ctx,item.text,x+32,293,496,2,{p,size:38});
          const topN=item.compress?7:1,botN=item.compress?1:5;
          for(let j=0;j<topN;j++) K.box(ctx,{x:x+48+j*57,y:379,w:36,h:13,fill:C.tealLt,radius:22,isolate:false,part:H.boxPart});
          const from=x+48+(topN-1)*28.5,to=x+48+(botN-1)*39;
          R.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx,[[from,404],[from,447],[to,480]],p,{color:C.amber,width:3,head:9})));
          for(let j=0;j<botN;j++) K.box(ctx,{x:x+48+j*78,y:497,w:56,h:14,fill:C.blue,radius:22,isolate:false,part:H.boxPart});
          {
            H.text(ctx,H.str(item.span),x+296,447,235,{p,color:C.textDim});
            (H.text(ctx,H.str(item.effect),x+32,577,496,{p}));
          }
          H.energy(ctx,to,487,o.t+i,0.4+hot*0.4);
        });
      }); });
      H.footer(ctx,o,'Marks are schematic: story time into space on the page.');
    }
    });
  }
  K.register('pacing',{draw,durations,cells});
})();
