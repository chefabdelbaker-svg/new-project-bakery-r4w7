{const $=i=>document.getElementById(i),U=()=>L10N.ui[window.LG];let ready=false,ended=false,pc=0;
const paint=()=>{const u=U(),h=document.documentElement;h.lang=LG;h.dir=LG=='ar'?'rtl':'ltr';$('back').textContent=u.home;for(const k of['lead','time','note','free','home','walk','orbit','hint'])$(k).textContent=u[k];if(ended)$('lead').textContent=u.over;if(!window.ck){$('lead').textContent=u.fail;$('time').textContent=''}$('x').setAttribute('aria-label',u.close);$('go').lastElementChild.textContent=ready?(ended?u.again:ck.part()?u.resume:u.go):u.load+' '+pc+' %';for(const b of $('lang').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.l==LG);window.ck&&ck.relabel()};
for(const b of $('lang').querySelectorAll('button'))b.onclick=()=>{window.LG=b.dataset.l;try{localStorage.setItem('npb_lg',LG)}catch{}paint()};
const on=()=>{if(ready)return;ready=true;$('go').disabled=$('free').disabled=false;$('go').firstElementChild.style.display='none';paint()};
const open=()=>{$('intro').hidden=true},start=()=>{ended=false;open();if(ck.mode()!='tour')$('tour').click()};
$('go').onclick=start;$('free').onclick=()=>{open();if(ck.mode()!='walk')$('walk').click()};
const app='../../#scenario';$('home').onclick=()=>location.href=app;$('back').href=app;
window.onTourEnd=()=>{const h=$('hint');h.textContent=U().yours;h.classList.add('big');h.hidden=false;const off=()=>{h.classList.remove('big');h.textContent=U().hint;removeEventListener('pointerdown',off,true)};setTimeout(()=>addEventListener('pointerdown',off,true),400)};
if(!window.ck)$('acts').hidden=true
else{let t=setInterval(()=>{const[a,b]=window.LOADED||[0,1];pc=Math.max(pc,Math.min(99,Math.round(a/Math.max(b,34)*100)));$('go').firstElementChild.style.transform='scaleX('+pc/100+')';if(!ready)paint();if(a>=b&&a>25){clearInterval(t);on()}},300);setTimeout(()=>{clearInterval(t);on()},45000)}
paint()}
