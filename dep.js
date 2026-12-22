(function(){
var T={
fr:{tot:'Total payé',paid:'Payé',prog:'En cours',plan:'Prévu',tbd:'Montant à saisir au paiement',nl:'lignes à venir',left:'Reste à payer',add:'Ajouter une dépense',edit:'Modifier',save:'Enregistrer',del:'Supprimer',cancel:'Annuler',lab:'Libellé',amt:'Montant (SAR)',dt:'Date',cat:'Catégorie',st:'Statut',nodate:'Date à fixer',exp:'Cet onglet suit les dépenses réelles du nouveau projet, pour avoir une vision claire de son coût. Chaque dépense est d’abord « prévue », sans chiffre. Le montant est saisi une fois le paiement fait. Les dépenses faites et prévues sont suivies régulièrement ici.',empty:'Aucune dépense pour le moment.',err:'Impossible de charger les dépenses. Réessayez dans un instant.',load:'Chargement…',all:'Toutes',sar:'SAR',lines:'lignes',
cats:{salaire:'Salaire',location:'Location',materiel:'Achat matériel',iqama:'Iqama et transfert',assurance:'Assurance',billets:'Billets',amenagement:'Aménagement',divers:'Divers'},
sts:{prevu:'Prévu',encours:'En cours',paye:'Payé'}},
en:{tot:'Total paid',paid:'Paid',prog:'In progress',plan:'Planned',tbd:'Amount entered once paid',nl:'lines to come',left:'Left to pay',add:'Add an expense',edit:'Edit',save:'Save',del:'Delete',cancel:'Cancel',lab:'Label',amt:'Amount (SAR)',dt:'Date',cat:'Category',st:'Status',nodate:'Date to be set',exp:'This tab tracks the real expenses of the new project, to give a clear view of its cost. Each expense starts as “planned”, with no figure. The amount is entered once it has been paid. Expenses made and planned are followed regularly here.',empty:'No expenses yet.',err:'Could not load the expenses. Please try again shortly.',load:'Loading…',all:'All',sar:'SAR',lines:'lines',
cats:{salaire:'Salary',location:'Rent',materiel:'Equipment purchase',iqama:'Iqama and transfer',assurance:'Insurance',billets:'Tickets',amenagement:'Fit-out',divers:'Other'},
sts:{prevu:'Planned',encours:'In progress',paye:'Paid'}},
ar:{tot:'إجمالي المدفوع',paid:'مدفوع',prog:'جارٍ',plan:'مخطط',tbd:'يُدخل المبلغ عند الدفع',nl:'بنود قادمة',left:'المتبقي للدفع',add:'إضافة مصروف',edit:'تعديل',save:'حفظ',del:'حذف',cancel:'إلغاء',lab:'البيان',amt:'المبلغ (ريال)',dt:'التاريخ',cat:'الفئة',st:'الحالة',nodate:'التاريخ يُحدد لاحقاً',exp:'يتتبع هذا التبويب المصروفات الفعلية للمشروع الجديد لإعطاء رؤية واضحة لتكلفته. يبدأ كل مصروف «مخططاً» دون رقم، ويُدخل المبلغ بعد الدفع. تتم متابعة المصروفات المنفذة والمخططة بانتظام هنا.',empty:'لا توجد مصروفات بعد.',err:'تعذر تحميل المصروفات. حاول بعد قليل.',load:'جارٍ التحميل…',all:'الكل',sar:'ريال',lines:'بنود',
cats:{salaire:'راتب',location:'إيجار',materiel:'شراء معدات',iqama:'الإقامة والنقل',assurance:'تأمين',billets:'تذاكر',amenagement:'تجهيز',divers:'أخرى'},
sts:{prevu:'مخطط',encours:'جارٍ',paye:'مدفوع'}}};
var CLS={prevu:'p-todo',encours:'p-wip',paye:'p-ok'};
var DATA=null,ERR=false,FILTER='',EDIT=null;
function lg(){try{return (typeof LG!=='undefined'&&T[LG])?LG:'fr'}catch(e){return 'fr'}}
function code(){try{return localStorage.getItem('npb_code')}catch(e){return null}}
function isAdm(){try{return localStorage.getItem('npb_adm')==='1'}catch(e){return false}}
function esc(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fmn(n){try{return Number(n).toLocaleString('fr-FR').replace(/\u202f/g,'\u00a0')}catch(e){return String(n)}}
function fd(d,t){if(!d)return t.nodate;try{var p=d.split('-');var L={fr:'fr-FR',en:'en-GB',ar:'ar'}[lg()];return new Date(+p[0],+p[1]-1,+p[2]).toLocaleDateString(L,{day:'numeric',month:'short',year:'numeric'})}catch(e){return d}}
function load(){
  var el=document.getElementById('dpBody');if(!el)return;
  if(!DATA)el.innerHTML='<p class="gnote">'+T[lg()].load+'</p>';
  if(typeof rpc!=='function'||!code()){return}
  rpc('npb_exp_list',{c:code()}).then(function(r){DATA=r||[];ERR=false;render()}).catch(function(){ERR=true;render()});
}
function sum(st){var s=0;(DATA||[]).forEach(function(x){if(!st||x.status===st)s+=Number(x.amount)||0});return s}
function render(){
  var el=document.getElementById('dpBody');if(!el)return;
  var t=T[lg()];
  var ex=document.getElementById('dpEx');if(ex)ex.textContent=t.exp;
  if(ERR&&!DATA){el.innerHTML='<p class="gnote">'+t.err+'</p>';return}
  if(!DATA){return}
  var paid=sum('paye'),prog=sum('encours'),nplan=(DATA||[]).filter(function(x){return x.status==='prevu'}).length;
  var h='<div class="dpk"><div class="dpt"><span>'+t.tot+'</span><b>'+fmn(paid)+' '+t.sar+'</b></div>'
   +'<div class="dpr"><div><span>'+t.prog+'</span><b class="dw">'+fmn(prog)+'</b></div><div><span>'+t.plan+'</span><b>'+nplan+' '+t.nl+'</b></div></div></div>';
  var cats={};DATA.forEach(function(x){cats[x.cat]=1});
  var ck=Object.keys(cats);
  if(ck.length>1){h+='<div class="dpf"><button type="button" data-f=""'+(FILTER===''?' class="on"':'')+'>'+t.all+'</button>'+ck.map(function(c){return '<button type="button" data-f="'+c+'"'+(FILTER===c?' class="on"':'')+'>'+esc(t.cats[c]||c)+'</button>'}).join('')+'</div>'}
  if(isAdm())h+='<button type="button" class="btn dpadd" id="dpAdd">+ '+t.add+'</button>';
  var rows=DATA.filter(function(x){return !FILTER||x.cat===FILTER});
  if(!rows.length)h+='<p class="gnote">'+t.empty+'</p>';
  else h+='<div class="list dpl">'+rows.map(function(x){return '<div class="dpx"'+(isAdm()?' data-id="'+x.id+'" role="button" tabindex="0"':'')+'><div class="dpm"><b>'+esc(x.label)+'</b><span class="d">'+esc(fd(x.d,t))+' · '+esc(t.cats[x.cat]||x.cat)+'</span></div><div class="dpa"><b>'+(Number(x.amount)>0?fmn(x.amount)+' '+t.sar:'—')+'</b><span class="pill '+(CLS[x.status]||'p-todo')+'">'+esc(t.sts[x.status]||x.status)+'</span></div></div>'}).join('')+'</div>';
  if(EDIT!==null)h+=form(EDIT,t);
  el.innerHTML=h;
}
function opt(map,sel){return Object.keys(map).map(function(k){return '<option value="'+k+'"'+(k===sel?' selected':'')+'>'+esc(map[k])+'</option>'}).join('')}
function form(id,t){
  var x=id===0?{label:'',amount:'',d:'',cat:'divers',status:'prevu'}:(DATA.filter(function(r){return r.id===id})[0]||{});
  return '<form class="dpform" id="dpForm" data-id="'+id+'"><label>'+t.lab+'<input id="dpL" type="text" maxlength="120" required value="'+esc(x.label)+'"></label>'
   +'<label>'+t.amt+'<input id="dpA" type="number" inputmode="decimal" min="0" step="any" required value="'+esc(x.amount)+'"></label>'
   +'<label>'+t.dt+'<input id="dpD" type="date" value="'+esc(x.d||'')+'"></label>'
   +'<label>'+t.cat+'<select id="dpC">'+opt(t.cats,x.cat)+'</select></label>'
   +'<label>'+t.st+'<select id="dpS">'+opt(t.sts,x.status)+'</select></label>'
   +'<div class="dpbt"><button type="submit" class="btn">'+t.save+'</button><button type="button" class="chip2" id="dpX">'+t.cancel+'</button>'+(id?'<button type="button" class="chip2 dpdel" id="dpDel">'+t.del+'</button>':'')+'</div></form>';
}
function save(item){return rpc('npb_exp_save',{c:code(),item:item}).then(function(r){if(!r)throw 0;EDIT=null;return load()}).catch(function(){ERR=true;EDIT=null;load()})}
document.addEventListener('click',function(e){
  var el=e.target;if(!el.closest||!document.getElementById('depenses')||!document.getElementById('depenses').contains(el))return;
  var f=el.closest('.dpf button');if(f){FILTER=f.getAttribute('data-f');render();return}
  if(el.closest('#dpAdd')){EDIT=0;render();var fm=document.getElementById('dpForm');if(fm)fm.scrollIntoView({block:'center'});return}
  var r=el.closest('.dpx[data-id]');if(r&&isAdm()){EDIT=+r.getAttribute('data-id');render();var fm2=document.getElementById('dpForm');if(fm2)fm2.scrollIntoView({block:'center'});return}
  if(el.closest('#dpX')){EDIT=null;render();return}
  if(el.closest('#dpDel')){var id=+document.getElementById('dpForm').getAttribute('data-id');save({id:id,del:true})}
});
document.addEventListener('submit',function(e){
  if(!e.target||e.target.id!=='dpForm')return;e.preventDefault();
  var id=+e.target.getAttribute('data-id');
  var it={label:document.getElementById('dpL').value.trim(),amount:+document.getElementById('dpA').value||0,d:document.getElementById('dpD').value||'',cat:document.getElementById('dpC').value,status:document.getElementById('dpS').value};
  if(id)it.id=id;
  if(!it.label)return;save(it)
});
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-lg]'))setTimeout(render,120)});
addEventListener('hashchange',function(){if(location.hash==='#depenses'){EDIT=null;load()}});
var st=document.createElement('style');
st.textContent='#depenses .dpk{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:16px;margin-top:12px}#depenses .dpt{display:flex;flex-direction:column;gap:2px}#depenses .dpt span,#depenses .dpr span{font-size:12px;color:var(--mute);text-transform:uppercase;letter-spacing:.06em;font-weight:600}#depenses .dpt b{font:600 28px var(--serif);font-variant-numeric:tabular-nums}#depenses .dpb{height:8px;border-radius:99px;background:color-mix(in srgb,var(--copper) 14%,transparent);margin:12px 0;overflow:hidden}#depenses .dpb i{display:block;height:100%;background:var(--copper);border-radius:99px}#depenses .dpr{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}#depenses .dpr div{display:flex;flex-direction:column;gap:2px;min-width:0}#depenses .dpr b{font-size:16px;font-variant-numeric:tabular-nums}#depenses .dg{color:var(--ok)}#depenses .dw{color:var(--warn)}#depenses .dpf{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}#depenses .dpf button{padding:7px 12px;border:1px solid var(--line);border-radius:999px;background:var(--panel);color:var(--fg);font:500 13px var(--sans)}#depenses .dpf button.on{background:var(--copper);color:#fff;border-color:var(--copper)}#depenses .dpadd{margin-top:14px}#depenses .dpx{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 14px;padding:13px 16px;border-top:1px solid var(--line);align-items:center}#depenses .dpx:first-child{border-top:0}#depenses .dpx[data-id]{cursor:pointer}#depenses .dpm{display:flex;flex-direction:column;gap:3px;min-width:0}#depenses .dpm b{font-weight:600;overflow-wrap:anywhere}#depenses .dpa{display:flex;flex-direction:column;align-items:flex-end;gap:4px}#depenses .dpa b{font-variant-numeric:tabular-nums;white-space:nowrap}#depenses .dpform{display:flex;flex-direction:column;gap:12px;margin-top:14px;padding:16px;border:1px solid var(--line);border-radius:14px;background:var(--panel)}#depenses .dpform label{display:flex;flex-direction:column;gap:5px;font-size:13px;color:var(--mute);font-weight:600}#depenses .dpform input,#depenses .dpform select{font:16px var(--sans);padding:11px 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--fg);min-width:0;width:100%}#depenses .dpbt{display:flex;gap:10px;flex-wrap:wrap;align-items:center}#depenses .dpdel{color:var(--todo)}';
document.head.appendChild(st);
if(location.hash==='#depenses')setTimeout(load,400);
})();
