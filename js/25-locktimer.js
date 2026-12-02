/* ===================== MINUTEUR DE RÉCUP SUR L'ÉCRAN VERROUILLÉ =====================
   iOS n'autorise pas les widgets d'écran verrouillé pour une web-app. On passe donc par le lecteur
   multimédia : pendant la récup, l'app « joue » une piste quasi silencieuse de la durée du repos.
   L'écran verrouillé affiche alors le titre, l'exercice et une barre de progression avec le temps
   restant, et la piste se termine par trois bips audibles même téléphone verrouillé. */
(function(){
 const MS=('mediaSession' in navigator)?navigator.mediaSession:null;
 let au=null,url=null,lastEx='',art=null;

 /* nom de l'exercice touché en dernier, pour l'afficher sur l'écran verrouillé */
 document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('.ex');if(!c)return;
  const n=c.querySelector('.ex-n');if(n)lastEx=n.textContent.trim().slice(0,60);},true);

 /* piste WAV : silence très léger (pour que iOS la considère comme jouée) + 3 bips à la fin */
 function wav(sec){const sr=8000,n=Math.max(1,Math.round(sec*sr)),b=new Uint8Array(44+n),v=new DataView(b.buffer);
  const w=(o,s)=>{for(let i=0;i<s.length;i++)b[o+i]=s.charCodeAt(i);};
  w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
  v.setUint32(24,sr,true);v.setUint32(28,sr,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);
  for(let i=0;i<n;i++)b[44+i]=128+((i>>3)&1);                       // souffle à peine perceptible
  const beep=(t0,dur,f)=>{const a=Math.floor(t0*sr),z=Math.min(n,a+Math.floor(dur*sr));
   for(let i=Math.max(0,a);i<z;i++){const t=(i-a)/sr,env=Math.min(1,t*60,(dur-t)*60);b[44+i]=128+Math.round(70*env*Math.sin(2*Math.PI*f*t));}};
  if(sec>=1.5){beep(sec-1.4,.18,880);beep(sec-.95,.18,880);beep(sec-.5,.34,1320);}
  return new Blob([b],{type:'audio/wav'});}

 function artwork(){if(art)return art;try{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,256,256);g.addColorStop(0,'#FF8A4C');g.addColorStop(1,'#FF5E2B');x.fillStyle=g;x.fillRect(0,0,256,256);
  x.strokeStyle='#190C06';x.lineWidth=18;x.lineCap='round';x.beginPath();x.arc(128,140,70,0,Math.PI*2);x.stroke();
  x.beginPath();x.moveTo(128,140);x.lineTo(128,92);x.stroke();x.beginPath();x.moveTo(104,52);x.lineTo(152,52);x.stroke();
  art=[{src:c.toDataURL('image/png'),sizes:'256x256',type:'image/png'}];}catch(e){art=[];}return art;}

 function stopAudio(){try{if(au){au.pause();au.removeAttribute('src');au.load();}}catch(e){}
  if(url){URL.revokeObjectURL(url);url=null;}
  if(MS){try{MS.metadata=null;MS.playbackState='none';}catch(e){}}}

 function startAudio(sec){if(sec<3)return;stopAudio();
  try{au=au||new Audio();au.setAttribute('playsinline','');au.preload='auto';
   url=URL.createObjectURL(wav(sec));au.src=url;au.loop=false;au.volume=1;au.onended=()=>stopAudio();
   const p=au.play();if(p&&p.catch)p.catch(()=>{});
  }catch(e){return;}
  if(!MS)return;
  try{MS.metadata=new MediaMetadata({title:'Récup — '+mmss(Math.round(sec)),artist:lastEx?('Après : '+lastEx):'Prochaine série',album:'Entraînement',artwork:artwork()});
   MS.playbackState='playing';
   try{MS.setPositionState({duration:sec,playbackRate:1,position:0});}catch(e){}
   const h=(a,f)=>{try{MS.setActionHandler(a,f);}catch(e){}};
   h('pause',()=>{A.tStop();});h('stop',()=>{A.tStop();});
   h('play',()=>{});h('seekforward',()=>{A.tAdd();});h('nexttrack',()=>{A.tAdd();});h('seekbackward',null);h('previoustrack',null);
  }catch(e){}}

 /* branchement sur le minuteur existant */
 const _start=tStart;
 tStart=function(sec){_start(sec);startAudio(sec);};
 const _add=A.tAdd,_stop=A.tStop;
 A.tAdd=function(){_add();const r=Math.max(0,(T.end-Date.now())/1000);startAudio(r);};
 A.tStop=function(){_stop();stopAudio();};
})();
