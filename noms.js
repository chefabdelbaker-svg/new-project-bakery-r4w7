(function(){
var T={fr:['Les 3 finalistes','Autres noms','Ambiance du lieu','Enseigne et marque'],
en:['The 3 finalists','Other names','Atmosphere of the place','Sign and brand'],
ar:['المرشحون الثلاثة','أسماء أخرى','أجواء المكان','اللافتة والعلامة']};
var TAB='a';
function lg(){try{return (typeof LG!=='undefined'&&T[LG])?LG:'fr'}catch(e){return 'fr'}}
function tag(el,v){if(el)el.setAttribute('data-nt',v)}
function setTab(v){TAB=v;var s=document.getElementById('noms');if(s)s.setAttribute('data-t',v);
var bs=document.querySelectorAll('#nmTabs button');for(var i=0;i<bs.length;i++)bs[i].className=bs[i].getAttribute('data-v')===v?'on':''}
function build(){
var s=document.getElementById('noms'),cards=document.getElementById('nomcards');if(!s||!cards||!cards.firstElementChild)return;
var t=T[lg()];
if(!document.getElementById('nmTabs')){
var sg=document.createElement('div');sg.className='seg';sg.id='nmTabs';
sg.innerHTML='<button type="button" data-v="a"></button><button type="button" data-v="b"></button>';
sg.onclick=function(e){var b=e.target.closest&&e.target.closest('button');if(b)setTab(b.getAttribute('data-v'))};
cards.parentNode.insertBefore(sg,cards)}
var bs=document.querySelectorAll('#nmTabs button');bs[0].textContent=t[0];bs[1].textContent=t[1];
var row=cards.querySelector('.lvrow');tag(row,'a');
['boebon','aveline'].forEach(function(k){tag(cards.querySelector('a[href="#nom-'+k+'"]'),'a')});
['noisette','otto','bonbec'].forEach(function(k){tag(cards.querySelector('a[href="#nom-'+k+'"]'),'b')});
var n=cards.querySelector('a[href="#nom-nabate"]');
if(n&&!n.querySelector('.nmp')){
var g=document.createElement('div');g.className='nmp';
g.innerHTML='<figure><img src="docs/brandbook-nabate/img/hero.jpg" alt="" loading="lazy"><figcaption></figcaption></figure><figure><img src="docs/brandbook-nabate/img/share.jpg" alt="" loading="lazy"><figcaption></figcaption></figure>';
n.appendChild(g)}
if(n){var fc=n.querySelectorAll('.nmp figcaption');if(fc.length){fc[0].textContent=t[2];fc[1].textContent=t[3]}}
var x=cards.nextElementSibling;while(x&&!x.classList.contains('ph')){tag(x,'b');x=x.nextElementSibling}
if(!document.getElementById('nmCss')){
var st=document.createElement('style');st.id='nmCss';
st.textContent='#noms[data-t=a] [data-nt=b],#noms[data-t=b] [data-nt=a]{display:none}#nmTabs{margin:12px 0 14px}#nomcards .lvrow a.nomc .nmp{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0 16px 16px;margin-top:auto}#nomcards .lvrow a.nomc .nmp figure{margin:0;border-radius:10px;overflow:hidden;position:relative}#nomcards .lvrow a.nomc .nmp img{width:100%;aspect-ratio:1.4;object-fit:cover;display:block;flex:none;min-height:0;margin:0}#nomcards .lvrow a.nomc .nmp figcaption{position:absolute;left:0;right:0;bottom:0;padding:16px 8px 6px;font:600 11px var(--sans);color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.7))}';
document.head.appendChild(st)}
setTab(TAB)}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-lg]'))setTimeout(build,100)});
addEventListener('hashchange',function(){if(location.hash==='#noms')build()});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
setTimeout(build,300);
})();
