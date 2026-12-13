/* EXPLAIN.spectrum.draw(ctx,V,o): mode:'overview'|'visible', selected:'Radio' etc.
   library contains illustrative VACUUM wavelengths in metres; frequency=c/lambda.
   at(wavelength) returns frequency in Hz, not a band classification.
   p,t,labels,highlight (band name),alpha. Band divisions are approximate;
   microwaves are part of radio in broader definitions; X/gamma overlap by origin.
   Visible display uses kit colours symbolically, not a colour-matching function. */
(function(){
  'use strict';
  
  const F=window.FLAT,EX=window.EXPLAIN,K=EX.kit,Q=EX.parts,H=EX.physics,C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  const c=299792458;
  const library=[
    {name:'Radio',wavelength:1,label:'1 m',use:'broadcasts'},
    {name:'Microwave',wavelength:0.01,label:'1 cm',use:'radar'},
    {name:'Infrared',wavelength:1e-5,label:'10 μm',use:'thermal cameras'},
    {name:'Visible',wavelength:550e-9,label:'550 nm',use:'vision'},
    {name:'Ultraviolet',wavelength:100e-9,label:'100 nm',use:'UV spectroscopy'},
    {name:'X-ray',wavelength:1e-10,label:'0.1 nm',use:'medical imaging'},
    {name:'Gamma',wavelength:1e-12,label:'1 pm',use:'radiotherapy'}
  ];
  const at=wavelength=>({wavelength:K.number(wavelength,O.n37),frequency:c/K.number(wavelength,O.n37)});
  const sci=x=>x.toExponential(2).replace('e+',' × 10^').replace('e-',' × 10^-');
  function draw(ctx,V,o={}){o=K.state(o);K.view(ctx,{view:V,scaleMax:100,alpha:o.alpha,
      skip:bd(pr(o.p))<=0||o.alpha<=0},()=>{
    if(o.mode==='visible'){
      K.scope(ctx,O.heading,() => (H.title(ctx,'Visible light: a small spectral window','In vacuum: c = λf, with c = 299,792,458 m/s',o)));
      K.scope(ctx,{...O.region,id:"visible-spectrum"},() => (H.part(ctx,o,0,3,640,355,()=>{
        for(let i=0;i<100;i++){ K.scope(ctx,{...O.region,id:"detail-" + i},() => {
          const col=i<50?F.mixHex(C.blue,C.teal,i/50):F.mixHex(C.teal,C.coral,(i-50)/50);
          H.box(ctx,120+i*10.4,300,11,100,col,0);
        }); }
        [380,450,550,650,750].forEach(nm=>{ return K.scope(ctx,{...O.region,id:"wavelength-" + nm},() => {
          const x=120+(nm-380)/370*1040;H.line(ctx,[[x,410],[x,425]],C.textDim,3);
          K.scope(ctx,O.text,() => (H.content(ctx,String(nm),x,475,o,{align:'center'})));
        }); });
      })));
      K.scope(ctx,{...O.ref,id:'wavelength (nm)'},() => (H.call(ctx,o,'wavelength (nm)',650,400,750,220,{color:C.tealLt})));
      K.scope(ctx,{...O.label,id:"≈ 789 THz"},() => (H.content(ctx,'≈ 789 THz',120,550,o)));K.scope(ctx,{...O.label,id:"≈ 400 THz"},() => (H.content(ctx,'≈ 400 THz',1160,550,o,{align:'right'})));
      K.scope(ctx,O.arrow,() => (H.arrow(ctx,[1150,600],[130,600],C.amber,K.progress(pr(o.p || bd(o.p)),{i:2,n:3,spread:.45}))));K.scope(ctx,{...O.label,id:"frequency increases"},() => (H.content(ctx,'frequency increases',640,590,o,{align:'center'})));
      K.scope(ctx,{...O.label,id:"Approximate 380–750 nm limits • palette colours are symbolic."},() => (H.note(ctx,'Approximate 380–750 nm limits • palette colours are symbolic.',o)));return;
    }
    K.scope(ctx,O.heading,() => (H.title(ctx,'The electromagnetic spectrum','Examples, long to short wavelength • f = c/λ in vacuum',o)));
    K.scope(ctx,{...O.label,id:"Band"},() => (H.content(ctx,'Band',60,175,o)));K.scope(ctx,{...O.label,id:"Wavelength"},() => (H.content(ctx,'Wavelength',335,175,o)));K.scope(ctx,{...O.ref,id:"Frequency / Hz"},() => (H.content(ctx,'Frequency / Hz',590,175,o)));K.scope(ctx,{...O.label,id:"Example use"},() => (H.content(ctx,'Example use',945,175,o)));
    library.forEach((a,i)=>K.scope(ctx,{id:a.name,kind:'row',naming:'legacy'},() => (H.part(ctx,o,i,7,640,220+i*60,()=>{
      const y=227+i*60,col=H.color(o,a.name,i===3?C.tealLt:C.blueLt);
      if(o.selected===a.name||K.hot(o.highlight,{id:a.name}))H.box(ctx,45,y-40,1180,53,C.tealDk,14);
      K.scope(ctx,O.text,() => (H.content(ctx,a.name,60,y,o,{color:col})));K.scope(ctx,O.text,() => (H.content(ctx,a.label,335,y,o)));
      K.scope(ctx,O.text,() => (H.content(ctx,sci(at(a.wavelength).frequency),590,y,o)));K.scope(ctx,O.text,() => (H.content(ctx,a.use,945,y,o)));
    }))));
    K.scope(ctx,{...O.label,id:"Examples, not boundaries • microwave is a radio sub-band."},() => (H.note(ctx,'Examples, not boundaries • microwave is a radio sub-band.',o)));
  });}
  K.register('spectrum',{draw,at,library,c});
})();
