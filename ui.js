(function(){
document.addEventListener('click',function(e){
 var b=e.target.closest('.lgsw.hd button');
 if(b){var g=b.parentNode;if(b.getAttribute('aria-pressed')==='true')g.classList.toggle('open');else setTimeout(function(){g.classList.remove('open')},0)}
 var z=e.target.closest('#scZ,#scImg');
 if(z){var im=document.getElementById('scImg'),o=document.createElement('div');o.className='scz';o.innerHTML='<button type="button" class="scz-x" aria-label="Fermer">×</button><img alt="" src="'+im.src+'">';o.addEventListener('click',function(ev){if(ev.target!==o.querySelector('img'))o.remove()});document.body.appendChild(o)}
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var o=document.querySelector('.scz');if(o)o.remove()}});
addEventListener('hashchange',function(){var o=document.querySelector('.scz');if(o)o.remove()});
addEventListener('popstate',function(){var o=document.querySelector('.scz');if(o)o.remove()});
})();
