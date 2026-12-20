(function(){
var GC=12,GK=10,PK=5.45,LOSS=.03,VAT=1.15,COM=.18;
var KC=245,KK=390,D=30,M='c';
var NM=['Discovery','Élégance','Signature','Prestige','Grand Prestige'];
var SZ=[9,12,16,25,36],ACC=[5,5.5,6,8,10];
var PC=[89,119,149,219,299],PKR=[109,139,179,259,369],PM=PC.map(function(v,i){return Math.round((v+PKR[i])/2)});
var SC=[10,30,50];
var MK=[['m1',3.6],['m2',3.7],['m3',10],['m4',13.5]];
var T={
fr:{h:'Scénario de vente avant le Ramadan',l:'Quelques chiffres pour se faire une idée de ce qu’on peut vendre et récupérer. Ce n’est pas un business plan : ce sont des hypothèses de travail, à confirmer.',
seg:['Les Carrés','Les Créations','Mixte'],p1:'Prix d’achat des Carrés au kilo',p2:'Prix d’achat des Créations au kilo',d:'Jours de vente avant le Ramadan',u:'SAR',
hs:{c:'Carrés : pièces de 12 g, chocolat fourré',k:'Créations : pièces de 10 g, recettes variées',m:'Mixte : moitié Carrés, moitié Créations'},
cols:['Coffret','Pièces','Prix TTC','Par pièce','Coût direct','Marge directe','Marge via application'],
h2:'Ce qu’on peut vendre : coffret Signature (16 pièces)',rows:['Coffrets par jour','Coffrets sur la période','Chocolat nécessaire (kg)','Chiffre d’affaires TTC','Coûts directs','Marge brute, vente directe','Marge brute, tout via les applications'],sc:['Prudent','Intermédiaire','Ambitieux'],
s:['En bref : coffret Signature de 16 pièces','Achat','Prix de vente','Marge brute','Ventes par jour','Bénéfice espéré','le kilo','coût direct d’un coffret','TTC, soit','la pièce','vente directe','via les applications','coffrets, scénario intermédiaire','sur','jours','Avant marketing, livraison, loyer et salaires.','et'],
h3:'Repères du marché : prix par pièce, TTC',ml:{m1:'Chocolatier de la région, grand coffret de 108 pièces',m2:'Marque de boulangerie, coffret de 16 pièces',m3:'Chocolatier traditionnel, vente directe',m4:'Marque internationale de luxe, 20 pièces',o1:'Nous, Carrés (16 pièces)',o2:'Nous, Créations (16 pièces)'},
mn:'Les marques à 3 ou 4 SAR la pièce sont hors de portée : notre coût d’achat est déjà proche de leur prix de vente. Nous nous plaçons au niveau des chocolatiers traditionnels, sans concurrencer les petites marques.',
n:'Hypothèses : prix d’achat et poids des pièces issus des catalogues du fournisseur (Carrés 12 g, Créations 10 g). Packaging 5,45 SAR plus accessoires de 5 à 10 SAR selon le coffret, pertes de chocolat 3 %, TVA 15 %. Les applications de livraison prennent 18 % du prix HT. Les prix de vente sont des propositions à valider. Les prix d’achat restent à confirmer (HT ou TTC, remises par volume, présence de Valrhona). La marge doit encore couvrir le marketing, la livraison client, le loyer, les salaires et les frais de paiement.'},
en:{h:'Sales scenario before Ramadan',l:'A few figures to get an idea of what we can sell and recover. This is not a business plan: these are working assumptions to confirm.',
seg:['Squares','Creations','Mixed'],p1:'Squares purchase price per kilo',p2:'Creations purchase price per kilo',d:'Selling days before Ramadan',u:'SAR',
hs:{c:'Squares: 12 g filled chocolates',k:'Creations: 10 g pieces, varied recipes',m:'Mixed: half Squares, half Creations'},
cols:['Box','Pieces','Price incl. VAT','Per piece','Direct cost','Direct margin','Margin via app'],
h2:'What we can sell: Signature box (16 pieces)',rows:['Boxes per day','Boxes over the period','Chocolate needed (kg)','Sales incl. VAT','Direct costs','Gross margin, direct sales','Gross margin, everything via apps'],sc:['Cautious','Middle','Ambitious'],
s:['In short: Signature box of 16 pieces','Purchase','Selling price','Gross margin','Sales per day','Expected profit','per kilo','direct cost of one box','incl. VAT, i.e.','per piece','direct sales','via apps','boxes, middle scenario','over','days','Before marketing, delivery, rent and salaries.','and'],
h3:'Market reference: price per piece, incl. VAT',ml:{m1:'Regional chocolatier, large 108-piece box',m2:'Bakery brand, 16-piece box',m3:'Traditional chocolatier, direct sales',m4:'International luxury brand, 20 pieces',o1:'Us, Squares (16 pieces)',o2:'Us, Creations (16 pieces)'},
mn:'Brands at SAR 3 or 4 per piece are out of reach: our purchase cost is already close to their selling price. We position ourselves at the level of traditional chocolatiers, without competing with the small brands.',
n:'Assumptions: purchase prices and piece weights come from the supplier’s catalogues (Squares 12 g, Creations 10 g). Packaging SAR 5.45 plus SAR 5 to 10 of accessories depending on the box, 3% chocolate loss, 15% VAT. Delivery apps take 18% of the price excl. VAT. Selling prices are proposals to validate. Purchase prices still need confirming (excl. or incl. VAT, volume discounts, use of Valrhona). The margin still has to cover marketing, customer delivery, rent, salaries and payment fees.'},
ar:{h:'سيناريو المبيعات قبل رمضان',l:'بعض الأرقام لتكوين فكرة عمّا يمكن بيعه واسترداده. هذه ليست خطة عمل، بل فرضيات عمل تحتاج إلى تأكيد.',
seg:['المربعات','الإبداعات','مزيج'],p1:'سعر شراء المربعات للكيلو',p2:'سعر شراء الإبداعات للكيلو',d:'أيام البيع قبل رمضان',u:'ريال',
hs:{c:'المربعات: شوكولاتة محشوة بوزن 12 غ',k:'الإبداعات: قطع بوزن 10 غ بوصفات متنوعة',m:'مزيج: نصف مربعات ونصف إبداعات'},
cols:['العلبة','القطع','السعر شامل الضريبة','للقطعة','التكلفة المباشرة','الهامش المباشر','الهامش عبر التطبيقات'],
h2:'ما يمكن بيعه: علبة سيغنتشر (16 قطعة)',rows:['العلب في اليوم','العلب خلال الفترة','الشوكولاتة المطلوبة (كغ)','المبيعات شاملة الضريبة','التكاليف المباشرة','الهامش الإجمالي، بيع مباشر','الهامش الإجمالي، كله عبر التطبيقات'],sc:['متحفّظ','متوسط','طموح'],
s:['باختصار: علبة سيغنتشر 16 قطعة','الشراء','سعر البيع','الهامش الإجمالي','المبيعات اليومية','الربح المتوقع','للكيلو','التكلفة المباشرة للعلبة','شامل الضريبة، أي','للقطعة','بيع مباشر','عبر التطبيقات','علبة، السيناريو المتوسط','خلال','يوماً','قبل التسويق والتوصيل والإيجار والرواتب.','و'],
h3:'مرجع السوق: سعر القطعة شامل الضريبة',ml:{m1:'صانع شوكولاتة محلي، علبة كبيرة 108 قطعة',m2:'علامة مخبز، علبة 16 قطعة',m3:'صانع شوكولاتة تقليدي، بيع مباشر',m4:'علامة عالمية فاخرة، 20 قطعة',o1:'نحن، المربعات (16 قطعة)',o2:'نحن، الإبداعات (16 قطعة)'},
mn:'العلامات التي تبيع القطعة بـ 3 أو 4 ريال بعيدة المنال: تكلفة شرائنا قريبة أصلاً من سعر بيعها. نضع أنفسنا في مستوى صانعي الشوكولاتة التقليديين دون منافسة العلامات الصغيرة.',
n:'الفرضيات: أسعار الشراء وأوزان القطع من كتالوجات المورّد (المربعات 12 غ، الإبداعات 10 غ). التغليف 5.45 ريال وإكسسوارات من 5 إلى 10 ريال حسب العلبة، هدر الشوكولاتة 3%، ضريبة القيمة المضافة 15%. تأخذ تطبيقات التوصيل 18% من السعر دون ضريبة. أسعار البيع مقترحات تحتاج إلى اعتماد. أسعار الشراء تحتاج إلى تأكيد (دون ضريبة أو شاملة، خصومات الكمية، استخدام فالرونا). يجب أن يغطي الهامش أيضاً التسويق وتوصيل العملاء والإيجار والرواتب ورسوم الدفع.'}};
function lg(){try{return (typeof LG!=='undefined'&&T[LG])?LG:'fr'}catch(e){return 'fr'}}
function num(n,dec){var s=(dec?n.toFixed(dec):String(Math.round(n)));var p=s.split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');return '<bdi>'+(lg()==='en'?p.join('.').replace(/\u00a0/g,','):p.join(lg()==='ar'?'.':','))+'</bdi>'}
function pr(i){return M==='c'?PC[i]:M==='k'?PKR[i]:PM[i]}
function calc(i,m,price){var n=SZ[i],sh=m==='c'?1:m==='k'?0:.5,cc=n*(sh*GC*KC+(1-sh)*GK*KK)/1000,ht=price/VAT,direct=cc*(1+LOSS)+PK+ACC[i];return{kg:n*(sh*GC+(1-sh)*GK)/1000,direct:direct,ht:ht,m:ht-direct,mc:ht*(1-COM)-direct}}
function tables(){var t=T[lg()],h='<div class="rhw"><table class="rht"><tr>'+t.cols.map(function(c){return '<th>'+c+'</th>'}).join('')+'</tr>';
SZ.forEach(function(n,i){var p=pr(i),c=calc(i,M,p);h+='<tr><td><b>'+NM[i]+'</b></td><td class="n">'+n+'</td><td class="n">'+num(p)+'</td><td class="n">'+num(p/n,1)+'</td><td class="n">'+num(c.direct,1)+'</td><td class="n">'+num(c.m,1)+' · '+num(c.m/c.ht*100)+' %</td><td class="n">'+num(c.mc,1)+' · '+num(c.mc/c.ht*100)+' %</td></tr>'});
h+='</table></div><h3>'+t.h2+'</h3><div class="rhw"><table class="rht"><tr><th></th>'+t.sc.map(function(x){return '<th>'+x+'</th>'}).join('')+'</tr>';
var p=pr(2),c=calc(2,M,p),R=[function(k){return num(k)},function(k){return num(k*D)},function(k){return num(k*D*c.kg,1)},function(k){return num(k*D*p)},function(k){return num(k*D*c.direct)},function(k){return '<b>'+num(k*D*c.m)+'</b>'},function(k){return '<b>'+num(k*D*c.mc)+'</b>'}];
t.rows.forEach(function(r,i){h+='<tr><td>'+r+'</td>'+SC.map(function(k){return '<td class="n">'+R[i](k)+'</td>'}).join('')+'</tr>'});
h+='</table></div><h3>'+t.h3+'</h3><div class="chm">';
var L=[['m1',MK[0][1],0],['m2',MK[1][1],0],['o1',PC[2]/16,1],['o2',PKR[2]/16,1],['m3',MK[2][1],0],['m4',MK[3][1],0]];
L.forEach(function(x){h+='<div class="chr'+(x[2]?' us':'')+'"><span>'+t.ml[x[0]]+'</span><i><u style="width:'+Math.round(x[1]/14*100)+'%"></u></i><b>'+num(x[1],1)+'</b></div>'});
return h+'</div><p class="gnote">'+t.mn+'</p>'}
function summ(){var t=T[lg()],x=t.s,p=pr(2),c=calc(2,M,p),k=30,kp=M==='c'?num(KC):M==='k'?num(KK):num(KC)+' '+x[16]+' '+num(KK);
function tl(a,b,c2,d){return '<div><small>'+a+'</small><b>'+b+'</b><em>'+c2+'</em>'+(d?'<em>'+d+'</em>':'')+'</div>'}
return '<h3>'+x[0]+'</h3><div class="chs">'+tl(x[1],kp+' '+t.u,x[6],x[7]+' : '+num(c.direct,1)+' '+t.u)
+tl(x[2],num(p)+' '+t.u,x[8]+' '+num(p/16,1)+' '+t.u+' '+x[9],'')
+tl(x[3],num(c.m/c.ht*100)+' %',x[10],x[11]+' : '+num(c.mc/c.ht*100)+' %')
+tl(x[4],num(k),x[12],x[13]+' '+D+' '+x[14]+' : '+num(k*D))
+tl(x[5],num(k*D*c.m)+' '+t.u,x[10],x[11]+' : '+num(k*D*c.mc)+' '+t.u)+'</div><p class="gnote">'+x[15]+'</p>'}
function upd(){var t=T[lg()],e=document.getElementById('chT');if(e)e.innerHTML=tables();var sm=document.getElementById('chSm');if(sm)sm.innerHTML=summ();
var a=document.getElementById('chAv'),b=document.getElementById('chBv'),d=document.getElementById('chDv'),s=document.getElementById('chHs');
if(a)a.textContent=KC+' '+t.u;if(b)b.textContent=KK+' '+t.u;if(d)d.textContent=D;if(s)s.textContent=t.hs[M];
var bs=document.querySelectorAll('#chSeg button');for(var i=0;i<bs.length;i++)bs[i].className=bs[i].getAttribute('data-v')===M?'on':''}
var GO={fr:'Voir le scénario de vente avant le Ramadan, avec le résumé',en:'See the sales scenario before Ramadan, with the summary',ar:'عرض سيناريو المبيعات قبل رمضان مع الملخص'};
function go(){var sec=document.getElementById('chocolat'),h=sec&&sec.querySelector('h1');if(!h)return;var b=document.getElementById('chGo');if(!b){b=document.createElement('button');b.type='button';b.id='chGo';b.className='btn';b.onclick=function(){var x=document.getElementById('chScn');if(x)x.scrollIntoView({behavior:'smooth',block:'start'})};h.insertAdjacentElement('afterend',b)}b.textContent=GO[lg()]+' ↓'}
function render(){var m=document.getElementById('chScn');if(!m)return;go();var t=T[lg()],ks=['c','k','m'];
m.innerHTML='<h2>'+t.h+'</h2><p class="lead">'+t.l+'</p><div id="chSm"></div><div class="seg" id="chSeg">'+ks.map(function(k,i){return '<button type="button" data-v="'+k+'">'+t.seg[i]+'</button>'}).join('')+'</div><p class="gnote" id="chHs"></p><div class="ctl"><label>'+t.p1+'<b id="chAv"></b><input type="range" id="chA" min="200" max="245" step="5" value="'+KC+'"></label><label>'+t.p2+'<b id="chBv"></b><input type="range" id="chB" min="280" max="390" step="10" value="'+KK+'"></label><label>'+t.d+'<b id="chDv"></b><input type="range" id="chD" min="10" max="60" step="1" value="'+D+'"></label></div><div id="chT"></div><p class="gnote">'+t.n+'</p>';
document.getElementById('chA').oninput=function(e){KC=+e.target.value;upd()};document.getElementById('chB').oninput=function(e){KK=+e.target.value;upd()};document.getElementById('chD').oninput=function(e){D=+e.target.value;upd()};
document.getElementById('chSeg').onclick=function(e){var b=e.target.closest('button');if(b){M=b.getAttribute('data-v');upd()}};upd()}
var st=document.createElement('style');st.textContent='.chs{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:10px 0}.chs>div{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:3px}.chs small{font:600 11px var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--mute)}.chs b{font:600 22px var(--serif);color:var(--copper)}.chs em{font:normal 12px var(--sans);color:var(--mute)}.chm{display:grid;gap:8px;margin:10px 0}.chr{display:grid;grid-template-columns:minmax(120px,1.4fr) 2fr auto;gap:10px;align-items:center;font:13px var(--sans)}.chr i{display:block;height:10px;border-radius:5px;background:var(--line);overflow:hidden}.chr u{display:block;height:100%;background:var(--mute);border-radius:5px}.chr.us u{background:var(--copper)}.chr.us span{font-weight:600}.chr b{font:600 13px var(--sans);min-width:34px;text-align:end}@media(max-width:520px){.chr{grid-template-columns:1fr auto}.chr i{grid-column:1/-1;order:3}}';document.head.appendChild(st);
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-lg]'))setTimeout(render,80)});
addEventListener('hashchange',function(){if(location.hash==='#chocolat')render()});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(render,300)});else setTimeout(render,300);
})();
