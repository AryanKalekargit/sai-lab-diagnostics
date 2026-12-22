(function(){
 function init(){
  var h=document.getElementById('site-header');if(!h)return;
  var d=h.querySelector('#mobile-nav-drawer,#mobile-drawer'), t=h.querySelector('.sl-burger input');
  if(!d||!t)return;
  t.setAttribute('aria-label','Toggle navigation menu');t.setAttribute('aria-controls',d.id);
  function sync(){d.hidden=!t.checked;t.setAttribute('aria-expanded',String(t.checked));}
  function close(){t.checked=false;sync();}
  t.addEventListener('change',sync);sync();
  d.querySelectorAll('a').forEach(function(a){a.addEventListener('click',close);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&t.checked){close();t.focus();}});
  document.addEventListener('click',function(e){if(t.checked&&!d.contains(e.target)&&!t.parentElement.contains(e.target))close();});
  var wide=matchMedia('(min-width:1280px)');wide.addEventListener('change',function(){if(wide.matches)close();});
  var lang=h.querySelector('[aria-label="Language selection"]');
  if(lang){var marker=document.createComment('language selector');lang.parentNode.insertBefore(marker,lang);var small=matchMedia('(max-width:767px)');
   function place(){if(small.matches){lang.classList.add('sl-mobile-languages');d.appendChild(lang);}else{lang.classList.remove('sl-mobile-languages');marker.parentNode.insertBefore(lang,marker.nextSibling);}}
   place();small.addEventListener('change',place);
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
