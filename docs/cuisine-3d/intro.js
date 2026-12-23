{const $=i=>document.getElementById(i),U=()=>L10N.ui[window.LG];let ready=false,ended=false,pc=0;
const paint=()=>{const u=U(),h=document.documentElement;h.lang=LG;h.dir=LG=='ar'?'rtl':'ltr';for(const k of['lead','time','note','free','home','walk','orbit','hint'])$(k).textContent=u[k];if(ended)$('lead').textContent=u.over;if(!window.ck){$('lead').textContent=u.fail;$('time').textContent=''}$('x').setAttribute('aria-label',u.close);$('go').lastElementChild.textContent=ready?(ended?u.again:ck.part()?u.resume:u.go):u.load+' '+pc+' %';for(const b of $('lang').children)b.setAttribute('aria-pressed',b.dataset.l==LG);window.ck&&ck.relabel()};
for(const b of $('lang').children)b.onclick=()=>{window.LG=b.dataset.l;try{localStorage.setItem('npb_lg',LG)}catch{}paint()};
const on=()=>{if(ready)return;ready=true;$('go').disabled=$('free').disabled=false;$('go').firstElementChild.style.display='none';paint()};
const open=()=>{$('intro').hidden=true},start=()=>{ended=false;open();if(ck.mode()!='tour')$('tour').click()};
$('go').onclick=start;$('free').onclick=()=>{open();if(ck.mode()!='walk')$('walk').click()};
$('home').onclick=()=>{if(ck.mode()=='tour')$('tour').click();ended=false;$('intro').hidden=false;paint()};
window.onTourEnd=()=>{ended=true;$('intro').hidden=false;paint()};
if(!window.ck)$('acts').hidden=true
else{let t=setInterval(()=>{const[a,b]=window.LOADED||[0,1];pc=Math.max(pc,Math.min(99,Math.round(a/Math.max(b,34)*100)));$('go').firstElementChild.style.transform='scaleX('+pc/100+')';if(!ready)paint();if(a>=b&&a>25){clearInterval(t);on()}},300);setTimeout(()=>{clearInterval(t);on()},45000)}
paint()}
