(() => {
const form=document.getElementById('waitlist-form'); if(!form)return;
const status=document.getElementById('availability'), result=document.getElementById('form-result'), button=form.querySelector('button'), fields=[form.elements.name,form.elements.email];
fetch('/api/coaching-waitlist',{headers:{Accept:'application/json'},cache:'no-store'}).then(r=>r.ok?r.json():null).then(data=>{if(data?.enabled===true){status.textContent='Register for a coaching launch update.';fields.forEach(f=>f.disabled=false);button.disabled=false;}}).catch(()=>{});
form.addEventListener('submit',async e=>{e.preventDefault();if(button.disabled)return;if(!form.reportValidity())return;button.disabled=true;result.textContent='Submitting…';try{const response=await fetch('/api/coaching-waitlist',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:form.elements.name.value,email:form.elements.email.value,website:form.elements.website.value})});const data=await response.json();if(!response.ok||data.ok!==true)throw new Error('Submission failed');form.reset();result.textContent='Thank you. Your interest has been registered.';}catch{result.textContent='We could not register your interest. Please try again later.';}finally{button.disabled=false;}});
})();
;(() => {
const area=document.getElementById('training-hero'), poster=document.getElementById('training-poster'), video=document.getElementById('training-video'), control=document.getElementById('training-motion');if(!area||!poster||!video||!control)return;
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');let manualPause=false;const saveData=Boolean(navigator.connection?.saveData);let loaded=false;
function update(){const playing=!video.paused;control.textContent=playing?'Pause film':'Play film';control.setAttribute('aria-label',playing?'Pause training video':'Play training video');}
function play(){if(!loaded){video.src='/rebuild/media/hero.mp4';loaded=true;}video.muted=true;video.play().catch(update);}
video.addEventListener('playing',()=>{video.hidden=false;update();});video.addEventListener('pause',update);video.addEventListener('error',()=>{video.hidden=true;control.hidden=true;});
control.addEventListener('click',()=>{if(video.paused){manualPause=false;play();}else{manualPause=true;video.pause();}});
poster.addEventListener('load',()=>{poster.hidden=false;area.classList.add('has-training');control.hidden=false;update();if(!motion.matches&&!saveData&&!document.hidden)play();});
poster.addEventListener('error',()=>{poster.hidden=true;control.hidden=true;});poster.src='/rebuild/media/hero-poster.jpg';
motion.addEventListener?.('change',e=>{if(e.matches){video.pause();video.hidden=true;}else if(!manualPause&&!saveData&&!document.hidden&&!poster.hidden)play();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();else if(!motion.matches&&!saveData&&!manualPause&&!poster.hidden)play();});
})();