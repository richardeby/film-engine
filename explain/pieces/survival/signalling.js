/* EXPLAIN.survivalSignalling.draw(ctx,V,o={p,t,alpha,labels,highlight,
   mode:'signals'|'ground',parts,only,except}). Three repeated signals are a
   common distress convention, not universal. Ground V=assistance, X=medical.
   Mirror ray geometry is schematic; t pulses icons, never a fixed protocol. */
(function(){'use strict';const E=window.EXPLAIN,F=window.FLAT,H=E.survivalKit,C=F.C;
  function draw(ctx,V,o={}){return H.draw(ctx,V,o,q=>{
    const ground=o.mode==='ground';
    H.header(ctx,q,'Signal for rescue • make yourself noticeable',ground?
      'Ground-to-air symbols • international SAR convention':
      'Use a phone, radio or distress beacon if available');
    if(ground){
      H.group(ctx,'assistance',()=>{
        H.paint(ctx,q,'symbol',()=>H.line(ctx,[[170,222],[331,489],[493,222]],H.color(q,'assistance',C.tealLt),25),'mark');
        H.text(ctx,q,'meaning','V = require assistance',82,567);
      });
      H.group(ctx,'medical',()=>{
        H.paint(ctx,q,'symbol',()=>{H.line(ctx,[[799,222],[1088,489]],H.color(q,'medical',C.coral),25);H.line(ctx,[[1088,222],[799,489]],H.color(q,'medical',C.coral),25);},'mark');
        H.text(ctx,q,'meaning','X = require medical aid',689,567);
      });
      H.footer(ctx,q,['Make symbols large, contrasting and visible from air.',
        'Awareness only • recognition and rescue are not assured.']);
    }else{
      H.group(ctx,'three-signals',()=>{
        H.text(ctx,q,'label','Three • pause • repeat',71,193);
        for(let i=0;i<3;i++)H.paint(ctx,q,'signal-'+(i+1),()=>{
          const x=159+i*156,u=F.mod(q.t,4),lit=u>=i*.5&&u<i*.5+.3;
          H.dot(ctx,x,320,43,H.color(q,'three-signals',lit?C.amber:C.tealDk));
          if(lit)F.ring(ctx,x,320,48,70,.5,C.amber,3,.8);
        },'mark');
        H.text(ctx,q,'examples','Whistle blasts or light flashes',64,445);
        H.text(ctx,q,'scope','Common distress convention;',64,507);
        H.text(ctx,q,'limit','not universal or guaranteed.',64,551);
      });
      H.group(ctx,'mirror',()=>{
        H.text(ctx,q,'label','Sunlight + signal mirror',708,193);
        H.paint(ctx,q,'reflector',()=>H.box(ctx,865,420,140,17,H.color(q,'mirror',C.blueLt),5));
        H.paint(ctx,q,'sunlight',()=>{H.dot(ctx,785,252,26,C.amber);H.arrow(ctx,[[785,252],[935,420]],1,C.amber);H.arrow(ctx,[[935,420],[1085,252]],1,C.amber);},'edge');
        H.paint(ctx,q,'target',()=>{H.line(ctx,[[1060,236],[1110,236]],C.tealLt,8);H.line(ctx,[[1085,210],[1085,251]],C.tealLt,7);},'mark');
        H.text(ctx,q,'aim','Use the sighting aid to aim',698,507);
        H.text(ctx,q,'practice','at rescuers; practise first.',698,551);
      });
      H.footer(ctx,q,['Illustrative flashes and rays • not a timing protocol.',
        'Never start a wildfire as a signal.']);
    }
  });} H.register('survivalSignalling',{draw});})();
