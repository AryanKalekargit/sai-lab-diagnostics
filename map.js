(function(){'use strict';
const lat=17.290607,lon=74.1792745,addr='Pooja Heights, 96, Guruwar Peth, Batane Galli, Karad, 415110';let map;
const url='https://www.openstreetmap.org/?mlat='+lat+'&mlon='+lon+'#map=17/'+lat+'/'+lon;
function fallback(el){el.replaceChildren();const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Open location in OpenStreetMap ↗';a.className='sl-map-link';el.append(a);}
function mount(el){if(!el||el.dataset.mapMounted)return;el.dataset.mapMounted='1';fallback(el);
if(!document.querySelector('#sl-leaflet-css')){const c=document.createElement('link');c.id='sl-leaflet-css';c.rel='stylesheet';c.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';document.head.append(c);}
function start(){if(!window.L)return;try{el.replaceChildren();map=L.map(el,{scrollWheelZoom:false}).setView([lat,lon],16);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);const pin=L.divIcon({className:'sl-pin',html:'<span>✚</span>',iconSize:[36,36],iconAnchor:[18,36]});L.marker([lat,lon],{icon:pin}).addTo(map).bindPopup('<strong>Sai Lab Diagnostics</strong><br>'+addr);setTimeout(()=>map.invalidateSize(),100);}catch(e){fallback(el);}}
if(window.L){start();return;}const script=document.createElement('script');script.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';script.onload=start;script.onerror=()=>fallback(el);document.head.append(script);
}
window.SaiMap={mount,refresh:()=>{if(map)map.invalidateSize();}};
})();
