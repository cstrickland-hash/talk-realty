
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
  fetch(W,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({service:svc,page:f.dataset.page||location.pathname,name:name,email:email,phone:(d.get('phone')||'').trim(),message:(d.get('message')||'').trim(),fields:fields})})
  .then(function(r){return r.json().then(function(j){return {ok:r.ok&&j.ok,j:j}})})
  .then(function(x){if(!x.ok)throw new Error('send');
    var box=f.closest('.formbox');f.hidden=true;var done=box.querySelector('.done');done.hidden=false;done.scrollIntoView({behavior:'smooth',block:'center'});})
  .catch(function(){btn.disabled=false;btn.textContent=old;
    err.innerHTML='That did not go through. Please try again, or email me at <a href="mailto:cstrickland@pineapplehi.com">cstrickland@pineapplehi.com</a>.';err.hidden=false;});
 });});
})();
