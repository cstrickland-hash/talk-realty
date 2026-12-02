
(function(){var C=window.BCFG,D=[],F={},sort='p',N=24,shown=0,list=[];var $=function(i){return document.getElementById(i)};
var fmt=function(n){return '$'+Math.round(n).toLocaleString('en-US')};
function bedsLabel(b){return b===0?'Studio':(b>=5?'5+ bd':b+' bd')}
function val(x,k){var v=x[k];if(k==='b'&&C.kind==='va')v=Math.min(v,5);return v}
fetch(C.file).then(function(r){return r.json()}).then(function(j){D=j;build();apply();});
function build(){var h='';C.filters.forEach(function(f){var k=f[0],vals={};D.forEach(function(x){var v=val(x,k);if(v!==undefined&&v!==null&&v!=='')vals[v]=(vals[v]||0)+1});
 var keys=Object.keys(vals);if(k==='b')keys.sort(function(a,b){return a-b});else keys.sort();
 h+='<label>'+f[1]+'<select data-k="'+k+'"><option value="">All</option>'+keys.map(function(v){return '<option value="'+v+'">'+(k==='b'?bedsLabel(+v):v)+'</option>'}).join('')+'</select></label>'});
 var po='';C.price.forEach(function(p){po+='<option value="'+p+'">'+fmt(p)+'</option>'});
 h+='<label>Min price<select id="pmin"><option value="">Any</option>'+po+'</select></label><label>Max price<select id="pmax"><option value="">Any</option>'+po+'</select></label>';
 h+='<label>Sort<select id="bsort"><option value="p">Price, low to high</option><option value="ph">Price, high to low</option>'+(D[0]&&D[0].d!==undefined?'<option value="d">Newest first</option>':'')+'</select></label><button class="btn ghost" id="breset" type="button">Reset</button>';
 $('bf').innerHTML=h;$('bf').addEventListener('change',function(){N=24;apply()});$('breset').onclick=function(){[].forEach.call($('bf').querySelectorAll('select'),function(s){s.value=s.id==='bsort'?'p':''});N=24;apply()};
 $('bmore').onclick=function(){N+=24;render()};}
function apply(){var sel={};[].forEach.call($('bf').querySelectorAll('select[data-k]'),function(s){if(s.value)sel[s.dataset.k]=s.value});
 var mn=+$('pmin').value||0,mx=+$('pmax').value||1e12;sort=$('bsort').value;
 list=D.filter(function(x){if(x.p<mn||x.p>mx)return false;for(var k in sel){if(String(val(x,k))!==sel[k])return false}return true});
 list.sort(function(a,b){return sort==='ph'?b.p-a.p:sort==='d'?(a.d||0)-(b.d||0):a.p-b.p});render();}
function card(x,i){var t=C.kind==='va'?x.a:(x.n||x.a);var sub=C.kind==='va'?x.ci+', HI '+x.z:x.a;
 var meta=C.kind==='va'?[bedsLabel(x.b),x.ba+' ba',x.sf?x.sf.toLocaleString('en-US')+' sf':'',x.y?'Built '+x.y:''].filter(Boolean).join(' · '):
  C.kind==='str'?[bedsLabel(x.b),x.h?'HOA '+fmt(x.h)+'/mo':'',x.ar].filter(Boolean).join(' · '):[x.u?x.u+' units':'',x.k,x.ar].filter(Boolean).join(' · ');
 var chips=C.kind==='va'?[x.k,x.t].filter(Boolean):C.kind==='str'?[x.r,x.c].filter(Boolean):[x.c].filter(Boolean);
 var link=x.l||C.search;var ph=x.ph?'<img src="'+x.ph+'" alt="" loading="lazy" onerror="this.parentNode.classList.add(\'noimg\');this.remove()">':'';
 return '<article class="lcard"><div class="limg'+(x.ph?'':' noimg')+'">'+ph+'<span class="lprice">'+fmt(x.p)+'</span></div><div class="lbody"><h3>'+esc(t)+'</h3><p class="lsub">'+esc(sub)+'</p><p class="lmeta">'+esc(meta)+'</p>'+
 '<div class="lchips">'+chips.map(function(c){return '<span>'+esc(c)+'</span>'}).join('')+'</div>'+(C.kind==='va'&&x.o?'<p class="lcred">Listing courtesy of '+esc(x.o)+'</p>':'')+
 '<div class="lact"><a class="btn ghost" href="'+link+'" target="_blank" rel="noopener">View listing</a><button class="btn" type="button" data-i="'+i+'">'+(C.kind==='va'?'Get rate and payment':'Get the numbers')+'</button></div></div></article>'}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function render(){var g=$('bgrid');g.innerHTML=list.slice(0,N).map(function(x,i){return card(x,i)}).join('');
 $('bcount').textContent=list.length?('Showing '+Math.min(N,list.length)+' of '+list.length+' homes'):'No homes match these filters. Try widening them.';$('bmore').hidden=N>=list.length;}
document.addEventListener('click',function(ev){var b=ev.target.closest('button[data-i]');if(!b)return;var x=list[+b.dataset.i];var dlg=$('reqd');
 var label=C.kind==='va'?x.a:(x.n&&x.a&&x.a.indexOf(x.n)<0?x.n+', '+x.a:(x.a||x.n));
 $('reqname').textContent=label+' ('+fmt(x.p)+')';var f=dlg.querySelector('form');f.hidden=false;f.reset();var done=dlg.querySelector('.done');if(done)done.hidden=true;
 var er=f.querySelector('.err');if(er)er.hidden=true;var sb=f.querySelector('button[type=submit]');if(sb){sb.disabled=false;}
 f.dataset.requested=('MLS# '+x.m+' '+label).slice(0,100);if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');});
document.getElementById('reqd').addEventListener('click',function(ev){if(ev.target===this)this.close()});
})();
