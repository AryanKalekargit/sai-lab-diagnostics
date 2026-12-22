(function(){'use strict';
if(window.__slCinema)return;window.__slCinema=true;
const root=document.documentElement, reduce=matchMedia('(prefers-reduced-motion: reduce)');
const key='sl-cinema-route-v1', stateKey='slCinemaIndex';
const icons={
 home:'<path d="M29 65 60 39l31 26M37 59v32h46V59M52 91V71h16v20M44 53V42h10"/>',
 tests:'<path d="m48 35 16-9 6 10-16 9zM56 44l13 21M66 58c15 2 19 13 14 22-3 6-9 9-16 9M40 72h27M45 76v13M34 92h53M47 54l-8 5 4 7 8-5z"/>',
 packages:'<path d="m35 47 25-13 25 13-25 13zM35 58l25 13 25-13M35 69l25 13 25-13M45 43l25 13"/>',
 about:'<path d="M32 90h56M38 90V50l22-15 22 15v40M49 90V70h22v20M45 55h7v7h-7zM68 55h7v7h-7zM57 48h6v8h-6z"/>',
 reports:'<path d="M41 31h27l15 15v44H41zM68 31v16h15M49 57h25M49 65h25M49 73h16"/>',
 contact:'<path d="M34 42h52v36H55l-13 10V78h-8zM44 54h32M44 63h23"/>',
 quality:'<path d="M60 30 83 39v20c0 15-10 25-23 31-13-6-23-16-23-31V39zM49 59l8 8 15-17"/>'};
function info(url){let p=new URL(url,location.href).pathname.toLowerCase();if(p.includes('healthpackage')||p.includes('health-packages'))return ['Health Packages','packages'];if(p.includes('individualtest'))return ['Test Details','reports'];if(p.includes('testsandservices')||p.includes('tests-and-services'))return ['Diagnostic Tests','tests'];if(p.includes('aboutus')||p.includes('about-us'))return ['About Laboratory','about'];if(p.includes('quality'))return ['Quality & Standards','quality'];if(p.includes('admin'))return ['Admin Portal','reports'];if(new URL(url,location.href).hash.toLowerCase()==='#contact')return ['Contact','contact'];return ['Home','home'];}
function get(){try{return JSON.parse(sessionStorage.getItem(key)||'null')}catch(e){return null}}
function put(v){try{sessionStorage.setItem(key,JSON.stringify(v))}catch(e){}}
function clear(){try{sessionStorage.removeItem(key)}catch(e){}}
function index(){return history.state&&Number.isInteger(history.state[stateKey])?history.state[stateKey]:0;}
function stamp(n){try{history.replaceState({...history.state,[stateKey]:n},'')}catch(e){}}
const nav=performance.getEntriesByType('navigation')[0];
let pending=get(), initialDir=pending&&pending.dir||(nav&&nav.type==='back_forward'?'back':'forward');
if(nav&&nav.type==='back_forward'&&pending&&Number.isInteger(pending.index))initialDir=index()<pending.index?'back':'forward';
if(!history.state||!Number.isInteger(history.state[stateKey]))stamp(pending&&pending.index!=null?pending.index:0);
let curtain=null, busy=false, generation=0, watchdog=0, lastTarget='', started=0;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
function mount(url,dir,animate){
 if(curtain)curtain.remove();
 const [title,kind]=info(url);const el=document.createElement('div');el.id='sl-curtain';el.setAttribute('role','status');el.setAttribute('aria-label','Opening '+title);el.setAttribute('aria-live','polite');
 el.innerHTML=`<div class="sl-field"></div><div class="sl-meta sl-tl">SAI LAB<br>DIAGNOSTICS</div><div class="sl-meta sl-tr">ROUTE / ${dir==='back'?'RETURN':'FORWARD'}<br>CALIBRATION</div><div class="sl-center"><p class="sl-kicker">Destination</p><svg class="sl-instrument" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g stroke="currentColor" stroke-width=".55" opacity=".55"><circle class="sl-ring" cx="60" cy="60" r="53" pathLength="1000"/><circle class="sl-ring" cx="60" cy="60" r="46" pathLength="1000" stroke-dasharray="2 3"/><circle cx="60" cy="60" r="36" opacity=".5"/><path d="M60 1v10M60 109v10M1 60h10M109 60h10"/><path class="sl-detail" d="M17 17l8 8m70 70 8 8m0-86-8 8M25 95l-8 8"/></g><g stroke="currentColor" stroke-width=".7" opacity=".65">${ticks()}</g><g class="sl-mark" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" transform="translate(12 12) scale(.8)">${icons[kind]}</g></svg><h2 class="sl-title"></h2></div><div class="sl-meta sl-bl">PRECISION / 01</div><div class="sl-meta sl-br">SAI LAB<br>KARAD</div>`;
 el.querySelector('.sl-title').textContent=title;if(animate&&!reduce.matches)el.classList.add('sl-enter');root.appendChild(el);curtain=el;started=performance.now();return el;
}
function ticks(){let s='';for(let i=0;i<60;i++){let a=i*Math.PI/30, r=i%5===0?48:50;let x=60+Math.cos(a)*r,y=60+Math.sin(a)*r,X=60+Math.cos(a)*52,Y=60+Math.sin(a)*52;s+=`<path d="M${x.toFixed(2)} ${y.toFixed(2)}L${X.toFixed(2)} ${Y.toFixed(2)}"/>`;}return s;}
function remove(){if(curtain)curtain.remove();curtain=null;busy=false;clearTimeout(watchdog);}
async function ready(dir,minimum){const g=++generation;busy=true;if(!curtain)mount(location.href,dir,false);const el=curtain;
 if(document.readyState==='loading')await new Promise(r=>document.addEventListener('DOMContentLoaded',r,{once:true}));
 if(document.fonts)await Promise.race([document.fonts.ready,sleep(650)]);
 await frame();if(g!==generation||curtain!==el)return;
 if(reduce.matches){clear();remove();return;}
 await sleep(Math.max(0,minimum-(performance.now()-started)));if(g!==generation||curtain!==el)return;
 el.classList.remove('sl-enter');el.classList.add('sl-exit');
 await sleep(480);if(g===generation&&curtain===el){clear();remove();}
}
// On a fresh document, cover before body paint when arriving from a route.
if(pending || (nav&&nav.type==='back_forward')){mount(location.href,initialDir,false);ready(initialDir,780);}
// Preserve a covered page in the back/forward cache, never a stale screenshot.
window.addEventListener('pagehide',()=>{++generation;busy=false;if(!curtain)mount(location.href,'back',false);if(curtain){curtain.classList.remove('sl-exit','sl-enter');}});
window.addEventListener('pageshow',e=>{if(e.persisted){const p=get();let dir=p&&Number.isInteger(p.index)&&index()>p.index?'forward':'back';mount(location.href,dir,true);ready(dir,780);}});
if(window.navigation)window.navigation.addEventListener('navigate',e=>{if(e.navigationType==='traverse'&&!e.destination.sameDocument){put({dir:'back',index:index()});if(!curtain)mount(location.href,'back',false);}});
window.addEventListener('popstate',()=>{if(curtain&&!busy&&document.visibilityState==='visible')ready('back',500);});
document.addEventListener('click',async e=>{
 const a=e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.hasAttribute('download')||(a.target&&a.target!=='_self'))return;
 let u;try{u=new URL(a.href,location.href)}catch(_){return;}
 if(u.origin!==location.origin||!/^https?:$/.test(u.protocol)||u.pathname===location.pathname&&u.search===location.search||(!u.pathname.endsWith('.html')&&!u.pathname.endsWith('/')))return;
 e.preventDefault();if(busy)return;busy=true;lastTarget=u.href;const g=++generation;const n=index()+1;put({dir:'forward',index:n});mount(u.href,'forward',true);
 // Hold an opaque cover before changing documents. Browser history remains native.
 if(!reduce.matches)await sleep(250);if(g!==generation)return;
 try{location.assign(u.href)}catch(err){clear();remove();return;}
 watchdog=setTimeout(()=>{if(busy&&location.href!==lastTarget){clear();remove();}},12000);
},true);
// Recovery for interrupted navigations and a restored document with no pending route.
window.addEventListener('pageshow',e=>{if(!e.persisted&&!pending&&curtain)remove();});
})();