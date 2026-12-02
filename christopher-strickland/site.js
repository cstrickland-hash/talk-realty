
(function(){
var W="https://talk-lead-intake.talkrealty-desk.workers.dev/lead";
document.querySelectorAll('.tab').forEach(function(t){t.addEventListener('click',function(){
 document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('on')});document.querySelectorAll('.tabpanel').forEach(function(x){x.classList.remove('on')});
 t.classList.add('on');document.getElementById(t.dataset.t).classList.add('on');});});
document.querySelectorAll('form.lead').forEach(function(f){
 f.addEventListener('submit',function(ev){ev.preventDefault();
  var err=f.querySelector('.err');err.hidden=true;
  var d=new FormData(f);
  if(d.get('website')) return;
  var name=(d.get('name')||'').trim(),email=(d.get('email')||'').trim();
  if(!name||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||!f.querySelector('[name=consent]').checked){err.textContent='Please add your name, a valid email, and check the consent box.';err.hidden=false;return;}
  var fields={};
  f.querySelectorAll('select,textarea,input[type=text],input[type=tel]').forEach(function(el){if(el.name&&!/^(name|email|phone|website|message)$/.test(el.name)&&el.value.trim())fields[el.name]=el.value.trim();});
  f.querySelectorAll('input[type=checkbox][name]:not([name=consent])').forEach(function(c){if(c.checked){fields[c.name]=(fields[c.name]?fields[c.name]+', ':'')+c.value;}});
  var svc=f.dataset.service;
  if(svc==='sellers'&&/expired|withdrew/i.test(fields.situation||''))svc='expired';
  var btn=f.querySelector('button[type=submit]');var old=btn.textContent;btn.disabled=true;btn.textContent='Sending...';
  fetch(W,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({service:svc,page:f.dataset.page||location.pathname,requested:f.dataset.requested||'',name:name,email:email,phone:(d.get('phone')||'').trim(),message:(d.get('message')||'').trim(),fields:fields})})
  .then(function(r){return r.json().then(function(j){return {ok:r.ok&&j.ok,j:j}})})
  .then(function(x){if(!x.ok)throw new Error('send');
    var box=f.closest('.formbox');f.hidden=true;var done=box.querySelector('.done');done.hidden=false;done.scrollIntoView({behavior:'smooth',block:'center'});})
  .catch(function(){btn.disabled=false;btn.textContent=old;
    err.innerHTML='That did not go through. Please try again, or email me at <a href="mailto:cstrickland@pineapplehi.com">cstrickland@pineapplehi.com</a>.';err.hidden=false;});
 });});
})();
(function(){
var v=document.querySelector('.herovid');
if(v&&window.innerWidth>860&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!(navigator.connection&&navigator.connection.saveData)){
 window.addEventListener('load',function(){setTimeout(function(){v.src=v.dataset.src;v.play().then(function(){v.classList.add('on')}).catch(function(){})},400)});}
var areas=[].slice.call(document.querySelectorAll('.area'));if(!areas.length)return;
var msg=document.getElementById('nbmsg');
function show(k,scroll){areas.forEach(function(a){a.hidden=a.id!==k});
 document.querySelectorAll('.chip').forEach(function(c){c.classList.toggle('on',c.dataset.area===k)});
 if(msg)msg.hidden=true;var el=document.getElementById(k);
 if(el&&scroll!==false)el.scrollIntoView({behavior:'smooth',block:'start'});if(history.replaceState)history.replaceState(null,'','#'+k);}
function norm(s){return s.toLowerCase().replace(/[\u02bb\u2018\u2019']/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();}
function find(q){q=norm(q);if(!q)return null;var z=q.match(/\b96\d{3}\b/);
 if(z){for(var i=0;i<areas.length;i++){if((areas[i].dataset.zips||'').split(' ').indexOf(z[0])>-1)return areas[i].id;}}
 var best=null,bl=0;areas.forEach(function(a){a.dataset.keys.split(' ').forEach(function(w){});});
 areas.forEach(function(a){var ks=norm(a.dataset.keys).split(' ');var toks=q.split(' ');toks.forEach(function(t){if(t.length>2&&ks.indexOf(t)>-1&&t.length>bl){bl=t.length;best=a.id;}});});
 return best;}
function geo(q){return fetch('https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=1&countrycodes=us&q='+encodeURIComponent(q+', Oahu, Hawaii')).then(function(r){return r.json()}).then(function(j){
  if(!j.length)return null;var ad=j[0].address||{};var s=[ad.postcode,ad.suburb,ad.neighbourhood,ad.village,ad.town,ad.city,ad.city_district].filter(Boolean).join(' ');return find(s);}).catch(function(){return null});}
document.getElementById('nbform').addEventListener('submit',function(ev){ev.preventDefault();var q=document.getElementById('nbq').value;var k=find(q);
 if(k){show(k);return;}
 if(msg){msg.hidden=false;msg.textContent='Looking up that location...';}
 geo(q).then(function(k2){if(k2)show(k2);else if(msg){msg.hidden=false;msg.textContent='I do not have that exact spot yet. Pick the closest area below, or tell me where you are looking on the form and I will send a custom guide.';}});});
document.querySelectorAll('.chip,.pcard[data-area]').forEach(function(c){c.addEventListener('click',function(ev){ev.preventDefault();show(c.dataset.area);});});
if(location.hash&&document.getElementById(location.hash.slice(1))&&areas.some(function(a){return '#'+a.id===location.hash}))show(location.hash.slice(1),true);
})();
