/* ===================== VARIANTES : liste courte, toutes sur le même rôle dans la séance =====================
   Pour chaque exercice du programme : l'exercice prévu + 3 variantes au plus, qui travaillent le même muscle
   de la même façon (même geste de base, même place dans la séance). Les anciennes variantes restent connues
   de l'app (ALT n'est pas vidé) : l'historique et les charges déjà enregistrées ne bougent pas. */
(function(){
 /* variantes qui n'existaient pas encore : [nom, départ conseillé, unité] */
 const ADD={
  'pec-dbpress':[['Développé couché barre',60,'kg']],
  'pec-incbar':[['Développé incliné haltères',22,'kg/haltère']],
  'sh-dbpress':[['Développé militaire barre',40,'kg']],
  'back-tbar':[['Rowing barre',50,'kg']],
  'back-pullover':[['Pull-over poulie à la corde',22,'kg'],['Pull-over poulie unilatéral',10,'kg']],
  'pull-curlinc':[['Curl poulie basse dos à la poulie (bayesian)',12,'kg']],
  'th-hanging':[['Relevé de genoux suspendu',0,'kg lesté']]
 };
 /* rôle de chaque exercice dans la séance -> variantes proposées, dans l'ordre */
 const KEEP={
  /* --- push --- */
  'push-bench':['Développé couché haltères','Développé couché smith machine','Chest press — Technogym Selection 900'],
  'pec-dbpress':['Développé couché barre','Développé couché smith machine','Chest press — Hammer Select'],
  'push-incline':['Développé incliné barre','Développé incliné smith machine','Iso-Lateral Incline Press — Hammer (disques)'],
  'pec-incbar':['Développé incliné haltères','Développé incliné smith machine','Développé incliné machine convergente'],
  'push-dips':['Dips assistés (machine)','Seated Dip — Hammer (disques)'],
  'push-ohp':['Développé militaire haltères','Shoulder Press — Technogym Selection 900','Iso-Lateral Shoulder Press — Hammer (disques)'],
  'sh-dbpress':['Développé militaire barre','Shoulder Press — Technogym Selection 900','Iso-Lateral Shoulder Press — Hammer (disques)'],
  'sh-arnold':['Développé militaire haltères','Press machine épaules','Shoulder Press — Hammer Select'],
  'push-lateral':['Élévations latérales haltères','Élévations latérales poulie','Delts Machine — Technogym Selection 900'],
  'sh-latcable':['Élévations latérales haltères','Élévations latérales poulie','Delts Machine — Technogym Selection 900'],
  'pec-deck':['Pectoral — Technogym Selection 900','Écarté poulie vis-à-vis — poulies milieu (horizontal)','Écarté haltères banc plat'],
  'push-fly':['Écarté poulie vis-à-vis — poulies milieu (horizontal)','Écarté poulie vis-à-vis — poulies basses (vers le haut)','Pec deck / butterfly (machine)'],
  'pec-skull':['Extension triceps haltère nuque','Extension triceps poulie basse','Arm Extension — Technogym Selection 900'],
  'pec-rope':['Extension triceps poulie haute','Extension triceps katana (poulie, au-dessus de la tête)','Arm Extension — Technogym Selection 900'],
  'push-tri':['Extension triceps à la corde','Extension triceps poulie unilatérale','Triceps Extension — Hammer Select'],
  /* --- pull --- */
  'pull-pullup':['Tractions assistées (machine)','Tirage poulie haute prise large','Lat Pulldown — Hammer Select'],
  'pull-rowbar':['Rowing Pendlay','Seal row — banc de rowing à plat (barre)','T-Bar Row — Hammer (disques)'],
  'back-tbar':['Rowing barre','Seal row — banc de rowing à plat (barre)','Iso-Lateral Low Row — Hammer (disques)'],
  'pull-pulldown':['Tirage vertical prise large','Tirage vertical unilatéral','Lat Machine — Technogym Selection 900'],
  'back-pulldown':['Tirage vertical prise neutre','Tractions assistées (machine)','Iso-Lateral Front Pulldown — Hammer MTS'],
  'pull-rowcable':['Rowing câble prise neutre','Low Row — Technogym Selection 900','Seated Row — Hammer Select'],
  'back-dbrow':['Rowing unilatéral poulie basse','Iso-Lateral Row — Hammer MTS','Rowing sur banc incliné'],
  'back-pullover':['Pull-over poulie à la corde','Pull-over poulie unilatéral'],
  'sh-birds':['Reverse Fly — Technogym Selection 900','Pectoral Fly / Rear Deltoid — Hammer Select','Face pull (poulie)'],
  'pull-face':['Oiseau machine (pec deck inversé)','Reverse Fly — Technogym Selection 900'],
  'pull-curlbar':['Curl EZ bar','Curl pupitre (Larry Scott)','Arm Curl — Technogym Selection 900'],
  'pull-curlinc':['Curl poulie basse dos à la poulie (bayesian)','Curl pupitre','Biceps Curl — Hammer Select'],
  'back-curlham':['Curl marteau à la corde (poulie)','Curl Zottman'],
  'back-curlcable':['Curl EZ','Curl pupitre','Arm Curl — Technogym Selection 900'],
  /* --- jambes --- */
  'leg-squat':['Hack squat (machine)','Squat Smith machine','V-Squat — Hammer (disques)'],
  'leg-press':['Presse à cuisses horizontale','Hack squat (machine)','Leg Press — Technogym Selection 900'],
  'leg-ext':['Leg extension unilatérale','Leg Extension — Technogym Selection 900'],
  'leg-curl':['Leg curl allongé (machine)','Seated Leg Curl — Hammer Select','Leg curl debout unilatéral'],
  'leg-rdl':['SDT roumain haltères','SDT jambes tendues','Back extension 45° lestée'],
  'ven-lunges':['Fentes bulgares','Step-ups lestés (banc)'],
  'leg-calf':['Standing Calf — Hammer Select','Mollets unilatéral haltère'],
  'th-calfseat':['Seated Calf — Hammer (disques)','Seated Calf Raise — gym80 4026'],
  /* --- abdos --- */
  'th-hanging':['Relevé de genoux suspendu','Crunch à la poulie'],
  'pull-plank':['Hollow hold','Roue abdominale']
 };
 Object.keys(ADD).forEach(id=>{if(!ALT[id])return;const have=new Set(ALT[id].map(a=>a[0]));
  ALT[id]=ALT[id].concat(ADD[id].filter(a=>!have.has(a[0])));});   // nouveau tableau : ne touche pas aux listes partagées
 const tuple=(id,n)=>(ALT[id]||[]).find(a=>a[0]===n);
 Object.keys(KEEP).forEach(id=>{KEEP[id]=KEEP[id].filter(n=>n!==(EX[id]&&EX[id].name)&&tuple(id,n));});
 window.hxVarKeep=KEEP;
 /* mollets debout à la machine : on dessine la machine, pas un haltère */
 const _eqv=eqFor;
 eqFor=function(pat,name){if(pat==='calf'&&/machine|hammer|gym80|technogym/i.test(name||''))return'handle';return _eqv(pat,name);};

 /* variantes utilisées ces 3 dernières semaines : on les garde visibles (sinon la saisie du jour s'afficherait mal) */
 function recent(id){const out=[];const lim=new Date(Date.now()-21*864e5).toISOString().slice(0,10);
  try{Object.keys(S.logs||{}).forEach(d=>{if(d<lim)return;const e=S.logs[d]&&S.logs[d].ex&&S.logs[d].ex[id];
   if(e&&e.k){const n=e.k.split('::')[1];if(n&&out.indexOf(n)<0)out.push(n);}});}catch(e){}return out;}

 const _an=altNames;
 altNames=function(id){if(!KEEP[id])return _an(id);const def=EX[id].name,list=[def];
  const add=n=>{if(n&&list.indexOf(n)<0&&(n===def||tuple(id,n)))list.push(n);};
  KEEP[id].forEach(add);add(S.subs&&S.subs[id]);recent(id).forEach(add);
  return list;};

 /* la fiche « Variantes » lit ALT[id][i-1] : on lui présente la liste courte dans le même ordre */
 const _om=openModal;
 openModal=function(id,d){if(!KEEP[id])return _om(id,d);const full=ALT[id];
  ALT[id]=altNames(id).slice(1).map(n=>tuple(id,n)||[n,0,'kg']);
  try{_om(id,d);}finally{ALT[id]=full;}};
})();
