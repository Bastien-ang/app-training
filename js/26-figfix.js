/* ===================== SCHÉMAS : cohérence variante ↔ mouvement ↔ machine ===================== */
(function(){
 /* deux mouvements qui manquaient */
 Object.assign(PATS,{
  /* développé incliné à la machine : assis, dossier incliné, poussée vers le haut et l'avant */
  inclmach:{dur:2.8,root:{k:'P',x:40,y:70},eq:'handle',at:'W',poses:[{to:332,th:92,sh:175,ua:222,fa:88},{to:332,th:92,sh:175,ua:62,fa:58}],
   deco:'<path class="dc" d="M33 72L22 38M30 72H54M42 72V88M36 88H50"/>'},
  /* pull-over à la poulie, bras tendus : debout, la barre descend de la hauteur du front aux cuisses */
  /* extension triceps à la machine : assis, bras posés sur le pupitre, on tend les avant-bras vers le bas */
  armext:{dur:2.6,root:{k:'P',x:36,y:70},eq:'handle',at:'W',poses:[{to:352,th:90,sh:175,ua:100,fa:-20},{to:352,th:90,sh:175,ua:100,fa:150}],
   deco:'<path class="dc" d="M40 50L60 72M28 72H48M36 72V88"/>'},
  straightpd:{dur:2.8,root:{k:'F',x:46},eq:'cable',at:'W',anchor:[66,4],ph:'hi',phl:'Poulie haute',poses:[{to:22,ua:48,fa:46},{to:22,ua:170,fa:170}]}
 });
 Object.assign(MU,{inclmach:'chest',straightpd:'lat',armext:'tri'});
 Object.assign(PHC,{armext:['Bras sur le pupitre, coudes fléchis','Tends les avant-bras, coudes fixes'],inclmach:['Poignées à hauteur de poitrine','Pousse vers le haut et l\'avant'],straightpd:['Bras tendus, barre au niveau du front','Ramène la barre aux cuisses, bras tendus']});

 /* mouvement par défaut des exercices dont le nom ne disait rien */
 Object.assign(PAT_DEFAULT,{
  'jeu-side':'plank','ven-lunges':'lunge','th-calfseat':'calfseat',
  'sh-latcable':'latmach',          /* son nom est « Élévations latérales machine » : on dessine la machine, pas les poulies */
  'back-tbar':'inclrow','back-pullover':'straightpd'});

 /* variantes : du plus précis au plus général */
 PAT_RULES.unshift(
  [/arm extension|triceps extension —|iso-lateral triceps extension/i,'armext'],
  [/gainage latéral/i,'plank'],
  [/pompes/i,'plank'],
  [/rowing câble|câble prise neutre|rowing unilatéral poulie/i,'rowseated'],
  [/curl marteau à la corde|curl .*poulie|curl .*corde/i,'curlcab'],
  [/extension triceps poulie basse/i,'overhead'],
  [/t-bar/i,'inclrow'],
  [/chest crossover/i,'pecdeck'],
  [/incline (chest )?press|développé incliné machine|super incline/i,'inclmach'],
  [/pull-over poulie|bras tendus/i,'straightpd'],
  [/sissy/i,'squat'],
  [/kroc/i,'rowbent']);

 /* équipement tenu en main, d'après le nom */
 const _eq=eqFor;
 eqFor=function(pat,name){const n=name||'';
  if(/arnold|kroc|haltère/i.test(n)&&PATS[pat]&&PATS[pat].eq!=='cable'&&!/machine/i.test(n))return(PATS[pat].eq==='db2'?'db2':'db');
  if(/smith/i.test(n))return'bar';
  if(/sissy|pompes|gainage/i.test(n))return'none';
  if(/belt squat/i.test(n))return'handle';
  if(pat==='straightpd')return'cable';
  if(pat==='inclmach'||pat==='armext')return'handle';
  return _eq(pat,n);};

 /* prise par défaut des nouveaux mouvements, et « prise neutre » = barre V */
 const _gid=window.hxGripId;
 if(_gid)window.hxGripId=function(pat,name){const n=name||'';
  if(/prise neutre/i.test(n)&&/tirage|pulldown|row/i.test(n))return'vb';
  if(pat==='straightpd')return /corde/i.test(n)?'rope':'str';
  return _gid(pat,n);};
})();
