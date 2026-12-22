(function(){
var T={
fr:{t:'Installer l’application sur iPhone',s:['Touchez Partager, en bas de Safari','Choisissez « Sur l’écran d’accueil »','Touchez « Ajouter » en haut à droite'],x:'Fermer'},
en:{t:'Install the app on iPhone',s:['Tap Share, at the bottom of Safari','Choose “Add to Home Screen”','Tap “Add” at the top right'],x:'Close'},
ar:{t:'تثبيت التطبيق على الآيفون',s:['اضغط على «مشاركة» أسفل سفاري','اختر «إضافة إلى الشاشة الرئيسية»','اضغط «إضافة» أعلى اليمين'],x:'إغلاق'}};
function ios(){var u=navigator.userAgent||'';return /iphone|ipad|ipod/i.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1)}
function done(){try{return navigator.standalone===true||matchMedia('(display-mode: standalone)').matches}catch(e){return false}}
function off(){try{return localStorage.getItem('npb_ios_x')==='1'}catch(e){return false}}
function draw(){
  var old=document.getElementById('iosTip');
  if(!ios()||done()||off()){if(old)old.remove();return}
  var host=document.getElementById('akp');if(!host)return;
  var l=(typeof LG!=='undefined'&&T[LG])?LG:'fr',t=T[l];
  var h='<b>'+t.t+'</b><ol>'+t.s.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol><button type="button" id="iosX" aria-label="'+t.x+'">×</button>';
  if(!old){old=document.createElement('div');old.id='iosTip';host.parentNode.insertBefore(old,host)}
  old.innerHTML=h;
}
document.addEventListener('click',function(e){
  if(e.target.closest&&e.target.closest('#iosX')){try{localStorage.setItem('npb_ios_x','1')}catch(x){}draw()}
  if(e.target.closest&&e.target.closest('[data-lg]'))setTimeout(draw,150);
});
addEventListener('hashchange',function(){setTimeout(draw,150)});
var st=document.createElement('style');
st.textContent='#iosTip{position:relative;margin:14px 0 0;padding:14px 44px 14px 16px;border:1px solid var(--line);border-radius:14px;background:var(--panel)}#iosTip b{display:block;font:600 15px var(--sans);margin-bottom:6px}#iosTip ol{margin:0;padding-inline-start:20px;font-size:14px;line-height:1.55;color:var(--mute)}#iosTip button{position:absolute;top:6px;inset-inline-end:8px;width:32px;height:32px;border:0;background:none;color:var(--mute);font-size:22px;line-height:1}';
document.head.appendChild(st);
setTimeout(draw,600);setTimeout(draw,2000);
})();
