/* touch browsers fire resize on every toolbar show/hide; only re-measure when the width really changed */
window.__rz=function(f){var w=innerWidth,c=document.documentElement.classList.contains('lite');return function(){if(c&&innerWidth===w)return;w=innerWidth;f()}};
function __rz(f){return window.__rz(f)}
(function(){
var d=document,root=d.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
root.setAttribute('data-motion',reduce?'soft':'full');
/* intro: remove from the page once it has faded */
var intro=d.getElementById('intro');
if(intro){setTimeout(function(){intro.remove()},reduce?0:1100)}
/* language */
function setLang(l){
  root.lang=l;root.dir=l==='ar'?'rtl':'ltr';
  d.querySelectorAll('[data-en]').forEach(function(e){var v=e.getAttribute('data-'+l);if(v!=null)e.innerHTML=v});
  d.querySelectorAll('[data-en-ph]').forEach(function(e){var v=e.getAttribute('data-'+l+'-ph');if(v!=null)e.placeholder=v});
  d.title=l==='ar'?'KAVO · استوديو إعلانات أداء':'KAVO · Performance studio';
  try{localStorage.setItem('kavo-lang',l)}catch(e){}
}
if(root.lang==='ar')setLang('ar');
d.getElementById('lang').addEventListener('click',function(){setLang(root.lang==='ar'?'en':'ar')});
/* reveal */
var els=d.querySelectorAll('.r');
if('IntersectionObserver' in window&&!reduce){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px 18% 0px'});
  els.forEach(function(e,i){e.style.transitionDelay=(Math.min(i%4,3)*60)+'ms';io.observe(e)});
  setTimeout(function(){els.forEach(function(e){if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in')})},900);
}else els.forEach(function(e){e.classList.add('in')});
/* brand panels */
/* count-up on open: ends on the exact original text */
function count(b){
  var bs=b.querySelectorAll('.fig b[data-to]');
  bs.forEach(function(el){
    if(el._fin===undefined)el._fin=el.textContent;
    if(el._raf)cancelAnimationFrame(el._raf);
    if(reduce){el.textContent=el._fin;return}
    var to=parseFloat(el.getAttribute('data-to')),dp=parseInt(el.getAttribute('data-d')||'0',10),s=el.getAttribute('data-s')||'',t0=null,dur=1100;
    var nf=new Intl.NumberFormat('en-US',{minimumFractionDigits:dp,maximumFractionDigits:dp});
    function step(ts){
      if(t0===null)t0=ts;
      var k=Math.min(1,(ts-t0)/dur),e=1-Math.pow(1-k,3);
      if(k>=1){el.textContent=el._fin;el._raf=0;return}
      el.textContent=nf.format(to*e)+s;
      el._raf=requestAnimationFrame(step);
    }
    el.textContent=nf.format(0)+s;
    el._raf=requestAnimationFrame(step);
  });
}
var brands=d.querySelectorAll('.brand');
brands.forEach(function(b){
  var bt=b.querySelector('button');
  bt.addEventListener('click',function(){
    var open=!b.classList.contains('open');
    brands.forEach(function(x){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});
    if(open){b.classList.add('open');bt.setAttribute('aria-expanded','true');count(b)}
  });
});
})();
(function(){
var d=document,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
d.documentElement.classList.add('js');
/* loading screen */
(function(){var ld=d.getElementById('loader');if(!ld)return;
  var hide=function(){if(ld.classList.contains('done'))return;ld.classList.add('done');setTimeout(function(){ld.remove()},650)};
  if(reduce){hide();return}
  var t0=Date.now();
  addEventListener('load',function(){setTimeout(hide,Math.max(0,700-(Date.now()-t0)))});
  ['pointerdown','keydown','wheel','touchstart'].forEach(function(ev){addEventListener(ev,hide,{once:true,passive:true})});
  setTimeout(hide,1800)})();
/* stagger inside each group, not across the page */
d.querySelectorAll('main').forEach(function(m){m.querySelectorAll('.r').forEach(function(e){
  var sib=[].filter.call(e.parentNode.children,function(c){return c.classList.contains('r')});
  e.style.transitionDelay=(Math.min(sib.indexOf(e),5)*90)+'ms';
})});
d.addEventListener('transitionend',function(e){if(e.propertyName==='opacity'&&e.target.classList&&e.target.classList.contains('r'))e.target.style.transitionDelay='0ms'});
/* active section in nav */
var links={};d.querySelectorAll('.top nav a').forEach(function(a){links[a.getAttribute('href').slice(1)]=a});
if('IntersectionObserver' in window){var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){Object.keys(links).forEach(function(k){links[k].classList.toggle('on',k===e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
d.querySelectorAll('main section[id]').forEach(function(s){so.observe(s)})}
})();
(function(){var d=document,r=d.documentElement,b=d.getElementById('theme');if(!b)return;
var mode='auto';function nb(){var n=new Date(),m=n.getHours()*60+n.getMinutes(),x=new Date(n);x.setSeconds(0,0);var tg=(m>=360&&m<1050)?1050:(m<360?360:1800);x.setHours(0,0,0,0);x.setMinutes(tg);return x.getTime()}
try{var s=JSON.parse(localStorage.getItem('kavo-theme-v3')||'null');if(s&&(s.m==='light'||s.m==='dark')&&Date.now()<s.u)mode=s.m;localStorage.removeItem('kavo-theme-v2')}catch(e){}
function auto(){var n=new Date(),m=n.getHours()*60+n.getMinutes();return(m>=360&&m<1050)?'light':'dark'}
function apply(){var t=mode==='auto'?auto():mode;
  if(r.getAttribute('data-theme')!==t)r.setAttribute('data-theme',t);
  b.setAttribute('data-mode',t);
  b.setAttribute('aria-label',r.lang==='ar'?'الثيم: '+(t==='light'?'نهاري':'ليلي'):'Theme: '+t);
  var c=d.querySelector('meta[name=theme-color]');if(c)c.content=t==='dark'?'#0a0e1a':'#F7F3EA'}
b.addEventListener('click',function(){
  /* auto -> the other look -> the first look -> back to auto */
  mode=(r.getAttribute('data-theme')==='dark')?'light':'dark';
  try{localStorage.setItem('kavo-theme-v3',JSON.stringify({m:mode,u:nb()}))}catch(e){}
  apply()});
apply();
setInterval(function(){try{var s=JSON.parse(localStorage.getItem('kavo-theme-v3')||'null');if(mode!=='auto'&&(!s||Date.now()>=s.u))mode='auto'}catch(e){}apply()},30000);
d.addEventListener('visibilitychange',function(){if(!d.hidden&&mode==='auto')apply()});
new MutationObserver(apply).observe(r,{attributes:true,attributeFilter:['lang']});
})();
/* floating dust: slow gold specks drifting through the page, like the reel's particles but tuned to KAVO */
(function(){
if(document.documentElement.classList.contains('flat'))return;
var d=document;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var cv=d.getElementById('dust');if(!cv||!cv.getContext)return;
if(d.documentElement.classList.contains('lite')||innerWidth<760){cv.style.display='none';return}
var cx=cv.getContext('2d'),W,H,P=[],run=true,dpr=1;
function size(){W=cv.width=innerWidth*dpr;H=cv.height=innerHeight*dpr;cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px'}
function make(){P=[];var n=innerWidth<760?16:40;
  for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,r:(Math.random()*1.6+.5)*dpr,s:(Math.random()*.22+.06)*dpr,dr:(Math.random()-.5)*.12*dpr,o:Math.random()*.5+.15,ph:Math.random()*6.283,tw:Math.random()*.9+.3,ci:Math.random()<.75?0:1})}
var lastT=0,cov0=0,cov1=0;
function cover(){var c1=d.querySelector('.cine'),c2=d.querySelector('.cine2');if(!c1||!c2){cov0=cov1=0;return}var y=pageYOffset;cov0=c1.getBoundingClientRect().top+y;cov1=c2.getBoundingClientRect().bottom+y}
function frame(n){if(!run)return;
  if(window.__kavoDustOff||n-lastT<33){requestAnimationFrame(frame);return}lastT=n;
  var yy=pageYOffset;if(cov1>cov0&&yy>cov0-4&&yy+innerHeight<cov1+4){requestAnimationFrame(frame);return}
  var dark=d.documentElement.getAttribute('data-theme')==='dark',c=dark?['201,162,75','226,198,119']:['138,109,44','20,33,61'],mul=dark?1:.7,t=n/1000;
  cx.clearRect(0,0,W,H);
  for(var i=0;i<P.length;i++){var p=P[i];
    p.y-=p.s;p.x+=p.dr+Math.sin(t*.4+p.ph)*.08*dpr;
    if(p.y<-8){p.y=H+8;p.x=Math.random()*W}
    if(p.x<-8)p.x=W+8;else if(p.x>W+8)p.x=-8;
    var a=p.o*(0.55+0.45*Math.sin(t*p.tw+p.ph))*mul;
    cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);
    cx.fillStyle='rgba('+c[p.ci]+','+a.toFixed(3)+')';cx.fill()}
  requestAnimationFrame(frame)}
size();make();cover();addEventListener('load',cover);
addEventListener('resize',__rz(function(){size();make();cover()}));
d.addEventListener('visibilitychange',function(){if(d.hidden)run=false;else if(!run){run=true;requestAnimationFrame(frame)}});
requestAnimationFrame(frame);
})();
/* lead form -> Cloudflare Worker -> Telegram group */
(function(){
var f=document.getElementById('leadform');if(!f)return;
var stat=document.getElementById('fstat'),btn=f.querySelector('.sendb'),els=f.elements;
var ENDPOINT='https://kavo-leads.adhmstarrrr.workers.dev';
var T={verify:{en:'Please tick "Verify you are human" above the button, then send again.',ar:'علّم على "Verify you are human" فوق الزرار وبعدين ابعت تاني.'},sending:{en:'Sending...',ar:'بنبعت...'},ok:{en:'Got it, your brief reached us. We reply on WhatsApp shortly.',ar:'وصلنا، كلامك وصلنا. هنرد عليك على واتساب في أقرب وقت.'},err:{en:'Could not send. Please try again in a moment.',ar:'حصلت مشكلة وانت بتبعت. جرّب تاني كمان شوية.'},num:{en:'Please check your WhatsApp number: digits only, with country code.',ar:'راجع رقم الواتساب: أرقام بس ومعاها كود الدولة.'},req:{en:'Please fill your name, brand and WhatsApp number.',ar:'اكتب اسمك واسم البراند ورقم الواتساب.'}};
function L(){return document.documentElement.lang==='ar'?'ar':'en'}
f.addEventListener('submit',function(e){
  e.preventDefault();
  if(els['company2'].value)return;
  var token='';try{token=(f.querySelector('[name=cf-turnstile-response]')||{}).value||''}catch(e){}
  var data={name:els['name'].value.trim(),brand:els['brand'].value.trim(),whatsapp:els['whatsapp'].value.trim(),product:els['product'].value.trim(),budget:els['budget'].value,goal:els['goal'].value.trim(),turnstile:token};
  if(!data.name||!data.brand||!data.whatsapp){stat.className='fstat err';stat.textContent=T.req[L()];return}
  btn.disabled=true;stat.className='fstat';stat.textContent=T.sending[L()];
  function done(){btn.disabled=false;try{if(window.turnstile)window.turnstile.reset()}catch(x){}}
  fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
  .then(function(r){if(!r.ok){var er=new Error('http');er.code=r.status;throw er}stat.className='fstat ok';stat.textContent=T.ok[L()];f.reset();done()})
  .catch(function(e){var c=e&&e.code,m;
    if(c===400)m=T.num[L()];else if(c===403)m=T.verify[L()];else m=(c||!token)&&c!==undefined?T.err[L()]:(token?T.err[L()]:T.verify[L()]);
    stat.className='fstat err';stat.textContent=m+' ['+(c||'net')+']';done()});
});
})();
/* cinematic scroll scenes: hero slides + assembly, driven by scroll position */
(function(){
if(document.documentElement.classList.contains('flat'))return;

var d=document;
/* prefers-reduced-motion keeps the scenes but runs them as calm in-place crossfades (soft mode) */
var soft=matchMedia('(prefers-reduced-motion: reduce)').matches,root=d.documentElement;
var cine=d.querySelector('.cine'),cine2=d.query
