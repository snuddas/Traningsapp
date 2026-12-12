(function(){
 var tb=document.querySelector('.top'),gear=document.getElementById('settingsBtn196');
 if(tb&&!document.getElementById('kalBtn167')){var b=document.createElement('button');b.type='button';b.className='ic kalIc167';b.id='kalBtn167';b.setAttribute('aria-label','Kalender');
  b.innerHTML='<svg class="i s"><use href="#i-cal"/></svg>';b.addEventListener('click',function(){go('kal')});tb.insertBefore(b,tb.querySelector('[aria-label="Byt tema"]'))}
 var fr=document.getElementById('hubFresh165'),hd=document.querySelector('.hubGarmin .hubGarminHead');if(fr&&hd)hd.parentNode.appendChild(fr);
 var v=document.getElementById('v-kal');
 if(v&&!v.querySelector('.kalHead167')){var h=document.createElement('div');h.className='kalHead167';
  h.innerHTML='<button type="button" class="back167"><svg class="i s"><use href="#i-l"/></svg>Hem</button><span class="hd">Kalender</span>';
  h.querySelector('button').addEventListener('click',function(){go('hem')});v.insertBefore(h,v.firstChild)}
 function hl(){var k=document.getElementById('t-kal'),n=document.getElementById('n-hem');if(n)n.classList.toggle('kalOn167',!!(k&&k.checked))}
 document.querySelectorAll('.tabr').forEach(function(r){r.addEventListener('change',hl)});var og=window.go;window.go=function(x){og(x);hl()};
 /* 1.67.0: hämta senaste puls direkt vid synk, utan att Dygn behöver öppnas */
 window.hrFresh167=async function(force){try{
  if(typeof anaKey138!='function'||!anaKey138())return;
  var t=today(),x=null;try{x=JSON.parse(localStorage.getItem('halsa.hr.last165')||'null')}catch(e){}
  if(!force&&x&&x.d==t&&x.ts&&Date.now()-x.ts<10*60000)return;
  var j=await anaFetch138('/api/v3/days?from='+t+'&to='+t+'&include=hr&hrStep=2');
  var o=(j.days||[]).find(function(z){return z.date==t});if(!o||!o.hr||!o.hr.values||!o.hr.values.length)return;
  var mid=new Date(t+'T00:00').getTime(),best=null;
  o.hr.values.forEach(function(v){var m=(v[0]-mid)/60000;if(m>=0&&m<=1440&&v[1]>0&&(!best||m>best[0]))best=[m,v[1]]});
  if(!best)return;localStorage.setItem('halsa.hr.last165',JSON.stringify({d:t,m:Math.round(best[0]),bpm:Math.round(best[1]),ts:Date.now()}));renderFresh165();
 }catch(e){try{logErr129('puls 1.67',e)}catch(_){}}};
 if(typeof syncGarmin=='function'){var os=syncGarmin;window.syncGarmin=async function(){var r=await os.apply(this,arguments);hrFresh167(true);return r}}
 /* Dygn-kurvan sparar också bpm */
 if(typeof fresh165=='function'){var of=fresh165;window.fresh165=function(pts,d,j){var h=of(pts,d,j);try{if(d==today()&&pts&&pts.length){var b=pts.reduce(function(a,p){return p[0]>a[0]?p:a});localStorage.setItem('halsa.hr.last165',JSON.stringify({d:d,m:Math.round(b[0]),bpm:Math.round(b[1]),ts:Date.now()}));setTimeout(renderFresh165,0)}}catch(e){}return h}}
 window.renderFresh165=function(){var el=document.getElementById('hubFresh165');if(!el)return;try{
  var x=JSON.parse(localStorage.getItem('halsa.hr.last165')||'null');if(!x||x.d!=today()){el.innerHTML='';return}
  var m=x.m,hh=String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'),n=new Date(),lag=n.getHours()*60+n.getMinutes()-m,old=lag>120;
  el.className='';el.innerHTML='<div class="fresh167'+(old?' old':'')+'"><span class="d"></span><span>Senaste puls <b>'+hh+'</b>'+(x.bpm?' · '+x.bpm+' bpm':'')+'</span>'+(old?'<span class="b">'+Math.floor(lag/60)+' h gammal</span>':'')+'</div>'+(old?'<div class="freshTip167">Synken gick, men klockan har inte skickat nyare puls. Synka klockan i Garmin Connect.</div>':'');
 }catch(e){}};
 renderFresh165();setTimeout(function(){hrFresh167(false)},1500);
 document.addEventListener('visibilitychange',function(){if(!document.hidden)hrFresh167(false)});
})();
