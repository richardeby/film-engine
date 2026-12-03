/* EXPLAIN.worldsLanguages.draw(ctx,V,{mode='sound'|'meaning',p,t,alpha,
   labels,highlight,parts,only,except}). Concept ONLY. Original geometric toy
   marks illustrate a mark mapped to a sound or a meaning. English glosses
   are explanatory labels. No alphabet, grammar, parser or data I/O;
   no external language files are read. Parts: concept, mapping,
   script/{glyph-1,caption}, caution, title,note.
   t moves a reading cue; the arrow is a mapping, not a language-origin story. */
(function(){'use strict';const E=window.EXPLAIN,H=E.worldsKit,C=window.FLAT.C;
  function draw(ctx,V,o){H.run(ctx,V,o,s=>{const sound=s.mode!=='meaning';
    H.heading(ctx,s,'Language and script: a concept sketch','Toy mappings only · invented marks, not a real script');
    H.card(ctx,s,'concept',70,230,380,230,sound?'Sound unit':'Meaning',sound?'Example: /m/':'Gloss: water',C.teal,0,1,true);
    H.edge(ctx,s,'mapping',[[470,350],[755,350]],{label:'maps to',x:615,y:298,width:250});
    H.scope(ctx,s,'script','card',(q,h)=>{
      H.paint(ctx,q,()=>H.box(ctx,785,230,425,230,C.blue,h));
      H.text(ctx,s,'caption','Invented mark',810,282,{width:375,weight:600,color:C.blueLt});
      H.scope(ctx,s,'glyph-1','mark',(a,b)=>H.paint(ctx,a,()=>{H.line(ctx,sound?[[942,410],[942,326],[996,368],[1050,326],[1050,410]]:[[940,365],[996,326],[1052,365],[996,410],[940,365]],H.color(C.tealLt,b),7);}));
    });
    (s.labels !== false && H.scope(ctx,s,'caution','legend',()=>{
      H.text(ctx,s,'distinction','A script represents aspects of language.',80,548,{width:1120});
      H.text(ctx,s,'scope','Toy mappings; not a complete writing system.',80,604,{width:1120,color:C.textDim});
    }));
  });}
  H.register('worldsLanguages',{draw});
})();
