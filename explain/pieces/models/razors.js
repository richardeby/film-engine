/* EXPLAIN.modelsRazors.draw(ctx,V,{p,t,labels,alpha,highlight,
   evidence:false,parts,only,except}). evidence boolean toggles counterexamples.
   Parts: occam/{panel,heading,rule,case,decision}, hanlon/{panel,heading,rule,
   case,decision}. Paired heuristics, no assertion of anyone's actual intent.
   t moves reading cues from rule to case; simplicity cannot overrule evidence. */
(function(){
  'use strict';const H=EXPLAIN.modelsKit,C=FLAT.C;
  H.register('modelsRazors',(ctx,s)=>{
    if(s.evidence!==undefined&&typeof s.evidence!=='boolean')return H.error(ctx,s,'evidence must be true or false');
    const evidence=s.evidence===true;
    H.heading(ctx,s,"Occam's and Hanlon's razors",'Starting points for enquiry, not verdicts.');
    H.group(ctx,'occam','group',()=>{
      H.paint(ctx,s,'panel','region',(q,hi)=>{if(q)H.box(ctx,55,145,560,455,C.indigo,hi?C.coral:undefined);});
      H.text(ctx,s,'heading','Occam: fewer assumptions',335,192,{align:'center'});
      H.text(ctx,s,'rule','If explanations fit equally,\nprefer fewer assumptions.',335,258,{align:'center'});
      H.arrow(ctx,s,'edge',[[335,325],[335,362]]);
      H.text(ctx,s,'case',evidence?'More complex explanation\nfits new evidence better.':'Two explanations\nfit the same evidence.',335,404,{align:'center'});
      H.text(ctx,s,'decision',evidence?'Follow the evidence.':'Simplicity breaks the tie.',335,548,{align:'center',color:C.amberCore});
    });
    H.group(ctx,'hanlon','group',()=>{
      H.paint(ctx,s,'panel','region',(q,hi)=>{if(q)H.box(ctx,665,145,560,455,C.tealDk,hi?C.coral:undefined);});
      H.text(ctx,s,'heading','Hanlon: consider error',945,192,{align:'center'});
      H.text(ctx,s,'rule','Before assuming malice,\ncheck error or oversight.',945,258,{align:'center'});
      H.arrow(ctx,s,'edge',[[945,325],[945,362]]);
      H.text(ctx,s,'case',evidence?'Evidence of deliberate harm?\nDo not dismiss it.':'A missed email may reflect\nan ordinary oversight.',945,404,{align:'center'});
      H.text(ctx,s,'decision',evidence?'Investigate and respond.':'Check before judging.',945,548,{align:'center',color:C.amberCore});
    });
    H.note(ctx,s,'Heuristics, not laws: simple can be wrong; harm can be real.\nNeither shortcut replaces evidence or careful investigation.');
    return {evidence};
  });
})();
