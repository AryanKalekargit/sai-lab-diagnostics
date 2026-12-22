(function(){'use strict';
function animate(){if(location.pathname.includes('/admin/'))return;
const nodes=[...document.querySelectorAll('main h1, main h2, main h3, main p, main article, main .grid > div, main .grid > a, main form, main img')].filter(n=>!n.closest('header,nav,footer,svg,iframe')&&!n.querySelector('iframe'));
function play(n,i){if(n.dataset.slMotion)return;n.dataset.slMotion='1';n.style.setProperty('--sl-delay',Math.min(i%4,3)*55+'ms');n.classList.add(n.matches('h1,h2,h3,p')?'sl-copy-motion':'sl-card-motion');}
if(reduced.matches)return;
if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>{entries.forEach((e,i)=>{if(e.isIntersecting){play(e.target,i);io.unobserve(e.target);}})},{threshold:0.01});nodes.forEach(n=>io.observe(n));}else nodes.forEach(play);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',animate);else animate();
})();
