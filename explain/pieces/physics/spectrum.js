/* EXPLAIN.spectrum.draw(ctx,V,o): mode:'overview'|'visible', selected:'Radio' etc.
   library contains illustrative VACUUM wavelengths in metres; frequency=c/lambda.
   at(wavelength) returns frequency in Hz, not a band classification.
   p,t,labels,highlight (band name),alpha. Band divisions are approximate;
   microwaves are part of radio in broader definitions; X/gamma overlap by origin.
   Visible display uses kit colours symbolically, not a colour-matching function. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.physics,C=F.C;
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
  const at=wavelength=>({wavelength:H.range(wavelength,550e-9,1e-16,1e8),frequency:c/H.range(wavelength,550e-9,1e-16,1e8)});
  const sci=x=>x.toExponential(2).replace('e+',' × 10^').replace('e-',' × 10^-');
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    if(o.mode==='visible'){
      H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Visible light: a small spectral window','In vacuum: c = λf, with c = 299,792,458 m/s',o)));
      H.scope(ctx, "visible-spectrum", 'region', () => (H.part(ctx,o,0,3,640,355,()=>{
        for(let i=0;i<100;i++){ H.scope(ctx, "detail-" + i, 'region', () => {
          const col=i<50?F.mixHex(C.blue,C.teal,i/50):F.mixHex(C.teal,C.coral,(i-50)/50);
          H.leaf(ctx, "box", 'region', () => (H.box(ctx,120+i*10.4,300,11,100,col,0)));
        }); }
        [380,450,550,650,750].forEach(nm=>{ return H.scope(ctx, "wavelength-" + nm, 'region', () => {
          const x=120+(nm-380)/370*1040;H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x,410],[x,425]],C.textDim,3)));
          H.leaf(ctx, "text", 'label', () => (H.content(ctx,String(nm),x,475,o,{align:'center'})));
        }); });
      })));
      H.reference(ctx, 'wavelength (nm)', 'label', () => (H.call(ctx,o,'wavelength (nm)',650,400,750,220,{color:C.tealLt})));
      H.leaf(ctx, "≈ 789 THz", 'label', () => (H.content(ctx,'≈ 789 THz',120,550,o)));H.leaf(ctx, "≈ 400 THz", 'label', () => (H.content(ctx,'≈ 400 THz',1160,550,o,{align:'right'})));
      H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[1150,600],[130,600],C.amber,window.EXPLAIN.parts.progress(H.p(o,2,3)))));H.leaf(ctx, "frequency increases", 'label', () => (H.content(ctx,'frequency increases',640,590,o,{align:'center'})));
      H.leaf(ctx, "Approximate 380–750 nm limits • palette colours are symbolic.", 'label', () => (H.note(ctx,'Approximate 380–750 nm limits • palette colours are symbolic.',o)));return;
    }
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'The electromagnetic spectrum','Examples, long to short wavelength • f = c/λ in vacuum',o)));
    H.leaf(ctx, "Band", 'label', () => (H.content(ctx,'Band',60,175,o)));H.leaf(ctx, "Wavelength", 'label', () => (H.content(ctx,'Wavelength',335,175,o)));H.reference(ctx, "Frequency / Hz", 'label', () => (H.content(ctx,'Frequency / Hz',590,175,o)));H.leaf(ctx, "Example use", 'label', () => (H.content(ctx,'Example use',945,175,o)));
    library.forEach((a,i)=>H.scope(ctx, a.name, 'row', () => (H.part(ctx,o,i,7,640,220+i*60,()=>{
      const y=227+i*60,col=H.color(o,a.name,i===3?C.tealLt:C.blueLt);
      if(o.selected===a.name||H.hi(o,a.name))H.leaf(ctx, "box", 'region', () => (H.box(ctx,45,y-40,1180,53,C.tealDk,14)));
      H.leaf(ctx, "text", 'label', () => (H.content(ctx,a.name,60,y,o,{color:col})));H.leaf(ctx, "text", 'label', () => (H.content(ctx,a.label,335,y,o)));
      H.leaf(ctx, "text", 'label', () => (H.content(ctx,sci(at(a.wavelength).frequency),590,y,o)));H.leaf(ctx, "text", 'label', () => (H.content(ctx,a.use,945,y,o)));
    }))));
    H.leaf(ctx, "Examples, not boundaries • microwave is a radio sub-band.", 'label', () => (H.note(ctx,'Examples, not boundaries • microwave is a radio sub-band.',o)));
  });}
  H.register('spectrum',{draw,at,library,c});
})();
