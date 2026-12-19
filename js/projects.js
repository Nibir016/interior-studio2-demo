/* SAMPLE CONTENT: project names, places, times and reviews below are placeholders. Replace with real projects.
   Media: ['Label','KEY'] for a photo, or ['Label','video','https://.../clip.mp4','POSTERKEY'] for a video.
   KEY is a name from js/images.js, or a full image link. */
const R=(t,w)=>({t,w});
const P=[
{id:'sage-kitchen-renovation',n:'Sage Kitchen Renovation',c:'Modular kitchens',loc:'North Lakhimpur, Assam',time:'6 weeks',area:'180 sq ft',year:2026,scope:'Modular kitchen design, cabinets and fitting',r:R('Our new kitchen is exactly what we imagined. Neat work and delivered on time.','Sample client'),m:[['Kitchen','C'],['Cabinets & storage','hs5'],['Dining corner','rs10'],['Lighting','L1'],['Living area','G1'],['Bathroom','BA']]},
{id:'family-kitchen-dining',n:'Family Kitchen & Dining',c:'Modular kitchens',loc:'Dhakuakhana, Assam',time:'5 weeks',area:'240 sq ft',year:2026,scope:'Kitchen cabinets, wire baskets and dining area',r:R('Plenty of storage and a very practical layout. The team was friendly throughout.','Sample client'),m:[['Kitchen','hs5'],['Dining','hs6'],['Dining area','rs11'],['Cabinets','C'],['Lighting','L2'],['Lounge','hs4']]},
{id:'compact-apartment-kitchen',n:'Compact Apartment Kitchen',c:'Modular kitchens',loc:'North Lakhimpur, Assam',time:'4 weeks',area:'120 sq ft',year:2025,scope:'Compact modular kitchen',r:R('They made the most of a small space. Everything has its place.','Sample client'),m:[['Kitchen','C'],['Storage','hs5'],['Dining nook','hs2'],['Dining','rs11'],['Lighting','L1'],['Living area','G2']]},
{id:'riverside-family-home',n:'Riverside Family Home',c:'Full home interiors',loc:'Bihpuria, Assam',time:'4 months',area:'2,400 sq ft',year:2026,scope:'Full interior: kitchen, wardrobes, living and bedrooms',r:R('We gave them the whole interior and they handled everything. Very happy.','Sample client'),m:[['Living room','G1'],['Family lounge','G2'],['Master bedroom','B'],['Kitchen','C'],['Dining','L1'],['Bathroom','BA']]},
{id:'hillside-duplex',n:'Hillside Duplex',c:'Full home interiors',loc:'Narayanpur, Assam',time:'5 months',area:'3,000 sq ft',year:2025,scope:'Complete interior design and execution',r:R('Every room feels considered, and the finish is excellent.','Sample client'),m:[['Living room','D'],['Sitting area','A'],['Guest bedroom','P'],['Dining','hs6'],['Lighting','L2'],['Bathroom','BA']]},
{id:'heritage-bungalow',n:'Heritage Bungalow',c:'Full home interiors',loc:'Dhemaji, Assam',time:'6 months',area:'3,600 sq ft',year:2025,scope:'Renovation and interiors',r:R('They respected the old house and made it feel new. Wonderful work.','Sample client'),m:[['Living room','hs3'],['Sitting room','hs1'],['Fireside dining','hs4'],['Kitchen','hs5'],['Bedroom','B'],['Bathroom','BA']]},
{id:'master-bedroom-suite',n:'Master Bedroom Suite',c:'Bedrooms & wardrobes',loc:'North Lakhimpur, Assam',time:'3 weeks',area:'300 sq ft',year:2026,scope:'Bedroom, wardrobe and lighting',r:R('A calm bedroom with lots of storage. Exactly what we asked for.','Sample client'),m:[['Master bedroom','B'],['Bedroom corner','P'],['Sitting area','G2'],['Lighting','L1'],['Dressing area','hs1'],['Bathroom','BA']]},
{id:'guest-bedroom',n:'Guest Bedroom',c:'Bedrooms & wardrobes',loc:'Silapathar, Assam',time:'3 weeks',area:'220 sq ft',year:2025,scope:'Guest room interior and storage',r:R('Simple, warm and comfortable. Our guests love it.','Sample client'),m:[['Guest bedroom','P'],['Bedroom','B'],['Reading corner','hs7'],['Sitting area','hs3'],['Lighting','L2'],['Lounge','A']]},
{id:'tv-lounge',n:'TV Lounge',c:'Living & TV units',loc:'North Lakhimpur, Assam',time:'4 weeks',area:'350 sq ft',year:2026,scope:'TV unit, seating and lighting',r:R('The TV wall looks great and hides all the wires. Neat finish.','Sample client'),m:[['Lounge','A'],['Living room','D'],['Seating','G1'],['Sofa area','G2'],['Lighting','L2'],['Living room','hs3']]},
{id:'open-living-space',n:'Open Living Space',c:'Living & TV units',loc:'Dhakuakhana, Assam',time:'5 weeks',area:'420 sq ft',year:2025,scope:'Living and dining interior',r:R('Open, bright and easy to live in. Thank you to the team.','Sample client'),m:[['Sofa area','G2'],['Living room','G1'],['Living room','D'],['Fireside seating','hs4'],['Lighting','L1'],['Library corner','hs7']]},
{id:'studio-showroom',n:'Studio Showroom',c:'Shops & offices',loc:'North Lakhimpur, Assam',time:'6 weeks',area:'900 sq ft',year:2025,scope:'Shop and counter interior',r:R('Customers notice the shop now. Good design and good work.','Sample client'),m:[['Counter','cf8'],['Seating','cf1'],['Main room','cf10'],['Display corner','cf12'],['Lighting','L2'],['Meeting table','rs6']]}
];
const $=s=>document.querySelector(s);
const cats=['All',...new Set(P.map(p=>p.c))];
const bar=$('#filters'),grid=$('#pgrid');
bar.innerHTML=cats.map((c,i)=>'<button'+(i?'':' class="on"')+' data-f="'+c+'">'+c+'</button>').join('');
grid.innerHTML=P.map(p=>'<button class="card" data-id="'+p.id+'" data-c="'+p.c+'"><div class="ph"><img src="'+u(p.m[0][1],800)+'" alt="'+p.n+'" loading="lazy"></div><span class="tag">'+p.c+'</span><div class="t"><b>'+p.n+'</b><span>'+p.loc+'</span></div></button>').join('');
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 bar.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 grid.querySelectorAll('.card').forEach(c=>c.classList.toggle('hide',b.dataset.f!=='All'&&c.dataset.c!==b.dataset.f))});
const pv=$('#pv'),lb=$('#lb');let cur=null,idx=0;
const med=(x,w)=>x[1]==='video'?'<video controls playsinline autoplay poster="'+u(x[3],w)+'" src="'+x[2]+'"></video>':'<img src="'+u(x[1],w)+'" alt="'+x[0]+'">';
function open(p,push){cur=p;
 $('#pv .eyebrow').textContent=p.c+'  \u2022  '+p.loc;$('#pv h2').textContent=p.n;
 $('#pv .rv').innerHTML='<div class="stars" aria-label="5 out of 5">\u2605\u2605\u2605\u2605\u2605</div><p>'+p.r.t+'</p><small>'+p.r.w+'</small>';
 $('#pv .pg3').innerHTML=p.m.map((x,i)=>'<button data-i="'+i+'" class="'+(x[1]==='video'?'vid':'')+'"><img src="'+u(x[1]==='video'?x[3]:x[1],700)+'" alt="'+x[0]+'" loading="lazy"><span>'+x[0]+'</span></button>').join('');
 $('#pv .fx').innerHTML=[['Location',p.loc],['Time taken',p.time],['Area',p.area],['Year',p.year]].map(a=>'<div><small>'+a[0]+'</small><b>'+a[1]+'</b></div>').join('');
 $('#pv .scope').textContent=p.scope;
 pv.classList.add('open');document.body.style.overflow='hidden';pv.scrollTop=0;if(push!==false)history.replaceState(null,'','#'+p.id)}
function close(){pv.classList.remove('open');document.body.style.overflow='';history.replaceState(null,'',location.pathname)}
function lbShow(){const x=cur.m[idx];$('#lb .media').innerHTML=med(x,1600);$('#lb .cap').textContent=x[0]+'  \u2022  '+(idx+1)+' / '+cur.m.length}
grid.addEventListener('click',e=>{const c=e.target.closest('.card');if(c)open(P.find(p=>p.id===c.dataset.id))});
$('#pv .pg3').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;idx=+b.dataset.i;lb.classList.add('open');lbShow()});
const step=n=>{idx=(idx+n+cur.m.length)%cur.m.length;lbShow()},lbClose=()=>{lb.classList.remove('open');$('#lb .media').innerHTML=''};
$('#lb .prev').onclick=()=>step(-1);$('#lb .next').onclick=()=>step(1);$('#lb .x').onclick=lbClose;
lb.addEventListener('click',e=>{if(e.target===lb)lbClose()});
$('#pv .back').onclick=close;
document.addEventListener('keydown',e=>{if(lb.classList.contains('open')){if(e.key==='Escape')lbClose();if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1);return}if(pv.classList.contains('open')&&e.key==='Escape')close()});
const fromHash=()=>{const p=P.find(x=>'#'+x.id===location.hash);if(p)open(p,false)};
addEventListener('hashchange',fromHash);fromHash();
