/* v59: the KAVO brand strip has to move on every device.
   1) If the OS asks for reduced motion the strip used to stop and wrap onto several lines; now it only slows down.
   2) If the CSS animation is not progressing for any reason, this drives the same loop from JS instead. */
(function(){
  var st=document.createElement('style');
  st.textContent='.bnames .row{flex-wrap:nowrap!important;width:max-content!important;justify-content:flex-start!important}@media(prefers-reduced-motion:reduce){.bnames .row{animation:bnam 130s linear infinite!important}}';
  (document.head||document.documentElement).appendChild(st);
  var r=document.querySelector('.bnames .row');
  if(!r)return;
  function tx(){
    var m=getComputedStyle(r).transform;
    if(!m||m==='none')return 0;
    var p=m.match(/matrix(3d)?\(([^)]+)\)/);
    if(!p)return 0;
    var v=p[2].split(',');
    var n=parseFloat(v[p[1]?12:4]);
    return isNaN(n)?0:n;
  }
  function drive(){
    if(r.getAttribute('data-bn')==='js')return;
    r.setAttribute('data-bn','js');
    r.style.animation='none';
    var half=r.scrollWidth/2,DUR=46000,t0=performance.now();
    function step(t){
      var k=((t-t0)%DUR)/DUR;
      r.style.transform='translate3d('+(-k*half).toFixed(2)+'px,0,0)';
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  setTimeout(function(){
    var a=tx();
    setTimeout(function(){ if(Math.abs(tx()-a)<0.5) drive(); },1300);
  },1500);
})();

/* footer social icon: keep the 4-column footer row on laptop/tablet and leave the
   phone footer on its original single-column stack (added with the footer icon). */
(function(){try{var s=document.createElement('style');s.id='foot-soc-fix';
s.textContent='@media(min-width:761px){html.flat.js body footer .foot__in{grid-template-columns:auto minmax(0,1fr) auto auto}}'
+'@media(max-width:760px){html.flat.js body footer .foot__in{grid-template-columns:1fr}html.flat.js body footer .foot__soc{justify-self:center;margin-top:2px}}';
(document.head||document.documentElement).appendChild(s);}catch(e){}})();

/* v61: the brand names were white in both themes. The base rule sets #fff on the card
   name and the later "readable names" rule (html body #brands .bnm) loses the
   specificity fight, so in the day theme every name was white on cream. Keep the
   card in view gold, every other card in ink. */
(function(){try{var s=document.createElement('style');s.id='brand-name-ink';
s.textContent='html.flat.js body #brands .bcard .bnm{color:var(--ink)}'
+'html.flat.js body #brands .bcard.on .bnm{color:var(--gold)}';
(document.head||document.documentElement).appendChild(s);}catch(e){}})();
