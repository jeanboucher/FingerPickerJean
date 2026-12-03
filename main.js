const stage=document.querySelector('#stage');
const fingerLayer=document.querySelector('#fingers');
const prompt=document.querySelector('#prompt');
const countdownEl=document.querySelector('#countdown');
const winnerEl=document.querySelector('#winner');
const statusEl=document.querySelector('#status');
const soundToggle=document.querySelector('#soundToggle');
const palette=['#ff5b65','#42c8ff','#ffc247','#9c7bff','#5de0a0','#ff8bd1','#ff914d','#c7e85a'];
const active=new Map();
let phase='waiting', timer=null, countdown=3, winnerId=null, soundOn=true, audio=null, nextColor=0;
const setStatus=t=>statusEl.textContent=t;
function beep(freq=660,duration=.12){if(!soundOn)return;try{audio??=new (window.AudioContext||window.webkitAudioContext)();const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=freq;o.type='sine';g.gain.setValueAtTime(.0001,audio.currentTime);g.gain.exponentialRampToValueAtTime(.12,audio.currentTime+.015);g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+duration);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+duration)}catch{}}
function tada(){if(!soundOn)return;try{audio??=new (window.AudioContext||window.webkitAudioContext)();const now=audio.currentTime;const play=(freq,delay,duration,volume=.08)=>{const o=audio.createOscillator(),g=audio.createGain(),start=now+delay;o.type='triangle';o.frequency.setValueAtTime(freq,start);g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(volume,start+.025);g.gain.exponentialRampToValueAtTime(.0001,start+duration);o.connect(g);g.connect(audio.destination);o.start(start);o.stop(start+duration)};play(523,0,.16);play(659,.16,.18);play(784,.36,.62);play(988,.36,.62);play(1175,.36,.62)}catch{}}
function position(e){const r=stage.getBoundingClientRect();return{x:Math.max(6,Math.min(94,(e.clientX-r.left)/r.width*100)),y:Math.max(6,Math.min(94,(e.clientY-r.top)/r.height*100))}}
function renderFinger(id,p){let el=document.getElementById('finger-'+id);if(!el){el=document.createElement('div');el.id='finger-'+id;el.className='finger';el.style.background=palette[(active.get(id)?.index??0)%palette.length];fingerLayer.append(el)}el.style.left=p.x+'%';el.style.top=p.y+'%';if(phase==='chosen'){el.classList.remove('flashing');el.style.removeProperty('--flash-duration');el.style.animationDelay='';el.classList.toggle('winner',id===winnerId);el.classList.toggle('loser',id!==winnerId)}}
function cancelCountdown(){if(timer){clearTimeout(timer);timer=null}countdownEl.textContent='';}
function startCountdown(){cancelCountdown();if(active.size<2){phase='waiting';setStatus(active.size?'Encore un joueur…':'En attente des joueurs');return}phase='countdown';countdown=3;countdownEl.textContent=countdown;setStatus(`${active.size} joueurs détectés — sélection imminente`);timer=setInterval(()=>{countdown--;if(countdown>0){countdownEl.textContent=countdown;beep(500+countdown*80,.08)}else{clearInterval(timer);timer=null;countdownEl.textContent='';startSelectionAnimation()}},1000)}
function startSelectionAnimation(){phase='suspense';setStatus('Le tirage est en cours…');fingerLayer.querySelectorAll('.finger').forEach(el=>{const duration=.24+Math.random()*.55;el.style.setProperty('--flash-duration',`${duration.toFixed(2)}s`);el.style.animationDelay=`-${(Math.random()*duration).toFixed(2)}s`;el.classList.add('flashing')});timer=setTimeout(()=>{timer=null;chooseWinner()},2500)}
function chooseWinner(){if(active.size<2){phase='waiting';return}const ids=[...active.keys()];winnerId=ids[Math.floor(Math.random()*ids.length)];phase='chosen';for(const [id,p] of active)renderFinger(id,p);prompt.classList.add('hidden');countdownEl.textContent='';winnerEl.textContent='🏆 Joueur sélectionné !';setStatus('Le gagnant est choisi');tada()}
function resetRound(){cancelCountdown();phase='waiting';winnerId=null;active.clear();nextColor=0;winnerEl.textContent='';countdownEl.textContent='';fingerLayer.innerHTML='';prompt.classList.remove('hidden');setStatus('En attente des joueurs')}
function addFinger(e){if(phase==='chosen')resetRound();if(phase==='suspense'||active.has(e.pointerId)||active.size>=8)return;const p=position(e);active.set(e.pointerId,{...p,index:nextColor++});renderFinger(e.pointerId,p);prompt.classList.add('hidden');beep(420,.05);startCountdown()}
function moveFinger(e){if(!active.has(e.pointerId)||phase==='chosen'||phase==='suspense')return;const p=position(e);active.set(e.pointerId,{...p,index:active.get(e.pointerId).index});renderFinger(e.pointerId,p)}
function removeFinger(e){if(!active.has(e.pointerId)||phase==='chosen'||phase==='suspense')return;active.delete(e.pointerId);document.getElementById('finger-'+e.pointerId)?.remove();if(active.size===0){resetRound();return}startCountdown()}
stage.addEventListener('pointerdown',e=>{e.preventDefault();try{stage.setPointerCapture(e.pointerId)}catch{}addFinger(e)});
stage.addEventListener('pointermove',e=>{e.preventDefault();moveFinger(e)});
stage.addEventListener('pointerup',e=>{e.preventDefault();removeFinger(e)});
stage.addEventListener('pointercancel',removeFinger);
stage.addEventListener('contextmenu',e=>e.preventDefault());
soundToggle.addEventListener('click',()=>{soundOn=!soundOn;soundToggle.textContent=soundOn?'🔊 Son activé':'🔇 Son désactivé';if(soundOn)beep()});
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
