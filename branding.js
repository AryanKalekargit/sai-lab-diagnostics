(function(){'use strict';
const key='slBrandPreview', base=new URL('.',document.currentScript.src), endpoint=new URL('api/branding',base).href;
const defaults={logo:new URL('favicon.svg',base).href,icon:new URL('favicon.svg',base).href};
let shared=defaults, preview=null;
try{preview=JSON.parse(localStorage.getItem(key)||'null')}catch(e){}
function valid(v){return typeof v==='string'&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v)}
function apply(){const b=preview||shared;document.querySelectorAll('[data-sl-logo]').forEach(i=>{i.src=valid(b.logo)?b.logo:defaults.logo});document.querySelectorAll('link[rel~="icon"]').forEach(i=>i.remove());const l=document.createElement('link');l.rel='icon';l.href=valid(b.icon)?b.icon:defaults.icon;document.head.appendChild(l);}
function status(s){let el=document.getElementById('sl-brand-status');if(el)el.textContent=s;}
function init(){apply();fetch(endpoint,{cache:'no-store'}).then(r=>r.ok?r.json():null).then(b=>{if(b){shared=b;apply();}}).catch(()=>{});
const btn=document.getElementById('sl-brand-preview');if(!btn)return;
let draft=Object.assign({},preview||shared);
for(const [id,field] of [['sl-logo-file','logo'],['sl-icon-file','icon']]){document.getElementById(id).addEventListener('change',async e=>{let f=e.target.files[0];if(!f)return;if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>400*1024){status('Choose a PNG, JPEG or WebP under 400 KB.');e.target.value='';return;}const reader=new FileReader();reader.onload=()=>{if(valid(reader.result)){draft[field]=reader.result;document.getElementById(field==='logo'?'sl-logo-preview':'sl-icon-preview').src=reader.result;status('Ready to preview or publish.');}};reader.readAsDataURL(f);});}
btn.onclick=()=>{try{localStorage.setItem(key,JSON.stringify(draft));preview=draft;apply();status('Preview saved in this browser only.');}catch(e){status('Browser storage unavailable.');}};
document.getElementById('sl-brand-reset').onclick=()=>{localStorage.removeItem(key);preview=null;draft=Object.assign({},shared);apply();document.getElementById('sl-logo-preview').src=valid(draft.logo)?draft.logo:defaults.logo;document.getElementById('sl-icon-preview').src=valid(draft.icon)?draft.icon:defaults.icon;status('Local preview cleared.');};
document.getElementById('sl-brand-publish').onclick=async()=>{let password=document.getElementById('sl-brand-password');try{let r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+password.value},body:JSON.stringify(draft)});let result=await r.json();if(!r.ok)throw Error(result.error||'Publish failed');shared=draft;localStorage.removeItem(key);preview=null;apply();status('Branding published to all visitors.');}catch(e){status('Not published: '+e.message);}finally{password.value='';}};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
