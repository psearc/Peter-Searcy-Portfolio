
'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const menu=$('.menu'),nav=$('nav');
function toggleMenu(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>{
 const open=!nav.classList.contains('open');
 toggleMenu(open);
 if(open)nav.querySelector('a').focus({preventScroll:true});
};
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&nav.classList.contains('open')) toggleMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}
});
document.addEventListener('focusin',e=>{if(!e.target.closest('header')&&nav.classList.contains('open'))toggleMenu(false)});
const links=all('nav a').filter(a=>a.getAttribute('href').startsWith('#')&&$(a.hash)),sections=links.map(a=>$(a.hash)),progress=$('#progress');
function locationUpdate(){
  const y=window.scrollY,limit=document.documentElement.scrollHeight-innerHeight;
  progress.style.transform='scaleX('+Math.min(1,Math.max(0,y/Math.max(1,limit)))+')';
  let current=0;
  sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=130)current=i});
  if(y>=limit-4&&links.length)current=links.length-1;
  links.forEach((a,i)=>{if(current===i)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
addEventListener('scroll',locationUpdate,{passive:true});
addEventListener('resize',locationUpdate);
locationUpdate();
if('IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(isIntersecting){target.classList.add('visible');reveal.unobserve(target)}
 }),{rootMargin:'0px 0px -4% 0px'});
 all('.section-head,.story,.demo,article,.skills>div,.end').forEach(el=>reveal.observe(el));
}

// A projected, twisting band of harmonics around the voice signal.
(()=>{
 const c=$('#wave');if(!c)return;const ctx=c.getContext('2d');
 if(!ctx)return;
 const {sin,cos,PI,exp}=Math,tau=2*PI;
 let w,h,r,x0,y0,phase=0,previous=0,frame=0,view=true;
 let px=0,py=0,tx=0,ty=0,strength=0,pulse=0;
 let seed=5741;
 const random=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
 const dust=Array.from({length:490},()=>[random(),random(),random(),random()*tau]);
 const samples=300,angles=Array.from({length:samples+1},(_,j)=>j*tau/samples);
 const shape=angles.map(()=>new Float32Array(6));
 function paint(){
  ctx.clearRect(0,0,w,h);
  const t=phase,cx=x0+px*r*.07,cy=y0+py*r*.08;
  const halo=ctx.createRadialGradient(cx,cy,0,cx,cy,r*1.35);
  halo.addColorStop(0,'#18328833');halo.addColorStop(.56,'#1e50de20');halo.addColorStop(1,'#0e225500');
  ctx.fillStyle=halo;ctx.fillRect(0,0,w,h);
  ctx.globalCompositeOperation='lighter';
  for(const [a,b,d,k] of dust){
   const x=w*a+sin(t*.38+k)*10,y=h*b+cos(t*.24+k)*8;
   const dist=Math.hypot(x-cx,y-cy)/r;
   const alpha=(.38+.29*sin(t+k))*d*Math.min(1,a*6,b*9,(1-b)*9)*Math.max(0,Math.min(1,2.3-dist));
   if(alpha>0){ctx.fillStyle='rgba(119,166,255,'+alpha+')';ctx.fillRect(x,y,.45+d*1.15,.45+d*1.15)}
  }
  const beat=1+.03*sin(1.7*t)+.08*strength+.12*pulse;
  // Thin voice traces stretch from the central form to the edge.
  const trace=ctx.createLinearGradient(0,0,w,0);
  [['0','#3056ff00'],[.22,'#315de6'],[.4,'#368eff'],[.6,'#826aff'],[.82,'#755dff'],[1,'#456dff00']].forEach(([p,v])=>trace.addColorStop(+p,v));
  ctx.strokeStyle=trace;
  for(let j=0;j<36;j++){
   let f=j/35;
   ctx.beginPath();
   for(let i=0;i<=290;i++){
    let x=w*i/290,q=(x-cx)/r;
    let env=exp(-q*q*.67)*(.6+strength*.24+pulse*.32);
    let v=(.27+.25*f)*sin(4.5*q-2.1*f+.42*sin(t))+.11*cos(q*7+f*4+t*.69);
    let y=cy+r*(env*v+.054*sin(q*5+f*3+t*.7)+.026*sin(q*10-f*3-t*.7));
    ctx.lineTo(x,y);
   }
   ctx.globalAlpha=.06+.12*Math.pow(f,6);ctx.lineWidth=j===35?1.25:.65;ctx.stroke();
  }
  // Surface basis shared by the strands. Twisting the normal folds them into bright edges.
  for(let j=0;j<=samples;j++){
    const a=angles[j],m=shape[j],u=a+.28*sin(a*2+t*.25)+.24*px;
    const radius=.673+.086*sin(3*a-t*.36)+.05*cos(2*a+t*.63);
    const twist=2*a+.65*sin(3*a+t*.42)+t*.34+.5*py;
    const thick=.32+.068*sin(a*3+t*.65)+.032*cos(5*a-t*.51);
    m[0]=cos(u);m[1]=sin(u);m[2]=radius;m[3]=cos(twist)*thick;m[4]=sin(twist)*thick;
    m[5]=.115*cos(2*a+t*.49)+.055*sin(3*a-t*.41);
  }
  const light=ctx.createLinearGradient(cx-r*.9,cy-r*.6,cx+r*.85,cy+r*.38);
  light.addColorStop(0,'#185cff');light.addColorStop(.27,'#389aff');light.addColorStop(.41,'#64deff');
  light.addColorStop(.55,'#347aff');light.addColorStop(.75,'#5441ff');light.addColorStop(1,'#af6bff');
  ctx.strokeStyle=light;
  let count=w<580?97:132;
  for(let i=0;i<count;i++){
   const k=i/count*tau,dx=cos(k),dy=sin(k),ridge=Math.pow(.5+.5*cos(3*k+t*.35),5);
   ctx.globalAlpha=.115+.23*ridge+.07*cos(k+.3);
   ctx.lineWidth=(.55+.36*ridge)*(w<580 ? .86 : 1);
   ctx.beginPath();
   for(let j=0;j<=samples;j++){
    const m=shape[j];
    const rad=m[2]+(dx*m[3]-dy*m[4]*.58)*beat;
    const z=(dx*m[4]+dy*m[3]*.58)+m[5];
    const x=rad*m[0]+z*(.24+px*.42),y=rad*m[1]+z*(.52+py*.33);
    ctx.lineTo(cx+r*(x-.12*y),cy+r*(y*.95+.09*x));
   }
   ctx.closePath();ctx.stroke();
  }
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 }
 function animate(now){
  frame=0;
  if(reduced.matches||!view||document.hidden)return;
  const elapsed=now-previous;
  if(elapsed>=32){
   previous=now;phase+=Math.min(elapsed,60)*.001;
   px+=(tx-px)*.085;py+=(ty-py)*.085;
   strength+=(Math.min(1,Math.abs(tx)+Math.abs(ty))-strength)*.1;pulse*=.927;
   paint();
  }
  frame=requestAnimationFrame(animate);
 }
 function start(){if(!frame&&!reduced.matches&&view&&!document.hidden)frame=requestAnimationFrame(animate)}
 function resize(){
  w=c.clientWidth;h=c.clientHeight;if(!w||!h)return;
  let dpr=Math.min(devicePixelRatio||1,2);
  c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const small=innerWidth<=800;
  r=Math.min(h*.405,w*(small ? .36 : .283));x0=w*(small ? .5 : .49);y0=h*.5;
  paint();start();
 }
 function point(e){
  const box=c.getBoundingClientRect();
  tx=Math.max(-1,Math.min(1,(e.clientX-box.left-x0)/r));
  ty=Math.max(-1,Math.min(1,(e.clientY-box.top-y0)/r));
 }
 c.onpointermove=point;
 c.onpointerdown=e=>{point(e);pulse=1};
 c.onpointerleave=c.onpointercancel=()=>{tx=ty=0};
 reduced.addEventListener('change',start);
 document.addEventListener('visibilitychange',start);
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{view=entry.isIntersecting;start()}).observe(c);
 addEventListener('resize',resize);
 resize();
})();

// Prerecorded simulation. The media clock drives the transcript and timeline.
(()=>{
 const audio=$('#call');if(!audio)return;const run=$('#run'),track=$('#track'),seek=$('#seek'),timer=$('#timer');
 const demo=$('.demo'),caption=$('.caption'),dialogue=$('.dialogue');
 const lines=all('.dialogue p'),steps=all('.stages li');
 const samples=[43,81,64,48,57,49,51,74,65,70,39,8,5,82,62,65,49,24,33,79,83,54,42,5,64,100,60,88,62,14,5,88,33,96,69,76,36,9,6,90,77,84,57,5,69,50,41,68,69,77,90,46,50,64,66,57,58,5,57,68,53,64,64,5,75,80,59,69,64,59,74,55,62,29,21,43,64,43,29,5];
 const bars=samples.map(amp=>{
   const bar=document.createElement('i');
   bar.style.setProperty('--amp',amp+'%');
   track.append(bar);
   return bar;
 });
 const cues=[
   [0,0,'The caller needs an AC repair today.'],
   [6.16,1,'ForgeFlow asks for the service address.'],
   [10.25,1,'The caller requests an afternoon visit.'],
   [14.75,2,'ForgeFlow offers an opening at 2:15 PM.'],
   [19.33,3,'The caller accepts the appointment.'],
   [21.44,3,'ForgeFlow confirms the visit by text.'],
   [25.04,4,'The simulated workflow reaches the CRM step.']
 ];
 const idle=caption.textContent;
 let duration=Number(seek.max),index=-1,stage=-1,filled=0,frame=0,started=false,failed=false;
 const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
 const label=()=>{
   const name=failed?'Retry voice demo':audio.ended?'Replay voice demo':!audio.paused?'Pause voice demo':audio.currentTime>0?'Resume voice demo':'Play voice demo';
   run.setAttribute('aria-label',name);
   run.title=name;
   run.querySelector('use').setAttribute('href',audio.paused||audio.ended||failed?'#play':'#pause');
 };
 function follow(line){
   if(dialogue.scrollHeight<=dialogue.clientHeight)return;
   const top=Math.max(0,line.offsetTop-(dialogue.clientHeight-line.offsetHeight)*.45);
   dialogue.scrollTo({top,behavior:reduced.matches?'instant':'smooth'});
 }
 function render(){
   const time=Math.min(duration,audio.currentTime||0),done=audio.ended,progress=done?1:time/duration;
   const next=Math.round(progress*bars.length);
   while(filled<next)bars[filled++].classList.add('lit');
   while(filled>next)bars[--filled].classList.remove('lit');
   track.style.setProperty('--progress',(progress*100)+'%');
   seek.value=String(time);
   const stamp=clock(done?Math.ceil(duration):time);
   if(timer.textContent!==stamp)timer.textContent=stamp;
   seek.setAttribute('aria-valuetext',stamp+' of '+clock(Math.ceil(duration)));
   const n=started&&!done?lines.reduce((prev,line,i)=>time>=Number(line.dataset.at)?i:prev,0):-1;
   const k=started&&!done?cues.reduce((prev,c,i)=>time>=c[0]?i:prev,0):-1;
   if(index!==n){
     index=n;
     lines.forEach((line,i)=>line.classList.toggle('active',i===n));
     if(n!==-1)follow(lines[n]);
   }
   if(k!==stage){
     stage=k;
     steps.forEach((li,i)=>li.classList.toggle('active',k>=0&&i===cues[k][1]));
   }
   const text=failed?'Audio couldn’t load. Tap play to retry or read the transcript.':done?'Call complete. Press play to listen again.':k<0?idle:cues[k][2];
   if(caption.textContent!==text)caption.textContent=text;
   demo.classList.toggle('started',started&&!done);
   demo.classList.toggle('confirmed',started&&time>=23.44&&!failed);
 }
 function loop(){
   frame=0;
   render();
   if(!audio.paused&&!audio.ended&&!failed)frame=requestAnimationFrame(loop);
 }
 function sync(){label();render()}
 function error(){
   failed=true;started=false;audio.pause();sync();
 }
 run.onclick=()=>{
   if(!audio.paused&&!audio.ended&&!failed){audio.pause();return}
   if(failed){failed=false;audio.load()}
   if(audio.ended||audio.currentTime>=duration-.01)audio.currentTime=0;
   const attempt=audio.play();
   if(attempt)attempt.catch(e=>{if(e.name!=='AbortError')error()});
 };
 seek.addEventListener('input',()=>{
   if(failed)return;
   started=true;
   audio.currentTime=Number(seek.value);
   sync();
 });
 audio.addEventListener('loadedmetadata',()=>{
   if(Number.isFinite(audio.duration)&&audio.duration>0){
     duration=audio.duration;seek.max=String(duration);sync();
   }
 });
 audio.addEventListener('play',label);
 audio.addEventListener('playing',()=>{
   started=true;failed=false;sync();if(!frame)frame=requestAnimationFrame(loop);
 });
 for(const event of ['pause','ended','seeked','timeupdate'])audio.addEventListener(event,sync);
 audio.addEventListener('error',error);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&!audio.paused)audio.pause()});
 audio.controls=false;
 $('.player').hidden=false;
 sync();
})();


// Native modal dialogs keep project depth off the main page.
for(const dialog of all('.build-dialog')){
 let trigger=null,scrollPosition=0,bodyStyle='';
 const tabs=Array.from(dialog.querySelectorAll('[role="tab"]'));
 function selectTab(tab){
  tabs.forEach(item=>{
   const selected=item===tab;
   item.setAttribute('aria-selected',String(selected));item.tabIndex=selected?0:-1;
   document.getElementById(item.getAttribute('aria-controls')).hidden=!selected;
  });
  dialog.querySelector('.build-body').scrollTop=0;
 }
 for(const tab of tabs){
  tab.addEventListener('click',()=>selectTab(tab));
  tab.addEventListener('keydown',event=>{
   let next=tabs.indexOf(tab);
   if(event.key==='ArrowRight')next=(next+1)%tabs.length;
   else if(event.key==='ArrowLeft')next=(next+tabs.length-1)%tabs.length;
   else if(event.key==='Home')next=0;
   else if(event.key==='End')next=tabs.length-1;
   else return;
   event.preventDefault();selectTab(tabs[next]);tabs[next].focus();
  });
 }
 const opener=document.querySelector('[data-build="'+dialog.id+'"]');
 opener.addEventListener('click',()=>{
  trigger=opener;scrollPosition=window.scrollY;bodyStyle=document.body.getAttribute('style')||'';
  selectTab(tabs[0]);
  document.body.style.cssText+=';position:fixed;top:-'+scrollPosition+'px;width:100%;overflow:hidden';
  dialog.showModal();dialog.querySelector('.build-close').focus();
 });
 dialog.querySelector('.build-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()}});
 dialog.addEventListener('close',()=>{
  document.body.setAttribute('style',bodyStyle);
  const previous=document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior='auto';window.scrollTo(0,scrollPosition);
  if(trigger)trigger.focus({preventScroll:true});
  document.documentElement.style.scrollBehavior=previous;
 });
}
