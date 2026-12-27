/* Fiches : le texte est déjà dans la page. Ce moteur ouvre la bonne fiche, met à jour le titre et apporte les valeurs du jour.
   Adresses acceptées : #kai, #specimen=kai, ?specimen=kai, ?id=kai. Toutes reviennent à #kai.
   La balise canonique ne bouge pas : douze ancres, une seule page. */
(function(){
  'use strict';
  /*FIT*/
  var el=document.getElementById('nc-data');if(!el)return;var D;try{D=JSON.parse(el.textContent)}catch(e){return}
  var all=D.specimens,list=all.filter(function(s){return fit(s,all)&&document.getElementById(s.id)}),frame=document.getElementById('nc-app'),meta=document.querySelector('meta[name="description"]');
  var T0=document.title,M0=meta?meta.content:'',PAGE='https://treeskulltown.com/network-creatures.html',live=null,asked=false,cur=null;
  function find(id){id=String(id||'').toLowerCase();return list.filter(function(s){return s.id===id})[0]||null}
  function wanted(){var h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(e){/* ancre mal formée : ignorée */}var q=new URLSearchParams(location.search);return find(h.replace(/^specimen=/,''))||(h?null:find(q.get('specimen')||q.get('id')))}
  function graph(s){var o=document.getElementById('nc-current');if(!s){if(o)o.remove();return}if(!o){o=document.createElement('script');o.type='application/ld+json';o.id='nc-current';document.body.appendChild(o)}
    o.textContent=JSON.stringify({'@context':'https://schema.org','@type':'WebPage','@id':PAGE,url:PAGE,name:'Network Creatures',mainEntity:{'@id':PAGE+'#artwork'},significantLink:PAGE+'#'+s.id,about:{'@type':'DefinedTerm','@id':PAGE+'#'+s.id,name:s.name}})}
  function show(s,go){cur=s;list.forEach(function(x){var d=document.getElementById(x.id);if(s&&x!==s&&d.open)d.open=false});
    document.title=s?s.name+', '+s.role+' | Network Creatures | TREESKULLTOWN':T0;if(meta)meta.content=s?s.name+', '+s.role+'. '+s.note:M0;graph(s);if(!s)return;
    var d=document.getElementById(s.id);if(!d.open)d.open=true;ask();if(go)requestAnimationFrame(function(){d.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})}
  function route(go){var s=wanted();if(s){var u=location.pathname+'#'+s.id;if(location.pathname+location.search+location.hash!==u)history.replaceState(null,'',u);show(s,go)}else if(cur)show(null)}
  /* valeurs du jour : lues une fois, seulement si une fiche s'ouvre. En cas d'échec, la lecture datée reste affichée */
  function ask(){if(asked){fill();return}asked=true;if(!frame||!window.fetch)return;fetch(new URL('analytics/latest.json',frame.src).href,{credentials:'omit'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&Array.isArray(j.creatures)){live=j;fill()}}).catch(function(){/* hors ligne */})}
  function fill(){if(!live)return;list.forEach(function(s){var c=live.creatures.filter(function(c){return c.name===s.name})[0],o=document.querySelector('[data-live="'+s.name+'"]');if(!c||!o)return;
      var p=['Cycle '+live.epoch,'level N'+c.level];if(isFinite(c.neurons))p.push(c.neurons+' hidden neurons');if(isFinite(c.scars))p.push(c.scars+(c.scars===1?' scar':' scars'));if(isFinite(c.dreams))p.push(c.dreams+' imagined routes');o.textContent=p.join(', ')})}
  list.forEach(function(s){var d=document.getElementById(s.id);
    d.addEventListener('toggle',function(){if(d.open&&cur!==s){history.replaceState(null,'',location.pathname+'#'+s.id);show(s)}else if(!d.open&&cur===s){history.replaceState(null,'',location.pathname);show(null)}});
    if(frame){var b=document.createElement('button');b.type='button';b.textContent='Follow '+s.name+' in the hall';b.addEventListener('click',function(){frame.contentWindow.postMessage({nc:'follow',name:s.name},new URL(frame.src).origin);frame.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});d.appendChild(b)}});
  addEventListener('hashchange',function(){route(true)});route(true);
})();
