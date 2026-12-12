(function(){
var FIELD={'Fyll i tid i minuter':'pMin','Fyll i vikt':'vKg','Fyll i minst ett mått':'mt_b','Fyll i kcal':'mK','Ge receptet ett namn':'rcN','Ange antal portioner':'ruN','Ange kg och antal':'str141kg','Ange namn':'str141exName','Ange ett namn':'libOwnName155','Skriv först ett namn på programmet.':'str141name'};
function visible(el){return !!(el&&el.getClientRects().length)}
function clearErr(el){el.classList.remove('errInput165');if(el._err165){el._err165.remove();el._err165=null}}
function anchorFor(el){var a=el,i=0;while(a.parentElement&&i<4){var d=getComputedStyle(a.parentElement).display;if(/flex|grid/.test(d)){a=a.parentElement;i++}else break}return a}
function fieldErr(el,msg){clearErr(el);el.classList.add('errInput165');var m=document.createElement('span');m.className='fieldErr165';m.textContent='⚠️ '+msg;anchorFor(el).insertAdjacentElement('afterend',m);el._err165=m;
 el.addEventListener('input',function h(){clearErr(el);el.removeEventListener('input',h)});
 try{el.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}try{el.focus({preventScroll:true})}catch(e){}}
var t;function errToast(msg){var e=document.getElementById('err165');if(!e)return;e.textContent=msg;e.classList.add('on');clearTimeout(t);t=setTimeout(function(){e.classList.remove('on')},3800)}
window.errToast165=errToast;
window.alert=function(msg){msg=String(msg==null?'':msg);
 var el=FIELD[msg]?document.getElementById(FIELD[msg]):null;
 if(!visible(el)){var a=document.activeElement;if(a&&/^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName)&&visible(a))el=a;else el=null}
 if(el)fieldErr(el,msg);else errToast(msg)};
})();
function fresh165(pts,d,j){try{
 if(!pts||!pts.length)return'';var last=Math.max.apply(null,pts.map(function(p){return p[0]}));
 var hh=function(m){m=Math.round(m);return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
 var fetched=j&&j._ts164?new Date(j._ts164).toLocaleTimeString('sv-SE',{hour:'2-digit',minute:'2-digit'}):null;
 var isToday=d==today(),now=new Date(),nowMin=now.getHours()*60+now.getMinutes(),old=isToday&&nowMin-last>120;
 if(isToday){try{localStorage.setItem('halsa.hr.last165',JSON.stringify({d:d,m:Math.round(last)}))}catch(e){}setTimeout(renderFresh165,0)}
 return '<div class="freshBox165'+(old?' old':'')+'">❤️ Senaste pulsmätning <b>'+hh(last)+'</b>'+(fetched?' · hämtad '+fetched:'')+(old?'<span class="w">⚠️ Garmin har inte levererat nyare pulsvärden än. Kurvan kan ligga efter.</span>':'')+'</div>';
}catch(e){return''}}
function renderFresh165(){var el=document.getElementById('hubFresh165');if(!el)return;try{
 var x=JSON.parse(localStorage.getItem('halsa.hr.last165')||'null');if(!x||x.d!=today()){el.textContent='';el.className='fresh165';return}
 var m=x.m,hh=String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'),now=new Date(),lag=now.getHours()*60+now.getMinutes()-m;
 el.className='fresh165'+(lag>120?' old':'');el.textContent=(lag>120?'⚠️ ':'')+'Senaste pulsmätning '+hh+(lag>120?' · nyare data saknas':'');
}catch(e){}}
renderFresh165();setInterval(renderFresh165,5*60000);
