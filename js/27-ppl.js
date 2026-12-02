/* ===================== SEMAINE PUSH / PULL / JAMBES / PUSH / PULL + 2 courses ===================== */
(function(){
 const S5=(title,short,min,A,B,note)=>({title:title,short:short,dur:Math.floor(min/60)+'h'+String(min%60).padStart(2,'0'),min:min,A:A,B:B,note:note});
 const B=(n,ex)=>({n:n,ex:ex});
 /* on garde le libellé et le numéro du jour, on remplace le reste (les ids d'exercices ne changent pas : l'historique reste rattaché) */
 const day=(k,o)=>{const L=PROG2[k];PROG2[k]=Object.assign({label:L.label,bib:L.bib},o);};

 /* lundi — push lourd */
 day('lun',{short:'Push lourd',diff:'noire',soir:S5('Push lourd — pecs / épaules / triceps','Push lourd',72,
  [B('Pecs · 26 min',['push-bench','push-incline']),B('Dips lestés · 12 min',['push-dips']),B('Épaules · 22 min',['push-ohp','push-lateral']),B('Triceps · 10 min',['pec-skull'])],
  [B('Pecs · 26 min',['pec-incbar','pec-dbpress']),B('Dips lestés · 12 min',['push-dips']),B('Épaules · 22 min',['sh-dbpress','sh-latcable']),B('Triceps · 10 min',['pec-skull'])],
  'Séance de force de la semaine : première série de chaque exo à 1 rep de l\'échec, repos 2–3 min sur les développés. Descente contrôlée en 2–3 s avec étirement complet. Dips après les presses, buste penché pour les pecs ; +2,5 kg à la ceinture dès 12 reps propres. Jeudi tu repasses sur les mêmes muscles en plus léger.')});

 /* mardi — pull lourd */
 day('mar',{short:'Pull lourd',diff:'noire',soir:S5('Pull lourd — dos / biceps / arrière d\'épaule','Pull lourd',70,
  [B('Tractions lestées · 15 min',['pull-pullup']),B('Dos · 24 min',['pull-rowbar','pull-pulldown']),B('Arrière d\'épaule · 8 min',['sh-birds']),B('Biceps · 18 min',['pull-curlbar','back-curlham'])],
  [B('Tractions lestées · 15 min',['pull-pullup']),B('Dos · 24 min',['back-tbar','back-pulldown']),B('Arrière d\'épaule · 8 min',['pull-face']),B('Biceps · 18 min',['pull-curlbar','pull-curlinc'])],
  'Tractions en premier, quand tu es le plus frais : 0 kg = poids de corps, puis 2,5 et 5 kg dès que tu tiens 10 reps. Rowing lourd ensuite, dos plat, tire avec les coudes. Biceps en fin de séance, sans élan, descente en 3 s.')});

 /* mercredi — jambes */
 day('mer',{short:'Jambes',diff:'noire',soir:S5('Jambes','Jambes',72,
  [B('Jambes · 58 min',['leg-squat','leg-press','leg-ext','leg-curl','leg-calf']),B('Abdos · 10 min',['th-hanging','jeu-side'])],
  [B('Jambes · 58 min',['leg-press','ven-lunges','leg-rdl','leg-ext','th-calfseat']),B('Abdos · 10 min',['pull-plank','jeu-side'])],
  'Seule séance de jambes de la semaine, donc on ne la saute pas et on la fait à fond : squat en premier, profondeur complète, 2 séries de montée en charge avant la première série lourde, repos 3 min. La course de demain midi se fait en allure facile.')});

 /* jeudi — push volume, course le midi */
 day('jeu',{short:'Push volume',diff:'bleue',run:'jeu',soir:S5('Push volume — pecs / épaules / triceps','Push volume',62,
  [B('Pecs · 20 min',['pec-dbpress','pec-deck']),B('Épaules · 20 min',['sh-arnold','sh-latcable']),B('Triceps · 16 min (biset conseillé)',['pec-rope','push-tri']),B('Abdos · 6 min',['th-hanging'])],
  [B('Pecs · 20 min',['push-incline','push-fly']),B('Épaules · 20 min',['sh-arnold','push-lateral']),B('Triceps · 16 min (biset conseillé)',['push-tri','pec-rope']),B('Abdos · 6 min',['pull-plank'])],
  'Deuxième passage de la semaine sur les pecs, les épaules et les triceps : charges plus légères que lundi, 1–2 reps en réserve, repos 90 s, et on cherche la contraction. Tu as couru le midi, donc pas d\'échec sur les développés.')});

 /* vendredi — pull volume */
 day('ven',{short:'Pull volume',diff:'bleue',soir:S5('Pull volume — dos / biceps / arrière d\'épaule','Pull volume',64,
  [B('Dos · 30 min',['back-tbar','back-dbrow','back-pullover']),B('Arrière d\'épaule · 8 min',['pull-face']),B('Biceps · 18 min (biset conseillé)',['pull-curlinc','back-curlcable']),B('Abdos · 6 min',['th-hanging'])],
  [B('Dos · 30 min',['pull-rowcable','back-dbrow','back-pullover']),B('Arrière d\'épaule · 8 min',['sh-birds']),B('Biceps · 18 min (biset conseillé)',['back-curlham','back-curlcable']),B('Abdos · 6 min',['jeu-side'])],
  'Deuxième passage sur le dos et les biceps : séries de 10–15, 1–2 reps en réserve, repos 90 s. Étirement complet en bas de chaque tirage, omoplates serrées en haut. Pull-over bras tendus pour finir les dorsaux.')});

 /* samedi — une sortie (moto, ski) ou repos */
 day('sam',{short:'Sortie / repos',diff:'moto',suggest:'moto',title:'Sortie ou repos',
  note:'Pas de salle : une sortie moto ou ski si tu en as envie (logue-la ci-dessous), sinon repos complet. Les 5 séances de la semaine passent avant.'});
 /* dimanche — course facile (déjà définie), note mise à jour */
 if(PROG2.dim.soir)PROG2.dim.soir.note='Deuxième course de la semaine, allure facile : tu dois pouvoir parler. Optionnelle si tu as roulé ou skié toute la journée de samedi.';

 /* ---------- semaine chargée : version de repli à 4 séances ---------- */
 window.hxTplExt=window.hxTplExt||{};window.hxSwExt=window.hxSwExt||[];
 const mk=(t,s,min,diff,note,b)=>({soir:{title:t,short:s,dur:Math.floor(min/60)+'h'+String(min%60).padStart(2,'0'),min:min,A:b.map(x=>B(x[0],x[1])),note:note},short:s,diff:diff,title:undefined,note:undefined,rest:undefined,suggest:undefined,optional:undefined,run:undefined,load:undefined});
 const T={
  'ppl-upper':mk('Haut du corps complet','Haut du corps',70,'bleue','Semaine chargée : cette séance remplace le push et le pull du jeudi et du vendredi. Un exercice par muscle, 1–2 reps en réserve, repos 90 s à 2 min. Tu gardes ainsi deux passages par semaine sur tout le haut du corps.',
   [['Pecs · 14 min',['push-incline']],['Dos · 22 min',['back-tbar','pull-pulldown']],['Épaules · 12 min',['sh-latcable']],['Bras · 18 min (biset)',['pull-curlbar','push-tri']]]),
  'ppl-rest':{soir:undefined,short:'Repos',diff:'fermee',title:'Repos',note:'Semaine chargée : la séance d\'hier (haut du corps complet) a couvert ce jour. Récupération, sommeil, et mange comme un jour d\'entraînement.',rest:true,suggest:undefined,optional:undefined,run:undefined,load:undefined}
 };
 Object.keys(T).forEach(k=>{window.hxTplExt[k]=()=>T[k];});
 window.hxSwExt.unshift({sec:'Semaine chargée — 4 séances au lieu de 5',items:[
  {k:'ppl-upper',t:'Haut du corps complet',sub:'70 min · à mettre le jeudi'},
  {k:'ppl-rest',t:'Repos',sub:'à mettre le vendredi'}]});
})();
