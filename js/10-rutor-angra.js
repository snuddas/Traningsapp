(function(){
var root=document.getElementById('ui166'),body=document.getElementById('ui166b'),cur=null,lastFocus=null;
function esc(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function open(html,setup){if(cur)close(null);lastFocus=document.activeElement;return new Promise(function(res){cur=res;body.innerHTML=html;root.classList.add('on');requestAnimationFrame(function(){root.classList.add('show')});setup&&setup(body,close)})}
function close(v){var r=cur;cur=null;root.classList.remove('show');setTimeout(function(){if(!cur){root.classList.remove('on');body.innerHTML=''}},200);try{lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true})}catch(e){}if(r)r(v)}
root.querySelector('.bg').addEventListener('click',function(){close(null)});
document.addEventListener('keydown',function(e){if(!cur)return;if(e.key==='Escape'){e.preventDefault();close(null)}});
function btns(ok,danger){return '<div class="row"><button type="button" data-x="0">Avbryt</button><button type="button" class="ok'+(danger?' dng':'')+'" data-x="1">'+esc(ok||'OK')+'</button></div>'}
function wire(b,onOk){b.querySelector('[data-x="0"]').onclick=function(){close(null)};b.querySelector('[data-x="1"]').onclick=onOk}
var ui={};
ui.text=function(o){o=o||{};return open('<h3 id="ui166t">'+esc(o.title||'')+'</h3>'+(o.text?'<p class="tx">'+esc(o.text)+'</p>':'')+'<label class="l" for="ui166i">'+esc(o.label||'')+'</label><input class="f" id="ui166i" type="text" autocomplete="off" value="'+esc(o.value||'')+'" placeholder="'+esc(o.placeholder||'')+'"><div class="err" id="ui166e" aria-live="polite"></div>'+btns(o.ok||'Spara'),function(b){
 var i=b.querySelector('#ui166i');function ok(){var v=i.value.trim();if(!v){b.querySelector('#ui166e').textContent='Skriv ett namn först';i.focus();return}close(v)}
 wire(b,ok);i.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();ok()}});i.addEventListener('input',function(){b.querySelector('#ui166e').textContent=''});setTimeout(function(){i.focus();i.select()},230)})};
ui.number=function(o){o=o||{};var min=o.min!=null?o.min:-Infinity,max=o.max!=null?o.max:Infinity;return open('<h3 id="ui166t">'+esc(o.title||'')+'</h3><label class="l" for="ui166i">'+esc(o.label||'Antal')+'</label><div class="stp"><button type="button" data-d="-1" aria-label="Minska">−</button><input class="f" id="ui166i" type="number" inputmode="numeric" value="'+esc(o.value!=null?o.value:'')+'"><button type="button" data-d="1" aria-label="Öka">+</button></div><div class="err" id="ui166e" aria-live="polite"></div>'+btns(o.ok||'Spara'),function(b){
 var i=b.querySelector('#ui166i'),er=b.querySelector('#ui166e');
 b.querySelectorAll('[data-d]').forEach(function(x){x.onclick=function(){var v=Math.round(+i.value||0)+(+x.dataset.d);v=Math.max(min===-Infinity?0:min,Math.min(max,v));i.value=v;er.textContent=''}});
 function ok(){var t=String(i.value).trim().replace(',','.'),v=Number(t);if(t===''||!isFinite(v)){er.textContent='Ange ett tal';return}v=Math.round(v);if(v<min||v>max){er.textContent=max<Infinity?'Ange '+min+'–'+max:'Minst '+min;return}close(String(v))}
 wire(b,ok);i.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();ok()}});i.addEventListener('input',function(){er.textContent=''})})};
ui.confirm=function(o){o=o||{};return open('<h3 id="ui166t">'+esc(o.title||'')+'</h3>'+(o.text?'<p class="tx">'+esc(o.text)+'</p>':'')+btns(o.ok||'OK',o.danger),function(b){wire(b,function(){close(true)});setTimeout(function(){b.querySelector('[data-x="0"]').focus()},230)}).then(function(v){return v===true})};
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
ui.date=function(value){var t=new Date();t.setHours(12,0,0,0);var td=iso(t),sel=/^\d{4}-\d{2}-\d{2}$/.test(value||'')?value:td;if(sel>td)sel=td;var vm=new Date(sel+'T12:00');vm.setDate(1);
 var quick=[[0,'Idag'],[1,'Igår'],[2,'I förrgår']].map(function(q){var d=new Date(t);d.setDate(d.getDate()-q[0]);return[iso(d),q[1]]});
 return open('<h3 id="ui166t">Välj datum</h3><div class="chips" id="ui166q"></div><div class="mh"><button type="button" id="ui166p" aria-label="Föregående månad">‹</button><b id="ui166m"></b><button type="button" id="ui166n" aria-label="Nästa månad">›</button></div><div class="cal" id="ui166c"></div>'+btns('Välj'),function(b){
  var q=b.querySelector('#ui166q'),c=b.querySelector('#ui166c');
  function draw(){q.innerHTML=quick.map(function(x){return'<button type="button" data-v="'+x[0]+'" class="'+(x[0]===sel?'on':'')+'">'+x[1]+'</button>'}).join('');
   b.querySelector('#ui166m').textContent=vm.toLocaleDateString('sv-SE',{month:'long',year:'numeric'});
   var nm=new Date(vm);nm.setMonth(nm.getMonth()+1);b.querySelector('#ui166n').disabled=iso(nm)>td;
   var h=['M','T','O','T','F','L','S'].map(function(x){return'<span class="h">'+x+'</span>'}).join(''),first=(vm.getDay()+6)%7,days=new Date(vm.getFullYear(),vm.getMonth()+1,0).getDate();
   for(var k=0;k<first;k++)h+='<span></span>';
   for(var d=1;d<=days;d++){var v=iso(new Date(vm.getFullYear(),vm.getMonth(),d,12));h+='<button type="button" data-v="'+v+'" class="'+(v===td?'td ':'')+(v===sel?'sel':'')+'" '+(v>td?'disabled':'')+' aria-label="'+v+'">'+d+'</button>'}
   c.innerHTML=h}
  b.querySelector('#ui166p').onclick=function(){vm.setMonth(vm.getMonth()-1);draw()};
  b.querySelector('#ui166n').onclick=function(){vm.setMonth(vm.getMonth()+1);draw()};
  b.addEventListener('click',function(e){var x=e.target.closest('[data-v]');if(!x||x.disabled)return;sel=x.dataset.v;if(x.parentElement===q){close(sel);return}draw()});
  wire(b,function(){close(sel)});draw()})};
window.ui166=ui;
window.strUndo166=function(bk,msg){window.UNDO_FN166=function(){STR180=JSON.parse(bk);saveStrengthStore180();
  ['renderStrength180','renderStrengthDashboard180','renderHem','renderTrainingHome1170','refreshStrengthCards152','render'].forEach(function(f){try{typeof window[f]==='function'&&window[f]()}catch(e){}})};
 UNDO=null;var keep=window.UNDO_FN166;toast(msg,1);window.UNDO_FN166=keep};
})();
