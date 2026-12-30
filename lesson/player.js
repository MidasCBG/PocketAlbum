'use strict';
(()=>{
const $=s=>document.querySelector(s), pad=n=>String(n).padStart(2,'0');
const key='pocket-album:lesson:page:'+location.pathname.replace(/index\.html$/,'');
let n=1,last=1,returnTo=1,timer,touch;
try{last=Number(localStorage.getItem(key))}catch{}
if(!Number.isInteger(last)||last<1||last>23)last=1;
const svg=d=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>';
const arrow=svg('M9 5l7 7-7 7');
const close='<button class="close" aria-label="닫기">'+svg('M5 5l14 14M19 5L5 19')+'</button>';
$('#loading').outerHTML=`
<header><div class="brand"><span></span>포켓앨범</div><div id="chapter"></div>
<div class="actions"><button id="toc" aria-haspopup="dialog" title="목차 (M)">${svg('M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11')}목차</button>
<button id="full" title="전체 화면 (F)"></button></div></header>
<main tabindex="-1"></main>
<footer><div class="progress"></div><div id="counter"></div>
<nav aria-label="페이지 이동"><button id="prev" aria-label="이전 장">${arrow}이전</button><button id="next"></button></nav>
<div class="credit">기리공작소　·　v1.3.1</div></footer>
<dialog id="menu" aria-label="수업 목차"><div class="bar"><b>수업 목차</b>${close}</div>
<div id="links"></div><small>← → 이동　·　M 목차　·　F 전체 화면　·　Esc 닫기</small></dialog>
<dialog id="zoom" aria-label="그림 확대"><div class="bar"><b></b><button id="scale">두 배 확대</button>${close}</div><div id="detail"></div></dialog>
<div id="status" role="status" class="sr"></div>`;
const main=$('main'),menu=$('#menu'),zoom=$('#zoom'),next=$('#next'),prev=$('#prev'),full=$('#full');
const jump=(p,label,cls='')=>'<button class="'+cls+'" data-page="'+p+'">'+label+'</button>';
$('#links').innerHTML=sections.map(([start,title],i)=>{
 const stop=sections[i+1]?.[0]||25;
 return '<section><b>'+(i===7?'':pad(i+1)+'　')+title+'</b>'+slides.slice(start-1,stop-1).map(([t],j)=>jump(start+j,'<span>'+pad(start+j)+'</span>'+t)).join('')+'</section>'
}).join('');
function show(page){
 if(page<1||page>24)return;
 if(page===24&&n!==24)returnTo=n;
 n=page;
 if(n<=23&&n>1){last=n;try{localStorage.setItem(key,n)}catch{}}
 let idx=sections.findLastIndex(([start])=>n>=start);
 const [title,lead,body,tip]=slides[n-1];
 $('#chapter').innerHTML=n===1?'NFC 미니 CD 키링':(idx===7?'교사용 자료':'<strong>'+pad(idx+1)+'</strong>　'+sections[idx][1]);
 main.className=n===1?'intro':'page p'+n;
 main.innerHTML=n===1?`<div class="copy"><div class="kicker">음악 × 디자인</div><h1>포켓앨범<br><span>${title}</span></h1><p>${lead}</p><div class="start">${jump(2,'수업 시작 '+arrow,'primary')}${last>1?jump(last,last+'장 이어보기'):''}</div></div>${body}`:
 '<div class="heading"><h1>'+title+'</h1><p>'+lead+'</p></div><div class="body">'+body+'</div><aside>'+tip+'</aside>';
 main.scrollTop=0;
 $('#counter').innerHTML=n===24?'교사용　24장':'<b>'+pad(n)+'</b> / 23';
 $('.progress').style.setProperty('--done',Math.min(n,23)/23*100+'%');
 prev.disabled=n===1;prev.hidden=n===24;
 next.innerHTML=n===24?'수업으로 돌아가기':n===23?'처음으로':('다음'+arrow);
 document.title=title+' · 포켓앨범 수업자료';
 $('#status').textContent=n+'장 '+title;
 document.querySelectorAll('#links button').forEach(b=>b.setAttribute('aria-current',Number(b.dataset.page)===n?'page':'false'));
 if(n===1&&document.activeElement===prev)main.focus();
 wake();
}
function step(d){if(n<24&&n+d>=1&&n+d<=23)show(n+d)}
next.onclick=()=>show(n===24?returnTo:n===23?1:n+1);
prev.onclick=()=>step(-1);
function toc(){
 if(menu.open){menu.close();return}
 menu.showModal();
 $('#links [aria-current="page"]').focus();
}
$('#toc').onclick=toc;
function toggleFull(){
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 else if(document.fullscreenEnabled)document.documentElement.requestFullscreen().catch(()=>{document.body.classList.toggle('expand');sync()});
 else{document.body.classList.toggle('expand');sync()}
}
function expanded(){return document.fullscreenElement||document.body.classList.contains('expand')}
function sync(){
 const active=expanded();
 full.innerHTML=(active?svg('M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6'):svg('M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5'))+'<span>'+(active?'화면 복귀':'전체 화면')+'</span>';
 full.setAttribute('aria-label',active?'화면 복귀':'전체 화면');
 full.title=full.textContent+' (F)';wake();
}
function wake(){
 clearTimeout(timer);document.body.classList.remove('quiet');
 if(expanded())timer=setTimeout(()=>{if(!document.querySelector('dialog[open]')&&!document.querySelector('header :focus-visible,footer :focus-visible'))document.body.classList.add('quiet')},3200)
}
full.onclick=toggleFull;document.addEventListener('fullscreenchange',sync);
document.addEventListener('pointermove',wake);document.addEventListener('pointerdown',wake);
document.addEventListener('focusin',wake);
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(b?.dataset.page){
   menu.close();show(Number(b.dataset.page));main.focus();return;
 }
 if(b?.hasAttribute('data-zoom')){
   const picture=b.querySelector('img');
   if(picture&&!picture.naturalWidth){picture.src=picture.src;return}
   $('#zoom b').textContent=picture?.alt||'커버 도안';
   $('#detail').innerHTML=picture?picture.outerHTML:'<div class="diagram">'+b.innerHTML+'</div>';
   $('#detail').className='';$('#scale').textContent='두 배 확대';
   zoom.showModal();return;
 }
 if(b?.classList.contains('close'))b.closest('dialog').close();
 if(e.target.tagName==='DIALOG'){
  const r=e.target.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();
 }
});
$('#scale').onclick=()=>{
 const el=$('#detail'),big=el.classList.toggle('big');
 $('#scale').textContent=big?'화면에 맞춤':'두 배 확대';
 el.scrollLeft=(el.scrollWidth-el.clientWidth)/2;el.scrollTop=(el.scrollHeight-el.clientHeight)/2;
};
zoom.onclose=()=>{$('#detail').replaceChildren();wake()};menu.onclose=wake;
main.addEventListener('error',e=>{
 if(e.target.tagName==='IMG')e.target.nextElementSibling.textContent='연결 후 다시 보기';
},true);
main.addEventListener('load',e=>{if(e.target.tagName==='IMG')e.target.nextElementSibling.textContent='＋'},true);
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 wake();const k=e.key.toLowerCase();
 if(zoom.open)return;
 if(k==='m'){e.preventDefault();toc();return}
 if(menu.open)return;
 if(k==='f'){e.preventDefault();toggleFull();return}
 if(k==='escape'&&document.body.classList.contains('expand')){toggleFull();return}
 if(k===' '&&e.target.closest('button,input,a'))return;
 if(['arrowright','pagedown',' '].includes(k))step(1);
 else if(['arrowleft','pageup'].includes(k))step(-1);
 else if(k==='home')show(1);
 else if(k==='end')show(23);
 else return;
 e.preventDefault()
});
main.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
main.addEventListener('touchcancel',()=>touch=null);
main.addEventListener('touchend',e=>{
 if(!touch||e.touches.length||window.visualViewport?.scale>1.01)return;
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
 touch=null;if(Math.abs(dx)>55&&Math.abs(dx)>1.6*Math.abs(dy)){if(e.cancelable)e.preventDefault();step(dx<0?1:-1)}
},{passive:false});
sync();show(1);
})();
