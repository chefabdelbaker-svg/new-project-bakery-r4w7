/* NPB Management : maquette complète. Données fictives, gardées dans la page. FR / EN / AR. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
function h(tag,attrs){var e=document.createElement(tag);attrs=attrs||{};for(var k in attrs){var v=attrs[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v)}
for(var i=2;i<arguments.length;i++){var c=arguments[i];if(c==null||c===false)continue;if(Array.isArray(c))c.forEach(function(x){if(x!=null)e.appendChild(typeof x==='string'?document.createTextNode(x):x)});else e.appendChild(typeof c==='string'?document.createTextNode(c):c)}return e}
var LS={g:function(k){try{return localStorage.getItem(k)}catch(_){return null}},s:function(k,v){try{localStorage.setItem(k,v)}catch(_){}}};
var LG=LS.g('npb_lg')||'fr';if(['fr','en','ar'].indexOf(LG)<0)LG='fr';
var X=function(){return LG==='fr'?0:LG==='en'?1:2};
/* ---------- textes ---------- */
var T={
brand:['New Project Management','New Project Management','New Project Management'],
tag:['La gestion de l’équipe, de la production et des chiffres, au même endroit.','Team, production and figures, in one place.','الفريق والإنتاج والأرقام في مكان واحد.'],
f1:['Production du jour et pertes','Daily production and waste','إنتاج اليوم والهدر'],f2:['Stocks et commandes','Stock and orders','المخزون والطلبيات'],f3:['Équipe, pointage et planning','Team, clock-in and schedule','الفريق والحضور والجدول'],f4:['Ventes, coûts et marges','Sales, costs and margins','المبيعات والتكاليف والهوامش'],
lt:['Connexion','Sign in','تسجيل الدخول'],lc:['Code personnel','Personal code','الرمز الشخصي'],le:['Entrer','Enter','دخول'],lh:['Comptes de démonstration : touchez un profil pour entrer','Demo accounts: tap a profile to sign in','حسابات تجريبية: المس ملفاً للدخول'],
g1:['Partenaires','Partners','الشركاء'],g2:['Responsables','Managers','المسؤولون'],g3:['Collaborateurs','Team members','الموظفون'],
back:['← Retour à l’espace partenaires','← Back to the partners area','← العودة إلى فضاء الشركاء'],
demo:['Maquette : toutes les données sont fictives','Mockup: all data is fictional','نموذج: كل البيانات وهمية'],
m_home:['Accueil','Home','الرئيسية'],m_prod:['Production','Production','الإنتاج'],m_stock:['Stocks','Stock','المخزون'],m_sales:['Ventes','Sales','المبيعات'],m_team:['Équipe','Team','الفريق'],m_costs:['Coûts et marges','Costs and margins','التكاليف والهوامش'],m_set:['Réglages','Settings','الإعدادات'],
s_day:['Aujourd’hui','Today','اليوم'],s_waste:['Pertes','Waste','الهدر'],s_inv:['Inventaire','Inventory','الجرد'],s_ord:['À commander','To order','للطلب'],s_week:['La semaine','This week','الأسبوع'],s_staff:['Effectif','Staff','الفريق'],s_att:['Pointage','Clock-in','الحضور'],s_plan:['Planning','Schedule','الجدول'],s_pay:['Paie','Payroll','الرواتب'],s_disp:['Affichage','Display','العرض'],s_acc:['Mon compte','My account','حسابي'],s_shops:['Sites','Sites','المواقع'],
hi1:['Bonjour','Good morning','صباح الخير'],hi2:['Bon après-midi','Good afternoon','مساء الخير'],hi3:['Bonsoir','Good evening','مساء الخير'],
sum_o:['Les ventes du jour sont à {p} % de l’objectif. {n} personnes sur 22 sont présentes.','Today’s sales are at {p}% of target. {n} of 22 people are in.','مبيعات اليوم عند {p}% من الهدف. حضر {n} من 22 شخصاً.'],
sum_m:['La production est à {p} % du plan. {n} personnes sont présentes sur le site.','Production is at {p}% of plan. {n} people are on site.','الإنتاج عند {p}% من الخطة. {n} أشخاص في الموقع.'],
sum_k:['Voici votre poste du jour. Pointez votre arrivée, puis suivez vos tâches.','Here is your shift today. Clock in, then follow your tasks.','هذه نوبتك اليوم. سجّل حضورك ثم تابع مهامك.'],
k_sales:['Ventes du jour','Sales today','مبيعات اليوم'],k_target:['Objectif du jour','Today’s target','هدف اليوم'],k_margin:['Marge brute','Gross margin','هامش الربح'],k_team:['Équipe présente','Team present','الفريق الحاضر'],k_prod:['Production','Production','الإنتاج'],k_waste:['Pertes du jour','Waste today','هدر اليوم'],
vs:['vs moyenne 7 jours','vs 7-day average','مقابل متوسط 7 أيام'],
todo:['À traiter','To handle','للمعالجة'],td1:['Stock de beurre sous le minimum : commander','Butter below minimum: order','مخزون الزبدة دون الحد الأدنى: اطلب'],td2:['2 retards au pointage ce matin','2 late clock-ins this morning','تأخران في الحضور هذا الصباح'],td3:['Commande B2B à valider : 480 croissants','B2B order to approve: 480 croissants','طلب شركات للموافقة: 480 كرواسون'],
wk:['Ventes des 7 derniers jours','Sales, last 7 days','مبيعات آخر 7 أيام'],prodnow:['Production du jour','Today’s production','إنتاج اليوم'],
pl:['prévu','planned','المخطط'],done:['fait','done','المنجز'],closeday:['Clôturer la journée','Close the day','إغلاق اليوم'],closed:['Journée clôturée (exemple)','Day closed (example)','تم إغلاق اليوم (مثال)'],
wasteadd:['Déclarer une perte','Log waste','تسجيل هدر'],w1:['Invendus','Unsold','غير مباع'],w2:['Brûlé','Burnt','محروق'],w3:['Tombé','Dropped','سقط'],wlog:['Pertes déclarées aujourd’hui','Waste logged today','الهدر المسجل اليوم'],wadd:['Perte enregistrée (exemple)','Waste logged (example)','تم تسجيل الهدر (مثال)'],
cnt:['Compter','Count','عدّ'],min:['mini','min','الحد الأدنى'],low:['À commander','To order','للطلب'],okk:['Suffisant','OK','كافٍ'],
cat0:['Crémerie','Dairy','الألبان'],cat1:['Épicerie','Dry goods','المواد الجافة'],cat2:['Chocolat','Chocolate','الشوكولا'],cat3:['Emballage','Packaging','التغليف'],
mkord:['Créer le bon de commande','Create the order','إنشاء طلبية'],ordok:['Bon de commande créé (exemple)','Order created (example)','تم إنشاء الطلبية (مثال)'],allok:['Rien à commander','Nothing to order','لا شيء للطلب'],
chan:['Par canal','By channel','حسب القناة'],top:['Produits les plus vendus','Top products','الأكثر مبيعاً'],ch_b2b:['B2B','B2B','الشركات'],ch_shop:['Boutique','Shop','المتجر'],ch_del:['Livraison','Delivery','التوصيل'],
pname:['Produit','Product','المنتج'],pqty:['Vendus','Sold','المباع'],pprice:['Prix','Price','السعر'],pcost:['Coût','Cost','التكلفة'],pmar:['Marge','Margin','الهامش'],pfc:['Coût matière','Food cost','تكلفة المواد'],
costnote:['Cible coût matière : 30 % ou moins.','Food cost target: 30% or less.','هدف تكلفة المواد: 30% أو أقل.'],
st:{in:['Présent','Present','حاضر'],pause:['En pause','On break','استراحة'],out:['Absent','Absent','غائب'],leave:['Congé','On leave','إجازة']},
role:['Poste','Role','الوظيفة'],site:['Site','Site','الموقع'],
clockin:['Pointer mon arrivée','Clock in','تسجيل الحضور'],clockok:['Arrivée pointée à 05:02','Clocked in at 05:02','تم تسجيل الحضور 05:02'],clockout:['Pointer mon départ','Clock out','تسجيل الانصراف'],shift:['Mon poste aujourd’hui','My shift today','نوبتي اليوم'],shifttxt:['05:00 – 13:00 · Fournil','05:00 – 13:00 · Bakehouse','05:00 – 13:00 · المخبز'],
tasks:['Mes tâches','My tasks','مهامي'],
tk:[['Pétrir la pâte à croissants','Mix the croissant dough','عجن عجينة الكرواسون'],['Enfourner le pain au levain','Bake the sourdough','خبز العجين المخمر'],['Contrôler la température du four','Check the oven temperature','فحص حرارة الفرن'],['Nettoyer le poste','Clean the station','تنظيف المكان']],
mypl:['Mon planning','My schedule','جدولي'],mine:['Moi','Me','أنا'],
shM:['Matin','Morning','صباح'],shA:['Après-midi','Afternoon','مساء'],shR:['Repos','Off','راحة'],
paytot:['Masse salariale du mois (plan retenu)','Monthly payroll (chosen plan)','كتلة الرواتب الشهرية (الخطة المعتمدة)'],payratio:['Part des ventes visées : 21 %','Share of target sales: 21%','حصة من المبيعات المستهدفة: 21%'],paynote:['Le détail par personne se fait dans le vrai module de paie, protégé par un droit séparé.','Per-person detail lives in the real payroll module, behind a separate permission.','تفاصيل كل شخص في وحدة الرواتب الحقيقية، بصلاحية منفصلة.'],
lang:['Langue','Language','اللغة'],theme:['Thème','Theme','المظهر'],th_a:['Auto','Auto','تلقائي'],th_l:['Clair','Light','فاتح'],th_d:['Sombre','Dark','داكن'],kit:['Mode cuisine : gros boutons, texte plus grand','Kitchen mode: big buttons, larger text','وضع المطبخ: أزرار كبيرة ونص أكبر'],
logout:['Se déconnecter','Sign out','تسجيل الخروج'],acc_t:['Connecté en tant que','Signed in as','مسجّل باسم'],
open:['Ouvert','Open','مفتوح'],hours:['Horaires','Hours','الساعات'],
locked:['Cet écran n’est pas ouvert à votre rôle.','This screen is not available for your role.','هذه الشاشة غير متاحة لدورك.'],
sites_n:['Les deux sites du projet. Touchez le sélecteur en haut pour changer de site.','The two sites of the project. Use the selector at the top to switch.','موقعا المشروع. استخدم المحدد في الأعلى للتبديل.'],
days:[['Sam','Dim','Lun','Mar','Mer','Jeu','Ven'],['Sat','Sun','Mon','Tue','Wed','Thu','Fri'],['سبت','أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة']],
sar:['SAR','SAR','ر.س'],as:['Voir en tant que','View as','عرض كـ'],me:['Moi','Me','أنا'],quick:['Saisie rapide','Quick entry','إدخال سريع'],q1:['Déclarer une perte','Log waste','تسجيل هدر'],q2:['Compter un stock','Count stock','جرد مخزون'],q3:['Voir le pointage','See clock-in','عرض الحضور'],
bism:['Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux','In the name of Allah, the Most Gracious, the Most Merciful','بسم الله الرحمن الرحيم'],welcome:['Bienvenue chez New Project Management','Welcome to New Project Management','مرحباً بكم في New Project Management'],trio:['Du fournil à la vitrine · Une équipe · Un seul tableau de bord','From bakehouse to shopfront · One team · One dashboard','من المخبز إلى الواجهة · فريق واحد · لوحة واحدة'],
v0:['« Avec la difficulté vient la facilité. »','“With hardship comes ease.”','«مع العسر يسراً»'],vs0:['Sourate Ash-Sharh, 94:5','Surah Ash-Sharh, 94:5','سورة الشرح، 94:5'],vm0:['Chaque étape difficile du lancement nous rapproche de l’ouverture.','Every hard step of the launch brings us closer to opening day.','كل خطوة صعبة في الانطلاق تقرّبنا من يوم الافتتاح.'],
v1:['« Et dis : Seigneur, accrois ma science. »','“And say: My Lord, increase me in knowledge.”','«وقل ربّ زدني علماً»'],vs1:['Sourate Ta-Ha, 20:114','Surah Ta-Ha, 20:114','سورة طه، 20:114'],vm1:['Nous apprenons chaque jour, ensemble, pour bien servir nos clients.','We learn every day, together, to serve our guests well.','نتعلّم كل يوم معاً لنخدم عملاءنا على أفضل وجه.'],
tap:['Toucher pour continuer','Tap to continue','المس للمتابعة'],pick:['Choisis ton profil','Choose your profile','اختر ملفك'],touch:['Touche un visage','Tap a face','المس وجهاً'],g0:['Tous','All','الكل'],vw1:['Roue','Wheel','عجلة'],vw2:['Cartes','Cards','بطاقات'],
hero_o:['{a} en retard · {b} stocks sous le minimum · {c} commande B2B à valider','{a} late · {b} items below minimum · {c} B2B order to approve','{a} متأخرون · {b} أصناف دون الحد · {c} طلب شركات للموافقة'],
alert_t:['Nouveaux signalements du matin','New reports this morning','بلاغات الصباح'],alert_s:['Four à sole n°2 : température instable · Rahim','Deck oven no. 2: unstable temperature · Rahim','فرن رقم 2: حرارة غير مستقرة · رحيم'],alert_u:['1 urgent','1 urgent','1 عاجل'],
late:['Retards du pointage','Late clock-ins','تأخر الحضور'],relaunch:['Relancer tous','Remind all','تذكير الجميع'],reminded:['Rappels envoyés (exemple)','Reminders sent (example)','تم إرسال التذكيرات (مثال)'],all:['Tout voir ›','See all ›','عرض الكل ›']
};
function t(k,v){var a=T[k];if(!a)return k;var s=a[X()];if(v)for(var i in v)s=s.replace('{'+i+'}',v[i]);return s}
function nf(n){return Math.round(n).toLocaleString(LG==='ar'?'ar-SA':'fr-FR').replace(/\u202f|\u00a0/g,' ')}
/* ---------- données fictives ---------- */
var SITES=[{id:'ck',n:['Cuisine centrale','Central kitchen','المطبخ المركزي'],hr:'05:00 – 21:00'},{id:'fl',n:['Flagship','Flagship','المتجر الرئيسي'],hr:'07:00 – 23:00'}];
var ACC=[['ab','Abdelhafid','o',['Partenaire · COO','Partner · COO','شريك · مدير العمليات'],'ck'],['tu','Turki','o',['Partenaire','Partner','شريك'],'ck'],['sa','Salah','o',['Partenaire','Partner','شريك'],'ck'],['om','Chef Omar','m',['Responsable production','Production manager','مسؤول الإنتاج'],'ck'],['sd','Saïd','m',['Responsable flagship','Flagship manager','مسؤول المتجر'],'fl'],['ka','Karim','k',['Boulanger','Baker','خباز'],'ck'],['na','Nadia','k',['Pâtissière','Pastry chef','حلوانية'],'ck'],['sr','Sara','k',['Barista','Barista','باريستا'],'fl']];
var PROD={ck:[['Croissant','Croissant','كرواسون',600,540],['Pain au chocolat','Pain au chocolat','بان أو شوكولا',400,310],['Pain au levain','Sourdough','خبز العجين المخمر',180,180],['Baguette tradition','Traditional baguette','باغيت تقليدي',250,120],['Brioche','Brioche','بريوش',150,60],['Cookies','Cookies','كوكيز',300,0]],
 fl:[['Viennoiseries en vitrine','Pastries on display','معجنات في الواجهة',480,420],['Pâtisseries individuelles','Individual pastries','حلويات فردية',120,90],['Sandwichs du jour','Sandwiches of the day','ساندويتشات اليوم',80,45],['Boissons préparées','Prepared drinks','مشروبات محضّرة',260,170]]};
var STOCK=[['Beurre','Butter','زبدة',12,20,'kg',0],['Lait','Milk','حليب',40,30,'L',0],['Farine T55','Flour T55','دقيق T55',340,200,'kg',1],['Sucre','Sugar','سكر',80,40,'kg',1],['Levure','Yeast','خميرة',6,4,'kg',1],['Œufs','Eggs','بيض',9,15,'pl.',1],['Chocolat noir','Dark chocolate','شوكولا داكنة',45,30,'kg',2],['Gobelets','Cups','أكواب',800,1000,'',3],['Boîtes viennoiserie','Pastry boxes','علب معجنات',350,300,'',3]];
var WASTE=[['Croissant','Croissant','كرواسون',6,'w1'],['Baguette tradition','Traditional baguette','باغيت تقليدي',3,'w2']];
var STAFF=[['Chef Omar',['Responsable production','Production manager','مسؤول الإنتاج'],'ck','in',[1,1,1,1,1,0,1]],['Saïd',['Responsable flagship','Flagship manager','مسؤول المتجر'],'fl','in',[1,1,1,1,0,1,1]],['Karim',['Boulanger','Baker','خباز'],'ck','in',[1,0,1,0,1,1,0]],['Nadia',['Pâtissière','Pastry chef','حلوانية'],'ck','in',[1,1,0,1,0,1,1]],['Rahim',['Tourier','Laminator','عامل العجين المورق'],'ck','pause',[0,1,1,1,0,1,0]],['Sara',['Barista','Barista','باريستا'],'fl','in',[1,0,1,1,1,0,1]],['Mina',['Caissière','Cashier','أمينة صندوق'],'fl','leave',[1,1,0,0,1,1,0]],['Yousef',['Livreur','Driver','سائق توصيل'],'fl','out',[0,1,1,0,1,1,1]]];
var SALES7=[14200,15800,13900,17300,16600,21100,18420];
var TOPS=[['Croissant','Croissant','كرواسون',412],['Pain au levain','Sourdough','خبز العجين المخمر',146],['Café latte','Latte','لاتيه',131],['Pain au chocolat','Pain au chocolat','بان أو شوكولا',118],['Sandwich du jour','Sandwich of the day','ساندويتش اليوم',64]];
var MARG=[['Croissant','Croissant','كرواسون',9,2.3],['Pain au chocolat','Pain au chocolat','بان أو شوكولا',11,3.1],['Pain au levain','Sourdough','خبز العجين المخمر',18,4.2],['Baguette tradition','Traditional baguette','باغيت تقليدي',6,1.2],['Cookie','Cookie','كوكي',10,2.6],['Café latte','Latte','لاتيه',16,3.4],['Sandwich du jour','Sandwich of the day','ساندويتش اليوم',28,9.8],['Box chocolat','Chocolate box','علبة شوكولا',85,31]];
/* ---------- état ---------- */
var S={splash:true,real:null,real_id:null,fab:false,user:null,site:'ck',sel:null,clock:false,tasks:{},ordered:false,closed:false,prod:JSON.parse(JSON.stringify(PROD)),stock:JSON.parse(JSON.stringify(STOCK)),waste:JSON.parse(JSON.stringify(WASTE))};
var IC={home:'<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',prod:'<path d="M7 14a4 4 0 112-7.7A4 4 0 0116 6.3 4 4 0 117 14zM7 14v6h10v-6"/>',stock:'<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>',sales:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',team:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.3"/><path d="M17 14.5c2.4 0 4 1.8 4 4.5"/>',costs:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',set:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',store:'<path d="M3 9l1.5-5h15L21 9M3 9v11h18V9M9 20v-6h6v6"/>',check:'<path d="M5 12l5 5 9-10"/>',moon:'<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>',bell:'<path d="M6 17V11a6 6 0 1112 0v6l1.5 2h-15zM10 21h4"/>',wrench:'<path d="M14.7 6.3a4 4 0 005 5L21 13l-8 8-4-4 8-8zM3 21l4-4"/>',out:'<path d="M10 4H5v16h5M16 8l4 4-4 4M20 12H9"/>'};
function ic(n){var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','ico');s.setAttribute('aria-hidden','true');s.innerHTML=IC[n]||'';return s}
var MODS=[{k:'home',ic:'home',l:'m_home',r:'omk',subs:[['day','s_day']]},{k:'prod',ic:'prod',l:'m_prod',r:'omk',subs:[['day','s_day'],['waste','s_waste']]},{k:'stock',ic:'stock',l:'m_stock',r:'om',subs:[['inv','s_inv'],['ord','s_ord']]},{k:'sales',ic:'sales',l:'m_sales',r:'o',subs:[['day','s_day'],['week','s_week']]},{k:'team',ic:'team',l:'m_team',r:'omk',subs:[['staff','s_staff'],['att','s_att'],['plan','s_plan'],['pay','s_pay']]},{k:'costs',ic:'costs',l:'m_costs',r:'o',subs:[['margins','m_costs']]},{k:'set',ic:'set',l:'m_set',r:'omk',subs:[['disp','s_disp'],['shops','s_shops'],['acc','s_acc']]}];
function role(){return S.user?S.user[2]:null}
function allowed(m){return m.r.indexOf(role())>=0}
function subsFor(m){var r=role();return m.subs.filter(function(s){return !(m.k==='team'&&s[0]==='pay'&&r!=='o')&&!(m.k==='team'&&s[0]==='att'&&r==='k')})}
function route(){var p=(location.hash||'').replace(/^#\/?/,'').split('-');var m=MODS.filter(function(x){return x.k===p[0]})[0]||MODS[0];var subs=subsFor(m);var sc=subs.filter(function(x){return x[0]===p[1]})[0]||subs[0];return{m:m,s:sc[0]}}
function go(m,s){location.hash='#'+m+(s?'-'+s:'')}
function toast(msg){var o=$('.toast');if(o)o.remove();var e=h('div',{class:'toast',role:'status',text:msg});document.body.appendChild(e);setTimeout(function(){e.remove()},2600)}
function site(){return SITES.filter(function(x){return x.id===S.site})[0]}
function pct(a,b){return b?Math.round(a/b*100):0}
function nm(a){return a[X()]}
/* ---------- composants ---------- */
function bar(v,max,cls){return h('div',{class:'bar '+(cls||'')},h('i',{style:'width:'+Math.min(100,pct(v,max))+'%'}))}
function pill(c,tx){return h('span',{class:'pill p-'+c,text:tx})}
function fig(l,v,sub,cls){return h('div',{class:'fig'},h('span',{text:l}),h('b',{text:v}),sub?h('small',{class:cls||'',text:sub}):null)}
function qty(v,min,max,step,on){var out=h('output',{text:String(v)});var cur=v;function set(n){cur=Math.max(min,Math.min(max,n));out.textContent=String(cur);on(cur)}
return h('div',{class:'qty'},h('button',{type:'button','aria-label':'−',onclick:function(){set(cur-step)},text:'−'}),out,h('button',{type:'button','aria-label':'+',onclick:function(){set(cur+step)},text:'+'}))}
function tabs(m,cur){var subs=subsFor(m);if(subs.length<2)return null;return h('div',{class:'tabs'},subs.map(function(s){return h('a',{href:'#'+m.k+'-'+s[0],class:s[0]===cur?'on':'',text:t(s[1])})}))}
function head(title,sub){return h('div',{class:'hd'},h('h1',{text:title}),sub?h('p',{text:sub}):null)}
/* ---------- écrans ---------- */
function prodDone(){var a=S.prod[S.site];return[a.reduce(function(x,r){return x+r[4]},0),a.reduce(function(x,r){return x+r[3]},0)]}
function screenHome(){var r=role(),hr=new Date().getHours(),g=hr<12?'hi1':hr<18?'hi2':'hi3',d=prodDone(),pp=pct(d[0],d[1]),n=S.clock||r!=='k'?17:16,sales=SALES7[6],tgt=23700;
var c=h('div',{});var msg=r==='o'?t('sum_o',{p:pct(sales,tgt),n:17}):r==='m'?t('sum_m',{p:pp,n:site().id==='ck'?9:8}):t('sum_k');
var hl=r==='o'?t('hero_o',{a:2,b:lowN(),c:1}):msg;
c.appendChild(h('div',{class:'hero'},h('img',{class:'hl',src:'../../mark.png',alt:''}),h('small',{text:'NEW PROJECT BAKERY · '+nm(site().n).toUpperCase()}),h('h1',{text:t(g)+', '+S.user[1]}),h('em',{text:S.user[3][X()]}),h('p',{text:hl}),h('i',{class:'grad'})));
if(r!=='k'){c.appendChild(h('a',{class:'alr',href:'#team-att'},ic('wrench'),h('div',{},h('b',{text:t('alert_t')+' · ⚠ '+t('alert_u')}),h('small',{text:t('alert_s')})),h('span',{text:'›'})));
 c.appendChild(h('div',{class:'card',style:'margin-bottom:14px'},h('div',{class:'cth'},h('h3',{text:t('late')}),h('a',{class:'btn sm',href:'#team-att',text:t('all')})),h('div',{class:'chp'},['Rahim','Yousef'].map(function(n){return h('span',{class:'lt'},ic('bell'),n,h('b',{text:n==='Rahim'?'12':'25'}))}),h('button',{class:'btn pri sm',type:'button',onclick:function(){toast(t('reminded'))},text:t('relaunch')}))))}
if(r==='k')return c.appendChild(kitchenHome())&&c;
var avg=SALES7.slice(0,6).reduce(function(a,b){return a+b},0)/6,diff=Math.round((sales/avg-1)*100);
if(r==='o')c.appendChild(h('div',{class:'grid g4'},fig(t('k_sales'),nf(sales)+' '+t('sar'),(diff>=0?'▲ +':'▼ ')+diff+' % '+t('vs'),diff>=0?'up':'dn'),fig(t('k_target'),nf(tgt)+' '+t('sar'),pct(sales,tgt)+' %'),fig(t('k_margin'),'61 %','▲ +2 pts','up'),fig(t('k_team'),'17 / 22',null)));
else c.appendChild(h('div',{class:'grid g4'},fig(t('k_prod'),pp+' %',d[0]+' / '+d[1]),fig(t('k_team'),site().id==='ck'?'9 / 11':'8 / 11',null),fig(t('k_waste'),String(S.waste.reduce(function(a,w){return a+w[3]},0)),'pcs')));
var cols=h('div',{class:'grid g2',style:'margin-top:14px'});
cols.appendChild(h('div',{class:'card'},h('h3',{text:t('todo')}),h('div',{class:'list todo'},[['td1','stock-ord'],['td2','team-att'],['td3','sales-day']].filter(function(x){return r==='o'||x[1]!=='sales-day'}).map(function(x){return h('a',{href:'#'+x[1]},h('span',{text:t(x[0])}),h('span',{text:'›'}))}))));
if(r==='o'){var max=Math.max.apply(null,SALES7);cols.appendChild(h('div',{class:'card'},h('h3',{text:t('wk')}),h('div',{class:'bars'},SALES7.map(function(v,i){return h('div',{class:i===6?'on':''},h('i',{style:'height:'+Math.round(v/max*100)+'%'}),h('span',{text:T.days[X()][i]}))}))))}
else cols.appendChild(prodCard());
c.appendChild(cols);if(r==='o')c.appendChild(h('div',{style:'margin-top:14px'},prodCard()));return c}
function prodCard(){var d=prodDone();return h('div',{class:'card'},h('h3',{text:t('prodnow')+' · '+nm(site().n)}),h('div',{class:'item'},h('span',{text:d[0]+' / '+d[1]+' ('+pct(d[0],d[1])+' %)'}),h('a',{href:'#prod-day',class:'pill p-n',text:'›'}),bar(d[0],d[1],pct(d[0],d[1])>=90?'ok':'')))}
function kitchenHome(){var w=h('div',{class:'grid'});
w.appendChild(h('div',{class:'card'},h('h3',{text:t('shift')}),h('p',{style:'margin:0 0 12px',text:t('shifttxt')}),h('button',{class:'btn pri big',type:'button',onclick:function(){S.clock=!S.clock;toast(S.clock?t('clockok'):t('clockout'));render()},text:S.clock?t('clockok'):t('clockin')})));
w.appendChild(tasksCard());return w}
function tasksCard(){return h('div',{class:'card'},h('h3',{text:t('tasks')}),h('div',{class:'list'},T.tk.map(function(q,i){var on=!!S.tasks[i];return h('label',{class:'row',style:'cursor:pointer'},h('span',{},h('input',{type:'checkbox',checked:on,style:'width:22px;height:22px;margin-inline-end:10px;vertical-align:middle',onchange:function(e){S.tasks[i]=e.target.checked}}),q[X()]))})))}
function screenProd(s){var c=h('div',{});c.appendChild(head(t('m_prod'),nm(site().n)));c.appendChild(tabs(MODS[1],s));
if(s==='waste'){var card=h('div',{class:'card'},h('h3',{text:t('wasteadd')}),h('div',{class:'seg',role:'group'},['w1','w2','w3'].map(function(k){return h('button',{type:'button','aria-pressed':'false',text:t(k),onclick:function(){S.waste.push(['Croissant','Croissant','كرواسون',1,k]);toast(t('wadd'));render()}})})));
c.appendChild(card);c.appendChild(h('div',{class:'card',style:'margin-top:14px'},h('h3',{text:t('wlog')}),h('div',{class:'list'},S.waste.map(function(w){return h('div',{class:'row'},h('b',{text:nm(w)}),h('span',{class:'s',text:w[3]+' · '+t(w[4])}))}))));return c}
var list=h('div',{class:'list'});S.prod[S.site].forEach(function(p,i){var full=p[4]>=p[3];list.appendChild(h('div',{class:'item'},h('div',{},h('b',{text:nm(p)}),h('div',{class:'s',text:p[4]+' / '+p[3]+' '+t('done')+' · '+t('pl')+' '+p[3]})),qty(p[4],0,p[3]*2,10,function(v){p[4]=v;var it=this;render(true)}),bar(p[4],p[3],full?'ok':'')))});
c.appendChild(list);c.appendChild(h('div',{style:'margin-top:14px'},h('button',{class:'btn pri big',type:'button',disabled:S.closed,onclick:function(){S.closed=true;toast(t('closed'));render()},text:S.closed?t('closed'):t('closeday')})));return c}
function screenStock(s){var c=h('div',{});c.appendChild(head(t('m_stock'),nm(site().n)));c.appendChild(tabs(MODS[2],s));
if(s==='ord'){var low=S.stock.filter(function(q){return q[3]<q[4]});if(!low.length||S.ordered){c.appendChild(h('div',{class:'card'},h('p',{text:t('allok')})));return c}
[0,1,2,3].forEach(function(ct){var it=low.filter(function(q){return q[6]===ct});if(!it.length)return;c.appendChild(h('div',{class:'card',style:'margin-bottom:12px'},h('h3',{text:t('cat'+ct)}),h('div',{class:'list'},it.map(function(q){return h('div',{class:'row'},h('b',{text:nm(q)}),h('span',{class:'s',text:(q[4]*2-q[3])+' '+q[5]}))}))))});
c.appendChild(h('button',{class:'btn pri big',type:'button',onclick:function(){S.ordered=true;toast(t('ordok'));render()},text:t('mkord')}));return c}
var list=h('div',{class:'list'});S.stock.forEach(function(q){var low=q[3]<q[4];list.appendChild(h('div',{class:'item'},h('div',{},h('b',{text:nm(q)}),h('div',{class:'s',text:q[3]+' '+q[5]+' · '+t('min')+' '+q[4]})),qty(q[3],0,9999,q[5]==='kg'||q[5]==='L'?1:50,function(v){q[3]=v;render(true)}),bar(q[3],Math.max(q[3],q[4])*1.2,low?'bad':'ok'),null))});c.appendChild(list);return c}
function screenSales(s){var c=h('div',{});c.appendChild(head(t('m_sales'),null));c.appendChild(tabs(MODS[3],s));
if(s==='week'){var max=Math.max.apply(null,SALES7);c.appendChild(h('div',{class:'card'},h('h3',{text:t('wk')}),h('div',{class:'bars'},SALES7.map(function(v,i){return h('div',{class:i===6?'on':''},h('i',{style:'height:'+Math.round(v/max*100)+'%'}),h('span',{text:T.days[X()][i]}))}))));return c}
c.appendChild(h('div',{class:'grid g4'},fig(t('k_sales'),nf(18420)+' '+t('sar'),pct(18420,23700)+' % / '+nf(23700)),fig(t('k_margin'),'61 %',null),fig(t('k_target'),nf(23700),null)));
var ch=[['ch_shop',9800],['ch_del',3900],['ch_b2b',4720]];c.appendChild(h('div',{class:'grid g2',style:'margin-top:14px'},h('div',{class:'card'},h('h3',{text:t('chan')}),h('div',{class:'list'},ch.map(function(x){return h('div',{class:'item'},h('b',{text:t(x[0])}),h('span',{text:nf(x[1])+' '+t('sar')}),bar(x[1],10000))}))),h('div',{class:'card'},h('h3',{text:t('top')}),h('div',{class:'tw'},h('table',{},h('tbody',{},TOPS.map(function(p){return h('tr',{},h('td',{text:nm(p)}),h('td',{class:'n',text:p[3]}))})))))));return c}
function screenTeam(s){var c=h('div',{});c.appendChild(head(t('m_team'),'22 · '+nm(site().n)));c.appendChild(tabs(MODS[4],s));var r=role();
if(s==='staff'||s==='att'){c.appendChild(h('div',{class:'list'},STAFF.map(function(p){return h('div',{class:'row'},h('div',{},h('b',{text:p[0]}),h('div',{class:'s',text:p[1][X()]+' · '+nm(SITES.filter(function(x){return x.id===p[2]})[0].n)})),pill(p[3]==='in'?'ok':p[3]==='pause'?'warn':p[3]==='leave'?'n':'bad',T.st[p[3]][X()]))})));return c}
if(s==='plan'){var rows=r==='k'?STAFF.filter(function(p){return p[0]===S.user[1]}):STAFF;var d=T.days[X()];
var hr=h('tr',{},h('th',{text:''}));d.forEach(function(x){hr.appendChild(h('th',{class:'n',text:x}))});
var tb=h('tbody',{});rows.forEach(function(p){var tr=h('tr',{},h('td',{text:r==='k'?t('mine'):p[0]}));p[4].forEach(function(v,i){var k=v?((i+p[0].length)%2?'A':'M'):'R';tr.appendChild(h('td',{class:'sh'},h('span',{class:'s'+k,text:k==='M'?t('shM').charAt(0):k==='A'?t('shA').charAt(0):'–'})))});tb.appendChild(tr)});
c.appendChild(h('div',{class:'card'},h('div',{class:'tw'},h('table',{class:'plan'},h('thead',{},hr),tb)),h('p',{style:'margin:10px 0 0;color:var(--mute);font-size:.82rem',text:t('shM')+' 05:00 – 13:00 · '+t('shA')+' 13:00 – 21:00'})));return c}
c.appendChild(h('div',{class:'grid g2'},h('div',{class:'card'},h('h3',{text:t('paytot')}),h('div',{class:'fig',style:'border:0;padding:0'},h('b',{text:nf(149567)+' '+t('sar')}),h('small',{text:t('payratio')}))),h('div',{class:'card'},h('p',{style:'margin:0;color:var(--mute)',text:t('paynote')}))));return c}
function screenCosts(){var c=h('div',{});c.appendChild(head(t('m_costs'),t('costnote')));
c.appendChild(h('div',{class:'card'},h('div',{class:'tw'},h('table',{},h('thead',{},h('tr',{},[t('pname'),t('pprice'),t('pcost'),t('pmar'),t('pfc')].map(function(x,i){return h('th',{class:i?'n':'',text:x})}))),h('tbody',{},MARG.map(function(p){var fc=Math.round(p[4]/p[3]*100);return h('tr',{},h('td',{text:nm(p)}),h('td',{class:'n',text:p[3].toFixed(1)}),h('td',{class:'n',text:p[4].toFixed(1)}),h('td',{class:'n',text:(p[3]-p[4]).toFixed(1)}),h('td',{class:'n'},pill(fc<=30?'ok':fc<=35?'warn':'bad',fc+' %')))}))))));return c}
function screenSet(s){var c=h('div',{});c.appendChild(head(t('m_set'),null));c.appendChild(tabs(MODS[6],s));
if(s==='disp'){var th=LS.g('npb_mth')||'a';c.appendChild(h('div',{class:'card'},h('div',{class:'field'},h('b',{text:t('lang')}),h('div',{class:'seg'},[['fr','Français'],['en','English'],['ar','العربية']].map(function(l){return h('button',{type:'button','aria-pressed':String(LG===l[0]),text:l[1],onclick:function(){LG=l[0];LS.s('npb_lg',LG);render()}})}))),
h('div',{class:'field'},h('b',{text:t('theme')}),h('div',{class:'seg'},[['a','th_a'],['l','th_l'],['d','th_d']].map(function(x){return h('button',{type:'button','aria-pressed':String(th===x[0]),text:t(x[1]),onclick:function(){LS.s('npb_mth',x[0]);applyTheme();render()}})}))),
h('div',{class:'field'},h('b',{text:t('kit')}),h('div',{class:'seg'},[[0,'OFF'],[1,'ON']].map(function(x){var on=document.documentElement.classList.contains('kitchen');return h('button',{type:'button','aria-pressed':String(on===!!x[0]),text:x[1],onclick:function(){document.documentElement.classList.toggle('kitchen',!!x[0]);LS.s('npb_mk',x[0]?'1':'0');render()}})})))));return c}
if(s==='shops'){c.appendChild(h('p',{style:'color:var(--mute)',text:t('sites_n')}));c.appendChild(h('div',{class:'list'},SITES.map(function(x){return h('div',{class:'row'},h('div',{},h('b',{text:nm(x.n)}),h('div',{class:'s',text:t('hours')+' '+x.hr})),pill('ok',t('open')))})));return c}
c.appendChild(h('div',{class:'card'},h('p',{style:'margin:0 0 4px;color:var(--mute)',text:t('acc_t')}),h('h3',{text:S.user[1]+' · '+S.user[3][X()]}),h('div',{style:'margin-top:14px'},h('button',{class:'btn',type:'button',onclick:logout,text:t('logout')}))));return c}
/* ---------- coque ---------- */
function applyTheme(){var th=LS.g('npb_mth')||'a',r=document.documentElement;if(th==='a')r.removeAttribute('data-theme');else r.setAttribute('data-theme',th==='d'?'dark':'light');r.classList.toggle('kitchen',LS.g('npb_mk')==='1')}
function logout(){S.user=null;S.sel=null;S.splash=true;render()}
function lowN(){return S.stock.filter(function(q){return q[3]<q[4]}).length}
function badge(k){var n=k==='stock'?lowN():k==='prod'?(S.closed?0:2):k==='team'?2:0;return n?h('b',{class:'bdg',text:String(n)}):null}
function clk(){var d=new Date();return d.toLocaleTimeString(LG==='ar'?'ar-SA':'fr-FR',{hour:'2-digit',minute:'2-digit'})}
function utilBar(){
 var th=LS.g('npb_mth')||'a';
 var sel=null;
 if(S.real==='o'){sel=h('select',{class:'who','aria-label':t('as'),onchange:function(e){var a=ACC.filter(function(z){return z[0]===e.target.value})[0];S.user=a;S.site=a[4];go('home','day');render()}},ACC.map(function(a){return h('option',{value:a[0],selected:a[0]===S.user[0]},(a[0]===S.real_id?t('me')+' (':'')+a[1]+(a[0]===S.real_id?')':''))}))}
 return h('div',{class:'ut'},
  h('div',{class:'clk'},h('b',{id:'clk',text:clk()}),h('small',{text:new Date().toLocaleDateString(LG==='ar'?'ar-SA':LG==='en'?'en-GB':'fr-FR',{weekday:'short',day:'numeric',month:'short'})})),
  h('div',{class:'seg sm'},[['fr','FR'],['en','EN'],['ar','عربي']].map(function(l){return h('button',{type:'button','aria-pressed':String(LG===l[0]),text:l[1],onclick:function(){LG=l[0];LS.s('npb_lg',LG);render()}})})),
  h('button',{class:'ib',type:'button','aria-label':t('theme'),onclick:function(){LS.s('npb_mth',th==='d'?'l':'d');applyTheme();render()}},ic('moon')),
  h('button',{class:'ib',type:'button','aria-label':'Notifications',onclick:function(){go('home','day')}},ic('bell'),h('b',{class:'bdg',text:String(lowN()+3)})),
  sel,
  h('button',{class:'ib out',type:'button','aria-label':t('logout'),onclick:logout},ic('out')))}
function fab(){var wrap=h('div',{});wrap.appendChild(h('button',{class:'fab',type:'button','aria-label':'+','aria-expanded':String(!!S.fab),onclick:function(){S.fab=!S.fab;render(true)},text:S.fab?'×':'+'}));
 if(S.fab){var acts=[['q1','prod','waste'],['q2','stock','inv'],['q3','team','att']];wrap.appendChild(h('div',{class:'sheet',role:'dialog'},h('h3',{text:t('quick')}),acts.map(function(a){return h('a',{class:'row',href:'#'+a[1]+'-'+a[2],onclick:function(){S.fab=false}},h('b',{text:t(a[0])}),h('span',{text:'›'}))})))}
 return wrap}
function shell(){var rt=route(),m=rt.m,mods=MODS.filter(allowed);
if(!allowed(m)){go(mods[0].k);return h('div')}
var body;if(m.k==='home')body=screenHome();else if(m.k==='prod')body=screenProd(rt.s);else if(m.k==='stock')body=screenStock(rt.s);else if(m.k==='sales')body=screenSales(rt.s);else if(m.k==='team')body=screenTeam(rt.s);else if(m.k==='costs')body=screenCosts();else body=screenSet(rt.s);
var sh=site(),many=role()!=='k';
var top=h('header',{class:'tp'},
 h('div',{class:'tp1'},h('div',{class:'bk'},h('img',{src:'../../mark.png',alt:''}),h('b',{text:t('brand')})),
  h('button',{class:'shopb dk',type:'button',disabled:!many,onclick:function(){S.site=S.site==='ck'?'fl':'ck';render()}},ic('store'),h('span',{},h('b',{text:nm(sh.n)}),h('small',{},h('i',{class:'dot'}),t('open')+' · '+sh.hr))),
  utilBar()),
 h('nav',{class:'tabs2'},mods.map(function(x){var subs=subsFor(x);return h('a',{href:'#'+x.k+'-'+(subs[0]?subs[0][0]:''),class:x.k===m.k?'on':''},ic(x.ic),h('span',{text:t(x.l)}),badge(x.k))})));
var bot=h('nav',{class:'bot'},mods.slice(0,5).map(function(x){return h('a',{href:'#'+x.k+'-'+(subsFor(x)[0]||[''])[0],class:x.k===m.k?'on':''},ic(x.ic),h('span',{text:t(x.l)}),badge(x.k))}));
return h('div',{class:'shell2'},top,h('div',{class:'demo',text:t('demo')}),h('main',{},many?h('button',{class:'shopb mb',type:'button',onclick:function(){S.site=S.site==='ck'?'fl':'ck';render()}},ic('store'),h('span',{},h('b',{text:nm(sh.n)}),h('small',{},h('i',{class:'dot'}),t('open')+' · '+sh.hr))):null,body),fab(),bot)}
var AR=[0,0,0,0,0,0,0,0];
function avatar(a,cls){return h('i',{class:'av '+(cls||''),'data-r':a[2],text:a[1].replace(/^Chef /,'').charAt(0)})}
function splash(){var p=h('div',{class:'sp',role:'button',tabindex:'0',onclick:function(){S.splash=false;render()},onkeydown:function(e){if(e.key==='Enter'||e.key===' '){S.splash=false;render()}}},
 h('div',{class:'spl'},[['fr','FR'],['en','EN'],['ar','عربي']].map(function(l){return h('button',{type:'button','aria-pressed':String(LG===l[0]),text:l[1],onclick:function(e){e.stopPropagation();LG=l[0];LS.s('npb_lg',LG);render()}})})),
 h('div',{class:'ar1',lang:'ar',dir:'rtl',text:'بسم الله الرحمن الرحيم'}),h('p',{class:'tr1',text:t('bism')}),
 h('img',{class:'splogo',src:'../../logo-dark.png',alt:'New Project Bakery & Cafe'}),
 h('h1',{text:t('welcome')}),h('p',{class:'trio',text:t('trio')}),
 h('div',{class:'vs'},[0,1].map(function(i){return h('div',{class:'vc'},h('div',{class:'va',lang:'ar',dir:'rtl',text:i?'وَقُل رَّبِّ زِدْنِي عِلْمًا':'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا'}),h('p',{text:t('v'+i)}),h('small',{text:t('vs'+i)}),h('em',{text:t('vm'+i)}))})),
 h('div',{class:'tap',text:t('tap')}));return p}
function login(){
 if(S.splash)return splash();
 var tabF=S.tab||'all';var groups=[['all','g0'],['o','g1'],['m','g2'],['k','g3']];
 var cur=ACC.filter(function(a){return a[0]===S.sel})[0];
 var view=S.view||'wheel';
 var core=null;
 if(view==='wheel'){var n=ACC.length;core=h('div',{class:'wh'},ACC.map(function(a,i){var ang=(-90+i*360/n)*Math.PI/180,xx=50+41*Math.cos(ang),yy=50+41*Math.sin(ang);var dim=tabF!=='all'&&a[2]!==tabF;return h('button',{type:'button',class:'wa'+(S.sel===a[0]?' on':'')+(dim?' dim':''),style:'left:'+xx.toFixed(2)+'%;top:'+yy.toFixed(2)+'%','aria-label':a[1]+', '+a[3][X()],onclick:function(){S.sel=a[0];render()}},avatar(a),h('span',{text:a[1]}),h('small',{text:a[3][X()]}))}),
  h('div',{class:'hub'},cur?[avatar(cur,'big'),h('h2',{text:cur[1]}),h('p',{text:cur[3][X()]}),h('button',{class:'btn pri',type:'button',onclick:function(){S.user=cur;S.real=cur[2];S.real_id=cur[0];S.site=cur[4];S.fab=false;location.hash='#home-day';render()},text:t('le')})]:[h('b',{class:'hub1',text:'NEW PROJECT'}),h('h2',{text:t('pick')}),h('p',{text:t('touch')})]))}
 else core=h('div',{class:'cards'},ACC.filter(function(a){return tabF==='all'||a[2]===tabF}).map(function(a){return h('button',{type:'button',class:'pc'+(S.sel===a[0]?' on':''),onclick:function(){S.sel=a[0];render()}},avatar(a,'big'),h('b',{text:a[1]}),h('em',{text:a[3][X()]}))}));
 var enter=(view==='cards'&&cur)?h('button',{class:'btn pri big',type:'button',style:'max-width:360px;margin:16px auto 0',onclick:function(){S.user=cur;S.real=cur[2];S.real_id=cur[0];S.site=cur[4];location.hash='#home-day';render()},text:t('le')+' · '+cur[1]}):null;
 return h('div',{class:'lg2'},
  h('a',{class:'bk2',href:'../../',text:t('back')}),
  h('div',{class:'lgh'},h('img',{src:'../../logo-dark.png',alt:'New Project'}),
   h('div',{class:'seg sm'},[['fr','FR'],['en','EN'],['ar','عربي']].map(function(l){return h('button',{type:'button','aria-pressed':String(LG===l[0]),text:l[1],onclick:function(){LG=l[0];LS.s('npb_lg',LG);render()}})}))),
  h('div',{class:'chips'},groups.map(function(g){return h('button',{type:'button',class:'chip'+(tabF===g[0]?' on':''),text:t(g[1]),onclick:function(){S.tab=g[0];render()}})})),
  h('div',{class:'chips vw'},[['wheel','vw1'],['cards','vw2']].map(function(v){return h('button',{type:'button',class:'chip'+(view===v[0]?' on':''),text:t(v[1]),onclick:function(){S.view=v[0];render()}})})),
  core,enter,
  h('p',{class:'dm',text:t('lh')}))}
setInterval(function(){var e=document.getElementById('clk');if(e)e.textContent=clk()},20000);
var firstRender=true;
function render(keep){var y=window.scrollY;document.documentElement.lang=LG;document.documentElement.dir=LG==='ar'?'rtl':'ltr';applyTheme();var a=$('#app');a.innerHTML='';a.appendChild(S.user?shell():login());document.title=t('brand')+' · '+(S.user?S.user[1]:'')+(S.user?'':'New Project Bakery');if(keep)window.scrollTo(0,y)}
window.addEventListener('hashchange',function(){if(S.user)render()});
render();
})();
