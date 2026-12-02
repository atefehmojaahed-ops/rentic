let items=[
{id:1,name:'دوربین عکاسی Canon',cat:'دیجیتال',price:180000,deposit:2000000,icon:'📷',owner:'سارا محمدی',rating:'۴.۹',vip:true,desc:'دوربین سالم و تمیز، مناسب پروژه‌های عکاسی. همراه با کیف و باتری اضافه.'},
{id:2,name:'ماشین حساب مهندسی',cat:'آموزشی',price:35000,deposit:300000,icon:'🧮',owner:(window.rentikProfile&&window.rentikProfile.fullName)||'کاربر رنتیک',rating:'۵.۰',vip:false,desc:'ماشین حساب مهندسی سالم، مناسب امتحانات و کلاس‌ها.'},
{id:3,name:'دریل شارژی',cat:'ابزار',price:90000,deposit:800000,icon:'🛠️',owner:'مهدی کریمی',rating:'۴.۸',vip:true,desc:'دریل شارژی به همراه دو باتری و سری‌های مختلف.'},
{id:4,name:'راکت بدمینتون',cat:'ورزشی',price:50000,deposit:400000,icon:'🏸',owner:'نگار احمدی',rating:'۴.۷',vip:false,desc:'یک جفت راکت سالم، مناسب استفاده دانشجویی.'},
{id:5,name:'تبلت طراحی',cat:'دیجیتال',price:120000,deposit:1200000,icon:'✍️',owner:'آرمان صالحی',rating:'۴.۹',vip:false,desc:'تبلت طراحی با قلم، مناسب طراحی و یادداشت‌برداری.'},
{id:6,name:'کتاب مرجع فیزیک',cat:'آموزشی',price:25000,deposit:150000,icon:'📚',owner:'هستی نوری',rating:'۴.۶',vip:false,desc:'چاپ تمیز و بدون یادداشت‌نویسی.'}
];let selectedItem=null,pendingAction=null,filter='همه',rentals=[];
const money=n=>Number(n).toLocaleString('fa-IR')+' تومان';
function renderItems(){let q=document.getElementById('searchInput').value.trim();let arr=items.filter(x=>(filter==='همه'||x.cat===filter)&&(!q||x.name.includes(q)||x.desc.includes(q)));arr.sort((a,b)=>Number(b.vip)-Number(a.vip));document.getElementById('itemGrid').innerHTML=arr.map(x=>`<article class="card"><div class="item-img">${x.icon}<span class="badge ${x.vip?'vip':''}">${x.vip?'⭐ VIP':'دانشجویی'}</span></div><div class="card-body"><div class="card-title"><h3>${x.name}</h3><div class="price">${money(x.price)}<small>/ روز</small></div></div><div class="meta"><span>▦ ${x.cat}</span><span>🛡 ودیعه ${money(x.deposit)}</span></div><div class="card-foot"><div><div class="rating">★ ${x.rating}</div><div class="owner">${x.owner}</div></div><button class="btn btn-primary" onclick="showDetail(${x.id})">مشاهده و اجاره</button></div></div></article>`).join('')||'<div class="empty">موردی پیدا نشد.</div>'}
document.querySelectorAll('.nav button').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
function showPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===id));document.querySelectorAll('.nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===id));window.scrollTo({top:0,behavior:'smooth'});if(id==='myrentals')renderRentals()}
document.querySelectorAll('.chip').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.chip').forEach(x=>x.classList.remove('active'));b.classList.add('active');filter=b.dataset.cat;renderItems()}));
function openModal(id){document.getElementById(id).classList.add('show')}function closeModal(id){document.getElementById(id).classList.remove('show')}
function showDetail(id){selectedItem=items.find(x=>x.id===id);document.getElementById('detailTitle').textContent=selectedItem.name;document.getElementById('detailBody').innerHTML=`<div style="font-size:65px;text-align:center;background:#f1f5ff;padding:20px;border-radius:14px">${selectedItem.icon}</div><p>${selectedItem.desc}</p><div class="stats"><div class="stat"><strong>${money(selectedItem.price)}</strong><span>اجاره روزانه</span></div><div class="stat"><strong>${money(selectedItem.deposit)}</strong><span>مبلغ ودیعه</span></div></div><div class="form-grid"><div class="field"><label>مدت اجاره (روز)</label><input id="days" type="number" min="1" value="2"></div><div class="field"><label>تاریخ بازگشت</label><input id="returnDate" type="date"></div></div><div class="notice green">🛡 در نسخه نمایشی، وضعیت ودیعه ثبت و پیگیری می‌شود؛ نگهداری یا بازپرداخت واقعی وجه انجام نمی‌شود.</div><div class="field"><label>عکس وضعیت کالا هنگام تحویل (اختیاری در پیش‌نمایش)</label><input id="beforePhoto" type="file" accept="image/*"></div><button class="btn btn-primary" style="width:100%;margin-top:15px" onclick="rentItem()">درخواست اجاره و پرداخت ودیعه</button>`;openModal('detailModal')}
function rentItem(){let days=Math.max(1,Number(document.getElementById('days').value)||1);let total=selectedItem.price*days+selectedItem.deposit;pendingAction={type:'rent',item:selectedItem,days,total};closeModal('detailModal');document.getElementById('paySummary').innerHTML=`<b>خلاصه پرداخت برای ${selectedItem.name}</b><br>اجاره ${days} روز: ${money(selectedItem.price*days)}<br>ودیعه قابل استرداد: ${money(selectedItem.deposit)}<hr>مبلغ پرداخت نمایشی: <b>${money(total)}</b>`;openModal('payModal')}
function vipPay(plan,price){pendingAction={type:'vip',plan,price};document.getElementById('paySummary').innerHTML=`فعال‌سازی جایگاه VIP ${plan}<br>مبلغ: <b>${money(price)}</b><br><small>در این نمونه، آگهی اول شما به‌صورت نمایشی ویژه می‌شود.</small>`;openModal('payModal')}
function completePayment(){if(!pendingAction)return;if(pendingAction.type==='rent'){let r={...pendingAction,id:Date.now(),status:'در انتظار تحویل',before:false,after:false};rentals.push(r);toast('پرداخت نمایشی موفق بود؛ درخواست اجاره ثبت شد.');}else{toast('پرداخت نمایشی موفق بود؛ VIP فعال شد.');if(items.length)items[0].vip=true;}pendingAction=null;closeModal('payModal');renderItems();renderRentals()}
function renderRentals(){let el=document.getElementById('rentalList');if(!rentals.length){el.className='empty';el.innerHTML='هنوز اجاره‌ای ثبت نکرده‌اید. از بازار کالا یک مورد انتخاب کنید.';return}el.className='';el.innerHTML=rentals.map(r=>`<div class="panel" style="margin:12px 0"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><div><h3>${r.item.icon} ${r.item.name}</h3><span class="muted">مدت: ${r.days} روز · وضعیت: ${r.status}</span></div><b style="color:var(--primary)">${money(r.total)}</b></div><div class="steps"><div class="step done"><b>پرداخت</b>ودیعه: نمایشی</div><div class="step ${r.before?'done':''}"><b>عکس قبل از تحویل</b>${r.before?'ثبت شده':'در انتظار ثبت'}</div><div class="step ${r.after?'done':''}"><b>عکس بعد از تحویل</b>${r.after?'ثبت شده':'در انتظار ثبت'}</div><div class="step"><b>تسویه ودیعه</b>پس از تأیید</div></div><div class="form-grid"><div class="field"><label>ثبت عکس قبل از تحویل</label><input type="file" accept="image/*" onchange="photoStep(${r.id},'before',this)"></div><div class="field"><label>ثبت عکس بعد از تحویل</label><input type="file" accept="image/*" onchange="photoStep(${r.id},'after',this)"></div></div><div class="notice gold">در صورت تأخیر، جریمه نمونه ${money(Math.ceil(r.item.price*.05))} به ازای هر روز تأخیر محاسبه می‌شود.</div><button class="btn btn-outline" onclick="finishRental(${r.id})">ثبت بازگشت کالا و درخواست آزادسازی ودیعه</button></div>`).join('')}
function photoStep(id,step,input){if(!input.files.length)return;let r=rentals.find(x=>x.id===id);r[step]=true;toast('عکس در پیش‌نمایش ثبت شد.');renderRentals()}
function finishRental(id){let r=rentals.find(x=>x.id===id);if(!r.before||!r.after){toast('برای تکمیل، عکس قبل و بعد از تحویل را ثبت کنید.');return}r.status='بازگشت ثبت شد؛ آماده بررسی ودیعه';renderRentals();toast('درخواست آزادسازی ودیعه ثبت شد.')}
function addItem(){let name=document.getElementById('newName').value.trim(),price=Number(document.getElementById('newPrice').value),deposit=Number(document.getElementById('newDeposit').value);if(!name||!price||!deposit){toast('نام کالا، اجاره روزانه و ودیعه را کامل کنید.');return}let file=document.getElementById('newPhoto').files[0];let x={id:Date.now(),name,cat:document.getElementById('newCat').value,price,deposit,icon:'📦',owner:(window.rentikProfile&&window.rentikProfile.fullName)||'کاربر رنتیک',rating:'جدید',vip:false,desc:document.getElementById('newDesc').value||'آگهی جدید دانشجویی'};items.unshift(x);closeModal('addModal');renderItems();toast('آگهی با موفقیت ثبت شد.');['newName','newPrice','newDeposit','newDesc','newPhoto'].forEach(id=>document.getElementById(id).value='')}
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');let c=document.getElementById('profileContent');let map={myads:'آگهی‌های ثبت‌شده شما در این بخش نمایش داده می‌شوند. برای ثبت آگهی از دکمه بالای صفحه استفاده کنید.',reviews:'<div class="notice green">★★★★★ سارا محمدی: تحویل به‌موقع و کالای کاملاً سالم. تجربه عالی!</div><div class="notice">★★★★☆ مهدی کریمی: ارتباط خوب و پاسخ‌گویی سریع.</div>',security:'<div class="notice green">✓ ثبت اطلاعات پایه کاربر<br>✓ نمایش وضعیت ودیعه در نسخه آزمایشی<br>✓ ثبت مستندات تصویری قبل و بعد از تحویل<br>✓ امتیازدهی دوطرفه پس از تکمیل اجاره</div>'};c.innerHTML=map[b.dataset.tab]}));
function toast(msg){let t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3000)}
renderItems();
/* لایه امکانات افزوده */
let favorites = new Set(JSON.parse(localStorage.getItem('rentik_favorites')||'[]'));
let sortMode='default', activeReviewRental=null, reviewScore=5;
let extraMessages=[];
function saveFavorites(){localStorage.setItem('rentik_favorites',JSON.stringify([...favorites]))}
function enhancedRenderItems(){
 const q=document.getElementById('searchInput').value.trim();
 let arr=items.filter(x=>(filter==='همه'||x.cat===filter)&&(!q||x.name.includes(q)||x.desc.includes(q)));
 if(sortMode==='cheap')arr.sort((a,b)=>a.price-b.price);
 else if(sortMode==='expensive')arr.sort((a,b)=>b.price-a.price);
 else if(sortMode==='rating')arr.sort((a,b)=>parseFloat(b.rating)-parseFloat(a.rating));
 else arr.sort((a,b)=>Number(b.vip)-Number(a.vip));
 document.getElementById('itemGrid').innerHTML=arr.map(x=>`<article class="card"><div class="item-img">${x.icon}<span class="badge ${x.vip?'vip':''}">${x.vip?'⭐ VIP':'دانشجویی'}</span><button class="favorite-btn ${favorites.has(x.id)?'on':''}" title="علاقه‌مندی" onclick="toggleFavorite(${x.id})">${favorites.has(x.id)?'♥':'♡'}</button></div><div class="card-body"><div class="card-title"><h3>${x.name}</h3><div class="price">${money(x.price)}<small>/ روز</small></div></div><div class="meta"><span>▦ ${x.cat}</span><span>🛡 ودیعه ${money(x.deposit)}</span></div><div class="card-foot"><div><div class="rating">★ ${x.rating}</div><div class="owner">${x.owner}</div></div><div class="quick-actions"><button class="btn btn-light" title="پیام به صاحب کالا" onclick="openChat('${x.owner}')">پیام</button><button class="btn btn-primary" onclick="showDetail(${x.id})">اجاره</button></div></div></div></article>`).join('')||'<div class="empty">موردی پیدا نشد.</div>';
}
renderItems=enhancedRenderItems;
function toggleFavorite(id){favorites.has(id)?favorites.delete(id):favorites.add(id);saveFavorites();renderItems();toast(favorites.has(id)?'به علاقه‌مندی‌ها اضافه شد.':'از علاقه‌مندی‌ها حذف شد.')}
function openChat(owner){document.getElementById('chatTitle').textContent='گفت‌وگو با '+owner;document.getElementById('chatBox').innerHTML='<div class="bubble">سلام! برای هماهنگی زمان و محل تحویل کالا در خدمتت هستم.</div>';openModal('chatModal')}
function sendChat(){let inp=document.getElementById('chatInput');if(!inp.value.trim())return;let box=document.getElementById('chatBox');box.innerHTML+=`<div class="bubble mine">${escapeText(inp.value)}</div>`;inp.value='';box.scrollTop=box.scrollHeight;toast('پیام در نمونه نمایشی ارسال شد.')}
function escapeText(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function submitReport(){if(!document.getElementById('reportText').value.trim()){toast('لطفاً شرح مشکل را بنویسید.');return}closeModal('reportModal');document.getElementById('reportText').value='';toast('گزارش شما ثبت نمایشی شد؛ تیم پشتیبانی بررسی می‌کند.')}
function submitReview(){if(!activeReviewRental)return;activeReviewRental.reviewed=true;closeModal('reviewModal');toast('امتیاز و نظر شما ثبت شد. ممنون از مشارکتت!');renderRentals()}
document.querySelectorAll('#reviewStars span').forEach(s=>s.addEventListener('click',()=>{reviewScore=Number(s.dataset.v);document.querySelectorAll('#reviewStars span').forEach(x=>x.classList.toggle('selected',Number(x.dataset.v)<=reviewScore))}));
const oldFinishRental=finishRental;
finishRental=function(id){let r=rentals.find(x=>x.id===id);if(!r.before||!r.after){toast('برای تکمیل، عکس قبل و بعد از تحویل را ثبت کنید.');return}r.status='بازگشت ثبت شد؛ آماده بررسی ودیعه';renderRentals();toast('درخواست آزادسازی ودیعه ثبت شد.');activeReviewRental=r;setTimeout(()=>{document.getElementById('reviewStars').querySelectorAll('span').forEach(x=>x.classList.toggle('selected',Number(x.dataset.v)<=5));openModal('reviewModal')},350)}
const oldRenderRentals=renderRentals;
renderRentals=function(){oldRenderRentals();document.querySelectorAll('#rentalList .panel').forEach((p,i)=>{if(!p.querySelector('.report-action')){let b=document.createElement('button');b.className='btn btn-danger report-action';b.style.marginRight='8px';b.textContent='گزارش مشکل';b.onclick=()=>openModal('reportModal');p.appendChild(b)}})}
/* ابزار مرتب‌سازی و اعلان‌ها */
const tools=document.createElement('div');tools.className='extra-tools';tools.innerHTML='<span class="muted" style="font-size:13px;font-weight:800">مرتب‌سازی:</span><select id="sortSelect"><option value="default">ویژه‌ها در ابتدا</option><option value="cheap">ارزان‌ترین اجاره</option><option value="expensive">گران‌ترین اجاره</option><option value="rating">بالاترین امتیاز</option></select><button class="icon-btn" onclick="showFavorites()">♥ علاقه‌مندی‌های من</button><button class="icon-btn" onclick="openModal(\'reportModal\')">⚑ مرکز گزارش مشکل</button>';
document.querySelector('.filters').after(tools);
document.getElementById('sortSelect').addEventListener('change',e=>{sortMode=e.target.value;renderItems()});
function showFavorites(){let saved=filter;filter='همه';renderItems();let q=document.getElementById('searchInput');q.value='';let arr=items.filter(x=>favorites.has(x.id));document.getElementById('itemGrid').innerHTML=arr.length?arr.map(x=>`<article class="card"><div class="item-img">${x.icon}<span class="badge vip">♥ ذخیره‌شده</span></div><div class="card-body"><h3>${x.name}</h3><p class="price">${money(x.price)} / روز</p><button class="btn btn-primary" onclick="showDetail(${x.id})">مشاهده و اجاره</button></div></article>`).join(''):'<div class="empty">هنوز کالایی ذخیره نکرده‌ای.</div>';toast('فهرست علاقه‌مندی‌ها')}
const notif=document.createElement('div');notif.className='notif-wrap';notif.innerHTML='<button class="icon-btn" onclick="document.getElementById(\'notifMenu\').classList.toggle(\'show\')">🔔 <span style="color:#e45e68">●</span></button><div class="notif-menu" id="notifMenu"><b>اعلان‌ها</b><div class="notif-item">🎉 به رنتیک خوش آمدی! آگهی‌های جدید را ببین.</div><div class="notif-item">🛡 ودیعه پس از تأیید بازگشت کالا آزاد می‌شود.</div><div class="notif-item">⭐ با ثبت نظر، به اعتماد جامعه دانشگاهی کمک کن.</div></div>';
document.querySelector('.top-actions').prepend(notif);
const trust=document.createElement('div');trust.className='trust-row';trust.innerHTML='<div class="trust-card"><span>🛡️</span><div><b>پیگیری وضعیت ودیعه</b><small>در نسخه نمایشی</small></div></div><div class="trust-card"><span>📸</span><div><b>مستندسازی تحویل</b><small>عکس قبل و بعد</small></div></div><div class="trust-card"><span>⭐</span><div><b>اعتبار دوطرفه</b><small>نظر پس از اجاره</small></div></div><div class="trust-card"><span>⚖️</span><div><b>مرکز حل اختلاف</b><small>ثبت و پیگیری گزارش</small></div></div>';
document.querySelector('.hero').after(trust);
/* آپلود عکس برای آگهی و برای قبل و بعد از تحویل */
function readImage(file,cb){var fr=new FileReader();fr.onerror=function(){cb(null)};fr.onload=function(){var img=new Image();img.onerror=function(){cb(fr.result)};img.onload=function(){var s=Math.min(1,900/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*s));c.height=Math.max(1,Math.round(img.height*s));c.getContext('2d').drawImage(img,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',0.82))};img.src=fr.result};fr.readAsDataURL(file)}
function photoTag(d){return '<img class="item-photo" alt="" src="'+d+'">'}
addItem=function(){
 var name=document.getElementById('newName').value.trim(),price=Number(document.getElementById('newPrice').value),deposit=Number(document.getElementById('newDeposit').value);
 if(!name||!price||!deposit){toast('نام کالا، اجاره روزانه و ودیعه را کامل کنید.');return}
 var file=document.getElementById('newPhoto').files[0];
 var finish=function(d){
  items.unshift({id:Date.now(),name:name,cat:document.getElementById('newCat').value,price:price,deposit:deposit,icon:d?photoTag(d):'📦',owner:(window.rentikProfile&&window.rentikProfile.fullName)||'کاربر رنتیک',rating:'جدید',vip:false,desc:document.getElementById('newDesc').value||'آگهی جدید دانشجویی'});
  closeModal('addModal');
  filter='همه';document.querySelectorAll('.chip').forEach(function(c){c.classList.toggle('active',c.dataset.cat==='همه')});
  document.getElementById('searchInput').value='';sortMode='default';var ss=document.getElementById('sortSelect');if(ss)ss.value='default';
  showPage('home');renderItems();toast('آگهی با موفقیت ثبت شد.');
  ['newName','newPrice','newDeposit','newDesc','newPhoto'].forEach(function(id){document.getElementById(id).value=''});
 };
 if(file)readImage(file,finish);else finish(null);
};
var _rentItem=rentItem;
rentItem=function(){
 var f=document.getElementById('beforePhoto');f=f&&f.files[0];
 _rentItem();
 if(f)readImage(f,function(d){if(pendingAction&&pendingAction.type==='rent')pendingAction.before=d});
};
var _completePayment=completePayment;
completePayment=function(){
 var pa=pendingAction,wasRent=!!pa&&pa.type==='rent',bp=wasRent?pa.before:null;
 _completePayment();
 if(wasRent){if(typeof bp==='string')rentals[rentals.length-1].before=bp;showPage('myrentals')}
};
photoStep=function(id,step,input){
 if(!input.files.length)return;
 var r=rentals.find(function(x){return x.id===id});
 readImage(input.files[0],function(d){r[step]=d||true;toast(step==='before'?'عکس قبل از تحویل ثبت شد.':'عکس بعد از تحویل ثبت شد.');renderRentals()});
};
var _renderRentals2=renderRentals;
renderRentals=function(){
 _renderRentals2();
 document.querySelectorAll('#rentalList .panel').forEach(function(p,i){
  var r=rentals[i];if(!r)return;var html='';
  if(typeof r.before==='string')html+='<figure><img src="'+r.before+'" alt=""><figcaption>قبل از تحویل</figcaption></figure>';
  if(typeof r.after==='string')html+='<figure><img src="'+r.after+'" alt=""><figcaption>بعد از تحویل</figcaption></figure>';
  if(html){var t=document.createElement('div');t.className='thumbs';t.innerHTML=html;p.querySelector('.form-grid').after(t)}
 });
};
function myAdsHtml(){
 var mine=items.filter(function(x){return x.owner==='علی رضایی'});
 if(!mine.length)return '<div class="empty">هنوز آگهی‌ای ثبت نکرده‌اید. از دکمه «ثبت آگهی» بالای صفحه شروع کنید.</div>';
 return '<div class="grid">'+mine.map(function(x){return '<article class="card"><div class="item-img">'+x.icon+'</div><div class="card-body"><h3>'+x.name+'</h3><p class="price">'+money(x.price)+' <small>/ روز</small></p></div></article>'}).join('')+'</div>';
}
document.querySelectorAll('.tab').forEach(function(b){b.addEventListener('click',function(){if(b.dataset.tab==='myads')document.getElementById('profileContent').innerHTML=myAdsHtml()})});
var _showPage=showPage;
showPage=function(id){_showPage(id);if(id==='profile'){var t=document.querySelector('.tab.active');if(t&&t.dataset.tab==='myads')document.getElementById('profileContent').innerHTML=myAdsHtml()}};
renderItems();
(function(){
 /* spring easing, generated so the motion really bounces like iOS */
 try{if(window.CSS&&CSS.supports&&CSS.supports('transition-timing-function','linear(0,1)')){var z=.62,w=11,wd=w*Math.sqrt(1-z*z),pts=[],n=44;for(var i=0;i<=n;i++){var t=i/n,v=i===n?1:1-Math.exp(-z*w*t)*(Math.cos(wd*t)+(z*w/wd)*Math.sin(wd*t));pts.push(Math.round(v*1000)/1000)}document.documentElement.style.setProperty('--spring','linear('+pts.join(', ')+')')}}catch(e){}
 /* sheets: open, animated close, tap outside to dismiss */
 window.openModal=function(id){var m=document.getElementById(id);if(!m)return;m.classList.remove('closing');m.classList.add('show')};
 window.closeModal=function(id){var m=document.getElementById(id);if(!m||!m.classList.contains('show')||m.classList.contains('closing'))return;m.classList.add('closing');setTimeout(function(){if(m.classList.contains('closing'))m.classList.remove('show','closing')},280)};
 document.querySelectorAll('.modal-back').forEach(function(m){m.addEventListener('mousedown',function(e){if(e.target===m)window.closeModal(m.id)})});
 /* sliding segmented control */
 function makeSegment(c){
  if(!c||c.dataset.seg)return;c.dataset.seg='1';
  var pill=document.createElement('span');pill.className='seg-pill';c.insertBefore(pill,c.firstChild);
  var first=true;
  function place(){var a=c.querySelector('button.active');if(!a||!a.offsetWidth){pill.style.opacity='0';return}
   if(first)pill.style.transition='none';
   pill.style.opacity='1';pill.style.width=a.offsetWidth+'px';pill.style.transform='translateX('+a.offsetLeft+'px)';
   if(first){void pill.offsetWidth;pill.style.transition='';first=false}}
  new MutationObserver(place).observe(c,{attributes:true,subtree:true,attributeFilter:['class']});
  if(window.ResizeObserver)new ResizeObserver(place).observe(c);
  window.addEventListener('resize',place);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(place);
  place();
 }
 makeSegment(document.querySelector('.nav'));makeSegment(document.querySelector('.profile-tabs'));
 /* mobile tab bar */
 var tb=document.getElementById('tabbar');
 tb.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){window.showPage(b.dataset.page)})});
 var _sp=window.showPage;
 window.showPage=function(id){_sp(id);tb.querySelectorAll('button').forEach(function(b){b.classList.toggle('active',b.dataset.page===id)})};
 /* staggered cards, calm re-renders when only a heart changes */
 var _ri=window.renderItems;
 window.renderItems=function(){var g=document.getElementById('itemGrid');if(g)g.classList.toggle('no-anim',!!window.__keepAnim);_ri();document.querySelectorAll('#itemGrid .card').forEach(function(c,i){c.style.setProperty('--i',i)})};
 var _tf=window.toggleFavorite;
 window.toggleFavorite=function(id){window.__keepAnim=true;_tf(id);window.__keepAnim=false;var b=document.querySelector('#itemGrid .favorite-btn[onclick="toggleFavorite('+id+')"]');if(b&&favorites.has(id))b.classList.add('pop')};
 /* header shadow on scroll */
 window.addEventListener('scroll',function(){document.querySelector('.topbar').classList.toggle('scrolled',window.scrollY>6)},{passive:true});
 /* Persian photo picker instead of the browser's English file input */
 function enhanceFiles(){
  document.querySelectorAll('input[type=file]:not([data-enh])').forEach(function(inp){
   inp.dataset.enh='1';
   var lab=document.createElement('label');lab.className='filepick';
   inp.parentNode.insertBefore(lab,inp);
   var pv=document.createElement('img');pv.className='pick-preview';pv.alt='';
   var nm=document.createElement('span');nm.className='pick-name';nm.textContent='عکسی انتخاب نشده';
   var bt=document.createElement('span');bt.className='pick-btn';bt.textContent='انتخاب عکس';
   lab.appendChild(pv);lab.appendChild(nm);lab.appendChild(bt);lab.appendChild(inp);
   inp.addEventListener('change',function(){var f=inp.files&&inp.files[0];lab.classList.toggle('has',!!f);if(f){nm.textContent=f.name;pv.src=URL.createObjectURL(f)}else{nm.textContent='عکسی انتخاب نشده'}});
  });
 }
 new MutationObserver(enhanceFiles).observe(document.body,{childList:true,subtree:true});
 enhanceFiles();
 window.renderItems();
})();

/* پروفایل کاربر: ایجاد، ویرایش و ذخیره محلی */
(function(){
 const PROFILE_KEY='rentik_user_profile_v1';
 let profile={};
 try{profile=JSON.parse(localStorage.getItem(PROFILE_KEY)||'{}')||{}}catch(e){profile={}}
 window.rentikProfile=profile;
 const profileSection=document.getElementById('profile');
 if(!profileSection)return;
 const head=profileSection.querySelector('.profile-head');
 const stats=profileSection.querySelector('.stats');
 const tabs=profileSection.querySelector('.profile-tabs');
 const content=document.getElementById('profileContent');
 const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function avatar(){return profile.photo?'<img src="'+profile.photo+'" alt="تصویر پروفایل" style="width:100%;height:100%;object-fit:cover;border-radius:24px">':esc((profile.fullName||'').trim().charAt(0)||'؟')}
 function render(){
  head.innerHTML='<div class="big-avatar" id="profileAvatar">'+avatar()+'</div><div style="flex:1;min-width:0"><h2 style="margin:0 0 6px">'+(profile.fullName?esc(profile.fullName):'پروفایل کاربری شما')+'</h2><div class="muted">'+(profile.university?esc(profile.university):'نام دانشگاه ثبت نشده')+(profile.faculty?' · '+esc(profile.faculty):'')+'</div>'+(profile.phone?'<div class="muted" style="margin-top:5px">📞 '+esc(profile.phone)+'</div>':'')+'</div><button class="btn btn-primary" id="editProfileBtn">'+(profile.fullName?'ویرایش پروفایل':'ساخت پروفایل')+'</button>';
  document.getElementById('editProfileBtn').onclick=openProfileForm;
  stats.style.display=profile.fullName?'grid':'none';
  if(!profile.fullName){content.innerHTML='<div class="empty"><div style="font-size:42px">👤</div><h3>هنوز پروفایلی نساخته‌اید</h3><p>برای ثبت آگهی با نام خودتان و مدیریت بهتر فعالیت‌ها، پروفایل کاربری‌تان را بسازید.</p><button class="btn btn-primary" onclick="openProfileForm()">＋ ساخت پروفایل کاربری</button></div>';}
  else if(document.querySelector('.tab.active')?.dataset.tab==='myads')content.innerHTML=myAdsHtml();
 }
 function openProfileForm(){
  let modal=document.getElementById('profileEditModal');
  if(!modal){modal=document.createElement('div');modal.id='profileEditModal';modal.className='modal-back';modal.innerHTML='<div class="modal"><div class="modal-head"><h3 id="profileModalTitle">ساخت پروفایل کاربری</h3><button class="close" type="button" onclick="closeModal(\'profileEditModal\')">×</button></div><form id="profileForm"><div class="form-grid"><div class="field"><label for="pfName">نام و نام خانوادگی *</label><input id="pfName" required maxlength="70" placeholder="مثلاً سارا محمدی"></div><div class="field"><label for="pfPhone">شماره موبایل</label><input id="pfPhone" inputmode="tel" maxlength="15" placeholder="09xxxxxxxxx"></div><div class="field"><label for="pfUniversity">دانشگاه</label><input id="pfUniversity" maxlength="100" placeholder="نام دانشگاه"></div><div class="field"><label for="pfFaculty">دانشکده / رشته</label><input id="pfFaculty" maxlength="100" placeholder="مثلاً مهندسی کامپیوتر"></div><div class="field full"><label for="pfStudent">شماره دانشجویی (اختیاری)</label><input id="pfStudent" maxlength="30"></div><div class="field full"><label for="pfBio">درباره من</label><textarea id="pfBio" rows="3" maxlength="350" placeholder="چند خط درباره خودتان..."></textarea></div><div class="field full"><label for="pfPhoto">عکس پروفایل (اختیاری)</label><input id="pfPhoto" type="file" accept="image/*"></div></div><div class="notice">اطلاعات پروفایل در همین مرورگر ذخیره می‌شود و به سرور ارسال نمی‌شود.</div><div style="display:flex;gap:10px"><button class="btn btn-primary" type="submit" style="flex:1">ذخیره پروفایل</button><button class="btn btn-light" type="button" onclick="closeModal(\'profileEditModal\')">انصراف</button></div></form></div>';
   document.body.appendChild(modal);
   modal.querySelector('form').addEventListener('submit',saveProfile);
   modal.addEventListener('mousedown',e=>{if(e.target===modal)closeModal('profileEditModal')});
  }
  ['Name','Phone','University','Faculty','Student','Bio'].forEach((key,i)=>{let ids=['pfName','pfPhone','pfUniversity','pfFaculty','pfStudent','pfBio'];let keys=['fullName','phone','university','faculty','studentId','bio'];document.getElementById(ids[i]).value=profile[keys[i]]||''});
  document.getElementById('profileModalTitle').textContent=profile.fullName?'ویرایش پروفایل':'ساخت پروفایل کاربری';
  document.getElementById('pfPhoto').value='';openModal('profileEditModal');
 }
 function saveProfile(e){
  e.preventDefault();
  const get=id=>document.getElementById(id).value.trim();
  const next={fullName:get('pfName'),phone:get('pfPhone'),university:get('pfUniversity'),faculty:get('pfFaculty'),studentId:get('pfStudent'),bio:get('pfBio'),photo:profile.photo||''};
  if(!next.fullName){toast('نام و نام خانوادگی را وارد کنید.');return}
  const file=document.getElementById('pfPhoto').files[0];
  const finish=()=>{try{localStorage.setItem(PROFILE_KEY,JSON.stringify(next));profile=next;window.rentikProfile=profile;closeModal('profileEditModal');render();toast('پروفایل با موفقیت ذخیره شد.');}catch(err){toast('ذخیره‌سازی ناموفق بود؛ حجم عکس را کمتر کنید.')}};
  if(file){if(!file.type.startsWith('image/')){toast('لطفاً یک فایل تصویری انتخاب کنید.');return}readImage(file,data=>{next.photo=data||'';finish()})}else finish();
 }
 window.openProfileForm=openProfileForm;
 const oldMyAds=window.myAdsHtml;
 window.myAdsHtml=function(){let name=profile.fullName||'کاربر رنتیک';let mine=items.filter(x=>x.owner===name);if(!mine.length)return '<div class="empty">هنوز آگهی‌ای ثبت نکرده‌اید. از دکمه «ثبت آگهی» بالای صفحه شروع کنید.</div>';return '<div class="grid">'+mine.map(x=>'<article class="card"><div class="item-img">'+x.icon+'</div><div class="card-body"><h3>'+esc(x.name)+'</h3><p class="price">'+money(x.price)+' <small>/ روز</small></p></div></article>').join('')+'</div>'};
 const originalAdd=window.addItem;
 window.addItem=function(){if(!profile.fullName){toast('ابتدا پروفایل کاربری خود را بسازید.');showPage('profile');openProfileForm();return}originalAdd()};
 render();
})();

/* ===== تقویم رزرو و جلوگیری از تداخل اجاره ===== */
const RENTIK_RENTALS_KEY='rentik_rentals_v2';
try {
  const savedRentals=JSON.parse(localStorage.getItem(RENTIK_RENTALS_KEY)||'[]');
  if(Array.isArray(savedRentals)) rentals=savedRentals;
} catch(e) { rentals=[]; }
function saveRentals(){
  try{localStorage.setItem(RENTIK_RENTALS_KEY,JSON.stringify(rentals));}
  catch(e){toast('فضای ذخیره‌سازی مرورگر پر است؛ اطلاعات این نشست ممکن است باقی نماند.');}
}
function dateKey(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function dateFromKey(s){const p=String(s||'').split('-').map(Number);return p.length===3?new Date(p[0],p[1]-1,p[2]):null}
function addDaysKey(key,n){const d=dateFromKey(key);d.setDate(d.getDate()+n);return dateKey(d)}
function todayKey(){return dateKey(new Date())}
function rentalIsActive(r){return r&&r.startDate&&r.endDate&&!String(r.status||'').includes('بازگشت ثبت شد')}
function itemBookedDates(itemId){const set=new Set();rentals.forEach(r=>{
  if(!rentalIsActive(r)||Number(r.item&&r.item.id)!==Number(itemId))return;
  let d=r.startDate,guard=0;while(d<r.endDate&&guard++<370){set.add(d);d=addDaysKey(d,1)}
});return set}
let calendarMonth=new Date();calendarMonth.setDate(1);
let chosenStartDate='';
function renderBookingCalendar(){
 const host=document.getElementById('bookingCalendar');if(!host||!selectedItem)return;
 const y=calendarMonth.getFullYear(),m=calendarMonth.getMonth(),first=new Date(y,m,1),offset=(first.getDay()+1)%7;
 const daysInMonth=new Date(y,m+1,0).getDate(),booked=itemBookedDates(selectedItem.id),week=['ش','ی','د','س','چ','پ','ج'];
 const title=first.toLocaleDateString('fa-IR',{year:'numeric',month:'long'});
 let cells=week.map(x=>`<div class="rentik-weekday">${x}</div>`).join('');
 for(let i=0;i<offset;i++)cells+='<div class="rentik-day empty-day"></div>';
 for(let n=1;n<=daysInMonth;n++){
  const d=new Date(y,m,n),key=dateKey(d),past=key<todayKey(),busy=booked.has(key),disabled=past||busy;
  const selected=chosenStartDate===key;
  cells+=`<button type="button" class="rentik-day ${busy?'is-booked':''} ${past?'is-past':''} ${selected?'is-selected':''}" ${disabled?'disabled':''} data-date="${key}" aria-label="${key}${busy?' رزرو شده':''}">${n}</button>`;
 }
 host.innerHTML=`<div class="rentik-cal-head"><button type="button" id="calPrev" aria-label="ماه قبل">‹</button><strong>${title}</strong><button type="button" id="calNext" aria-label="ماه بعد">›</button></div><div class="rentik-cal-grid">${cells}</div><div class="rentik-legend"><span><i class="free-dot"></i> آزاد</span><span><i class="busy-dot"></i> رزرو شده</span><span><i class="chosen-dot"></i> انتخاب شما</span></div><div class="rentik-cal-help">تاریخ‌های رزرو‌شده برای این کالا قابل انتخاب نیستند.</div>`;
 host.querySelector('#calPrev').onclick=()=>{calendarMonth=new Date(y,m-1,1);renderBookingCalendar()};
 host.querySelector('#calNext').onclick=()=>{calendarMonth=new Date(y,m+1,1);renderBookingCalendar()};
 host.querySelectorAll('[data-date]').forEach(b=>b.addEventListener('click',()=>{
  chosenStartDate=b.dataset.date;
  const input=document.getElementById('startDate');if(input)input.value=chosenStartDate;
  updateRentalDatePreview();renderBookingCalendar();
 }));
}
function updateRentalDatePreview(){
 const start=document.getElementById('startDate'),daysEl=document.getElementById('days'),preview=document.getElementById('rentalDatePreview');
 if(!start||!daysEl||!preview)return;
 const count=Math.max(1,Math.min(90,Number(daysEl.value)||1));
 if(!start.value){preview.textContent='ابتدا یک روز آزاد را از تقویم انتخاب کنید.';return}
 preview.textContent=`از ${dateFromKey(start.value).toLocaleDateString('fa-IR')} تا ${dateFromKey(addDaysKey(start.value,count-1)).toLocaleDateString('fa-IR')} (${count} روز)`;
}
function rangeIsAvailable(itemId,start,days){
 if(!start||start<todayKey()||!Number.isInteger(days)||days<1||days>90)return false;
 const booked=itemBookedDates(itemId);for(let i=0;i<days;i++)if(booked.has(addDaysKey(start,i)))return false;
 return true;
}
const baseShowDetail=showDetail;
showDetail=function(id){
 baseShowDetail(id);
 chosenStartDate='';calendarMonth=new Date();calendarMonth.setDate(1);
 const detail=document.getElementById('detailBody');
 const oldReturn=document.getElementById('returnDate');if(oldReturn)oldReturn.closest('.field').style.display='none';
 const form=detail.querySelector('.form-grid');
 const calendar=document.createElement('section');calendar.className='rentik-booking';calendar.innerHTML=`<h4>📅 تقویم دسترس‌پذیری کالا</h4><p class="muted">روز شروع اجاره را انتخاب کن؛ روزهای رزروشده غیرفعال هستند.</p><div id="bookingCalendar"></div><div class="field" style="margin-top:12px"><label for="startDate">تاریخ شروع اجاره</label><input id="startDate" type="date" min="${todayKey()}"></div><div id="rentalDatePreview" class="notice green">ابتدا یک روز آزاد را از تقویم انتخاب کنید.</div>`;
 form.after(calendar);
 const daysEl=document.getElementById('days');daysEl.max='90';daysEl.addEventListener('input',updateRentalDatePreview);
 document.getElementById('startDate').addEventListener('change',e=>{chosenStartDate=e.target.value;const d=dateFromKey(chosenStartDate);if(d){calendarMonth=new Date(d.getFullYear(),d.getMonth(),1)}updateRentalDatePreview();renderBookingCalendar()});
 renderBookingCalendar();
};
const baseRentItem=rentItem;
rentItem=function(){
 if(!selectedItem)return;
 const days=Math.max(1,Math.min(90,Number(document.getElementById('days').value)||1));
 const start=document.getElementById('startDate')?.value||'';
 if(!start){toast('لطفاً تاریخ شروع را از تقویم انتخاب کنید.');return}
 if(!rangeIsAvailable(selectedItem.id,start,days)){toast('این بازه قبلاً رزرو شده یا تاریخ آن معتبر نیست؛ روز دیگری انتخاب کنید.');renderBookingCalendar();return}
 const end=addDaysKey(start,days);
 const total=selectedItem.price*days+selectedItem.deposit;
 pendingAction={type:'rent',item:selectedItem,days,total,startDate:start,endDate:end};
 closeModal('detailModal');
 document.getElementById('paySummary').innerHTML=`<b>خلاصه درخواست اجاره ${selectedItem.name}</b><br>شروع: ${dateFromKey(start).toLocaleDateString('fa-IR')}<br>پایان: ${dateFromKey(addDaysKey(end,-1)).toLocaleDateString('fa-IR')}<br>اجاره ${days} روز: ${money(selectedItem.price*days)}<br>ودیعه قابل استرداد: ${money(selectedItem.deposit)}<hr>مبلغ پرداخت نمایشی: <b>${money(total)}</b>`;
 openModal('payModal');
};
const baseCompletePayment=completePayment;
completePayment=function(){
 if(!pendingAction)return;
 if(pendingAction.type==='rent'){
  const p=pendingAction;
  if(!rangeIsAvailable(p.item.id,p.startDate,p.days)){toast('متأسفانه این بازه در همین فاصله رزرو شده است. دوباره تاریخ انتخاب کنید.');closeModal('payModal');return}
  rentals.push({...p,id:Date.now(),status:'در انتظار تحویل',before:false,after:false});
  pendingAction=null;closeModal('payModal');saveRentals();renderItems();renderRentals();toast('درخواست اجاره برای تاریخ انتخابی ثبت شد.');return;
 }
 baseCompletePayment();
};
const baseRenderRentals=renderRentals;
renderRentals=function(){baseRenderRentals();
 document.querySelectorAll('#rentalList .panel').forEach(panel=>{
  if(panel.querySelector('.rentik-date-info'))return;
  const heading=panel.querySelector('h3');if(!heading)return;
  const r=rentals.find(x=>heading.textContent.includes(x.item&&x.item.name));if(!r||!r.startDate)return;
  const info=document.createElement('div');info.className='notice rentik-date-info';
  info.innerHTML=`📅 شروع: <b>${dateFromKey(r.startDate).toLocaleDateString('fa-IR')}</b>　·　 پایان: <b>${dateFromKey(addDaysKey(r.endDate,-1)).toLocaleDateString('fa-IR')}</b>`;
  heading.parentElement.appendChild(info);
 });
};
const basePhotoStep=photoStep;
photoStep=function(id,step,input){basePhotoStep(id,step,input);saveRentals()};
const baseFinishRental=finishRental;
finishRental=function(id){baseFinishRental(id);saveRentals()};
/* ذخیره وضعیت‌های اجاره و به‌روزرسانی تقویم */
const calendarStyle=document.createElement('style');calendarStyle.textContent=`
.rentik-booking{border:1px solid var(--line);border-radius:16px;padding:15px;margin:16px 0;background:#fbfdfd}.rentik-booking h4{margin:0 0 5px;font-size:16px}.rentik-cal-head{display:flex;align-items:center;justify-content:space-between;margin:12px 0}.rentik-cal-head button{border:1px solid var(--line);background:white;border-radius:9px;width:36px;height:34px;font-size:22px;color:var(--primary)}.rentik-cal-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}.rentik-weekday{text-align:center;color:var(--muted);font-size:12px;padding:7px 0}.rentik-day{min-width:0;min-height:38px;border:1px solid #e4eceb;border-radius:9px;background:#fff;color:var(--ink);font-size:13px}.rentik-day:disabled{cursor:not-allowed}.rentik-day.is-booked{background:#fff0f1;color:#c63d4b;border-color:#f6d0d4;text-decoration:line-through}.rentik-day.is-past{background:#f2f4f7;color:#a5adba;border-color:#edf0f4}.rentik-day.is-selected{background:var(--primary);color:#fff;border-color:var(--primary);font-weight:900}.rentik-day.empty-day{border:0;background:transparent}.rentik-legend{display:flex;gap:14px;flex-wrap:wrap;margin:12px 0 5px;font-size:11px;color:var(--muted)}.rentik-legend span{display:flex;align-items:center;gap:5px}.rentik-legend i{width:9px;height:9px;border-radius:50%;display:inline-block}.free-dot{background:#d7e9e5}.busy-dot{background:#e45e68}.chosen-dot{background:#0f766e}.rentik-cal-help{font-size:11px;color:var(--muted)}
`;document.head.appendChild(calendarStyle);

/* ===== تأیید امن تحویل و بازگشت با کد یک‌بارمصرف (نسخه نمایشی محلی) ===== */
(function(){
 const previousCompletePayment=completePayment;
 function makeCode(){return String(Math.floor(100000+Math.random()*900000));}
 // Attach unique verification codes to each new rental before the existing save flow.
 completePayment=function(){
  if(pendingAction&&pendingAction.type==='rent'){
   pendingAction.deliveryCode=pendingAction.deliveryCode||makeCode();
   pendingAction.returnCode=pendingAction.returnCode||makeCode();
   pendingAction.deliveryConfirmed=false;
   pendingAction.returnConfirmed=false;
  }
  return previousCompletePayment();
 };
 // Migrate older saved rentals without breaking their booking history.
 rentals.forEach(r=>{if(!r.deliveryCode)r.deliveryCode=makeCode();if(!r.returnCode)r.returnCode=makeCode();if(typeof r.deliveryConfirmed!=='boolean')r.deliveryConfirmed=false;if(typeof r.returnConfirmed!=='boolean')r.returnConfirmed=String(r.status||'').includes('بازگشت ثبت شد')});
 saveRentals();
 const previousRenderRentals=renderRentals;
 renderRentals=function(){
  previousRenderRentals();
  const panels=[...document.querySelectorAll('#rentalList .panel')];
  panels.forEach(panel=>{
   if(panel.querySelector('.rentik-handoff'))return;
   const heading=panel.querySelector('h3');if(!heading)return;
   const r=rentals.find(x=>heading.textContent.includes(x.item&&x.item.name)&&!panel.dataset.rentalId);
   if(!r)return;
   panel.dataset.rentalId=String(r.id);
   const wrap=document.createElement('section');wrap.className='rentik-handoff';
   const delivered=!!r.deliveryConfirmed,returned=!!r.returnConfirmed;
   wrap.innerHTML=`<h4>🔐 تأیید تحویل و بازگشت</h4>
    <div class="rentik-code-row"><div><small>کد تحویل</small><strong>${r.deliveryCode}</strong></div><div><small>کد بازگشت</small><strong>${r.returnCode}</strong></div></div>
    <p class="muted">کد مربوط به هر مرحله را فقط هنگام تحویل حضوری به طرف مقابل اعلام کنید تا دو طرف از انجام مرحله مطمئن شوند.</p>
    <div class="rentik-handoff-status"><span class="${delivered?'ok':''}">${delivered?'✓ تحویل تأیید شد':'۱. در انتظار تأیید تحویل'}</span><span class="${returned?'ok':''}">${returned?'✓ بازگشت تأیید شد':'۲. در انتظار تأیید بازگشت'}</span></div>
    ${!delivered?`<button type="button" class="btn btn-primary" onclick="confirmRentikHandoff(${r.id},'delivery')">تأیید تحویل با کد</button>`:!returned?`<button type="button" class="btn btn-primary" onclick="confirmRentikHandoff(${r.id},'return')">تأیید بازگشت با کد</button>`:'<div class="notice green">فرآیند تحویل و بازگشت با موفقیت تأیید شد. آزادسازی ودیعه در این نسخه نمایشی است.</div>'}`;
   panel.appendChild(wrap);
  });
 };
 window.confirmRentikHandoff=function(id,step){
  const r=rentals.find(x=>Number(x.id)===Number(id));if(!r)return;
  if(step==='return'&&!r.deliveryConfirmed){toast('ابتدا باید تحویل کالا تأیید شود.');return}
  if(step==='return'&&(!r.before||!r.after)){toast('برای تأیید بازگشت، عکس وضعیت کالا قبل و بعد از اجاره را ثبت کنید.');return}
  const expected=step==='delivery'?r.deliveryCode:r.returnCode;
  const entered=window.prompt(step==='delivery'?'کد تحویل اعلام‌شده را وارد کنید:':'کد بازگشت اعلام‌شده را وارد کنید:');
  if(entered===null)return;
  if(String(entered).trim()!==String(expected)){toast('کد واردشده صحیح نیست.');return}
  if(step==='delivery'){
   r.deliveryConfirmed=true;r.status='کالا تحویل شد؛ در حال اجاره';
   toast('تحویل کالا با موفقیت تأیید شد.');
  }else{
   r.returnConfirmed=true;r.status='بازگشت ثبت شد؛ آماده بررسی ودیعه';
   toast('بازگشت کالا تأیید شد.');
  }
  saveRentals();renderRentals();
 };
 const style=document.createElement('style');style.textContent=`
 .rentik-handoff{margin-top:16px;padding:15px;border:1px solid #dcebe7;border-radius:14px;background:#f8fcfb}
 .rentik-handoff h4{margin:0 0 12px;font-size:15px}
 .rentik-code-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
 .rentik-code-row>div{background:#fff;border:1px dashed #9fc9bd;border-radius:11px;padding:10px;text-align:center}
 .rentik-code-row small{display:block;color:#758497;margin-bottom:4px}
 .rentik-code-row strong{font-size:22px;letter-spacing:3px;color:#0f766e}
 .rentik-handoff-status{display:flex;gap:9px;flex-wrap:wrap;margin:12px 0}
 .rentik-handoff-status span{font-size:12px;padding:7px 10px;border-radius:20px;background:#fff2e2;color:#96631a}
 .rentik-handoff-status span.ok{background:#e5f6ef;color:#16785f}
 @media(max-width:520px){.rentik-code-row{grid-template-columns:1fr}}
 `;document.head.appendChild(style);
})();

/* ===== سیستم امتیازدهی و دیدگاه‌های ثبت‌شده پس از اجاره ===== */
(function(){
  const REVIEW_STORAGE_KEY='rentik_reviews_v1';
  let reviews=[];
  try{const saved=JSON.parse(localStorage.getItem(REVIEW_STORAGE_KEY)||'[]');if(Array.isArray(saved))reviews=saved;}catch(e){reviews=[];}
  const saveReviews=()=>{try{localStorage.setItem(REVIEW_STORAGE_KEY,JSON.stringify(reviews));return true;}catch(e){toast('ذخیره نظر ممکن نشد؛ فضای مرورگر کافی نیست.');return false;}};
  const currentName=()=>String(window.rentikProfile&&window.rentikProfile.fullName||'کاربر رنتیک').trim();
  const safe=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const stars=n=>'★'.repeat(Math.max(0,Math.min(5,Number(n)||0)) )+'☆'.repeat(5-Math.max(0,Math.min(5,Number(n)||0)));
  const avgForItem=id=>{const list=reviews.filter(x=>Number(x.itemId)===Number(id));return list.length?list.reduce((s,x)=>s+Number(x.score),0)/list.length:null;};
  function updateListingRatings(){
    document.querySelectorAll('#itemGrid .card').forEach(card=>{
      const title=card.querySelector('h3');const rating=card.querySelector('.rating');if(!title||!rating)return;
      const item=items.find(x=>x.name===title.textContent.trim());if(!item)return;
      const list=reviews.filter(x=>Number(x.itemId)===Number(item.id));
      if(list.length){const avg=avgForItem(item.id);rating.textContent='★ '+avg.toFixed(1)+' · '+list.length+' نظر';}
    });
  }
  const priorRenderItems=renderItems;
  renderItems=function(){priorRenderItems();updateListingRatings();};

  function renderReceivedReviews(){
    const host=document.getElementById('profileContent');if(!host)return;
    const name=currentName();
    const received=reviews.filter(x=>x.ownerName===name).sort((a,b)=>b.createdAt-a.createdAt);
    if(!received.length){host.innerHTML='<div class="empty"><div style="font-size:38px">⭐</div><h3>هنوز نظری دریافت نکرده‌اید</h3><p>بعد از تکمیل اجاره‌هایی که شما صاحب کالای آن هستید، نظر اجاره‌کننده‌ها اینجا نمایش داده می‌شود.</p></div>';return;}
    const avg=received.reduce((s,x)=>s+Number(x.score),0)/received.length;
    host.innerHTML='<div class="review-summary"><strong>'+avg.toFixed(1)+'</strong><div><div class="review-stars-static">'+stars(Math.round(avg))+'</div><small>'+received.length+' نظر ثبت‌شده</small></div></div>'+received.map(x=>'<article class="review-card"><div class="review-card-head"><b>'+safe(x.authorName)+'</b><span class="review-stars-static">'+stars(x.score)+'</span></div><div class="muted" style="font-size:12px;margin:5px 0">'+safe(x.itemName)+' · '+new Date(x.createdAt).toLocaleDateString('fa-IR')+'</div><p>'+safe(x.text||'بدون متن')+'</p></article>').join('');
  }
  function updateProfileScore(){
    const name=currentName();const received=reviews.filter(x=>x.ownerName===name);const stat=document.querySelector('#profile .stats .stat:last-child');
    if(stat){const avg=received.length?received.reduce((s,x)=>s+Number(x.score),0)/received.length:0;stat.innerHTML='<strong>'+(received.length?avg.toFixed(1):'—')+'</strong><span class="muted">امتیاز کاربران · '+received.length+' نظر</span>';}
  }
  document.querySelectorAll('.profile-tabs .tab').forEach(btn=>btn.addEventListener('click',()=>{if(btn.dataset.tab==='reviews')renderReceivedReviews();}));

  function openReviewFor(r){
    if(!r||!r.returnConfirmed){toast('ثبت نظر پس از تأیید بازگشت کالا امکان‌پذیر است.');return;}
    if(r.reviewed||reviews.some(x=>String(x.rentalId)===String(r.id))){toast('برای این اجاره قبلاً نظر ثبت شده است.');return;}
    if(!window.rentikProfile||!window.rentikProfile.fullName){toast('برای ثبت نظر ابتدا پروفایل کاربری خود را بسازید.');showPage('profile');if(window.openProfileForm)window.openProfileForm();return;}
    activeReviewRental=r;reviewScore=5;
    const starsHost=document.getElementById('reviewStars');
    if(starsHost)starsHost.querySelectorAll('span').forEach(x=>x.classList.toggle('selected',Number(x.dataset.v)<=5));
    const text=document.getElementById('reviewText');if(text)text.value='';
    const modal=document.getElementById('reviewModal');
    if(modal){let hint=modal.querySelector('.review-target');if(!hint){hint=document.createElement('div');hint.className='notice green review-target';modal.querySelector('.review-stars').before(hint);}hint.textContent='ثبت نظر درباره تجربه اجاره «'+(r.item&&r.item.name||'کالا')+'» و صاحب کالا: '+(r.item&&r.item.owner||'کاربر رنتیک');}
    openModal('reviewModal');
  }
  window.submitReview=function(){
    const r=activeReviewRental;if(!r)return;
    if(!r.returnConfirmed){toast('ابتدا بازگشت کالا باید با کد تأیید شود.');return;}
    if(r.reviewed||reviews.some(x=>String(x.rentalId)===String(r.id))){toast('برای این اجاره قبلاً نظر ثبت شده است.');closeModal('reviewModal');return;}
    const text=(document.getElementById('reviewText')?.value||'').trim();
    if(text.length>600){toast('متن نظر حداکثر ۶۰۰ کاراکتر باشد.');return;}
    const item=r.item||{};
    const record={id:'rev_'+r.id,rentalId:r.id,itemId:item.id,itemName:item.name||'کالا',ownerName:item.owner||'کاربر رنتیک',authorName:currentName(),score:Math.max(1,Math.min(5,Number(reviewScore)||5)),text,createdAt:Date.now()};
    reviews.push(record);
    if(!saveReviews()){reviews.pop();return;}
    r.reviewed=true;r.reviewId=record.id;saveRentals();
    closeModal('reviewModal');activeReviewRental=null;
    renderRentals();renderItems();updateProfileScore();
    toast('امتیاز و نظر شما با موفقیت ثبت شد.');
  };
  document.querySelectorAll('#reviewStars span').forEach(s=>s.addEventListener('click',()=>{
    reviewScore=Number(s.dataset.v);document.querySelectorAll('#reviewStars span').forEach(x=>x.classList.toggle('selected',Number(x.dataset.v)<=reviewScore));
  }));

  // بازنویسی تکمیل بازگشت: تا پیش از تأیید کد بازگشت، نظرخواهی فعال نمی‌شود.
  window.finishRental=function(id){
    const r=rentals.find(x=>Number(x.id)===Number(id));if(!r)return;
    if(!r.before||!r.after){toast('برای تکمیل بازگشت، عکس قبل و بعد از اجاره را ثبت کنید.');return;}
    if(!r.returnConfirmed){toast('ابتدا بازگشت کالا را با کد بازگشت تأیید کنید.');return;}
    r.status='بازگشت ثبت شد؛ آماده بررسی ودیعه';saveRentals();renderRentals();
    if(!r.reviewed)openReviewFor(r);else toast('این اجاره قبلاً امتیازدهی شده است.');
  };

  const priorRenderRentals=renderRentals;
  renderRentals=function(){
    priorRenderRentals();
    document.querySelectorAll('#rentalList .panel[data-rental-id]').forEach(panel=>{
      const legacyFinish=panel.querySelector('button[onclick^="finishRental("]');if(legacyFinish)legacyFinish.remove();
      const r=rentals.find(x=>String(x.id)===panel.dataset.rentalId);if(!r)return;
      const old=panel.querySelector('.rentik-review-action');if(old)old.remove();
      if(r.returnConfirmed){
        const area=document.createElement('div');area.className='rentik-review-action';area.style.marginTop='12px';
        if(r.reviewed||reviews.some(x=>String(x.rentalId)===String(r.id))){area.innerHTML='<div class="notice green">✓ نظر شما برای این اجاره ثبت شده است.</div>';}
        else{const b=document.createElement('button');b.type='button';b.className='btn btn-primary';b.textContent='⭐ ثبت امتیاز و نظر درباره صاحب کالا';b.addEventListener('click',()=>openReviewFor(r));area.appendChild(b);}
        panel.appendChild(area);
      }
    });
  };

  const reviewStyle=document.createElement('style');reviewStyle.textContent=`
    .review-summary{display:flex;align-items:center;gap:14px;background:#f0f8f6;border-radius:16px;padding:16px;margin-bottom:14px}
    .review-summary>strong{font-size:32px;color:#0f766e}
    .review-summary small{color:#758497}
    .review-stars-static{color:#d99a24;letter-spacing:2px;white-space:nowrap}
    .review-card{background:#fff;border:1px solid var(--line);border-radius:15px;padding:15px;margin:10px 0}
    .review-card-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
    .review-card p{line-height:1.9;margin:8px 0 0;overflow-wrap:anywhere}
    .review-target{margin:10px 0}
  `;document.head.appendChild(reviewStyle);
  updateProfileScore();updateListingRatings();
})();


/* ===== تعهدنامه نمایشی ودیعه + پنل مدیریت ===== */
(function(){
 const REPORTS_KEY='rentik_admin_reports_v1';
 const ADMIN_DEPOSITS_KEY='rentik_admin_deposits_v1';
 const BLOCKED_KEY='rentik_admin_blocked_users_v1';
 const TERMS_VERSION='rentik-deposit-terms-v1';
 const safeText=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const read=(key,def)=>{try{const v=JSON.parse(localStorage.getItem(key)||'null');return v==null?def:v}catch(e){return def}};
 const write=(key,val)=>{try{localStorage.setItem(key,JSON.stringify(val));return true}catch(e){toast('ذخیره‌سازی در مرورگر انجام نشد.');return false}};
 let reports=read(REPORTS_KEY,[]), depositStates=read(ADMIN_DEPOSITS_KEY,{}), blocked=read(BLOCKED_KEY,[]);
 let activeAdminTab='overview';

 // Attach a clear, explicit demo-only agreement to the rental payment screen.
 const oldRentItem=window.rentItem;
 window.rentItem=function(){oldRentItem();if(!pendingAction||pendingAction.type!=='rent')return;
   const summary=document.getElementById('paySummary');if(!summary)return;
   let box=document.getElementById('depositTermsBox');
   if(!box){box=document.createElement('section');box.id='depositTermsBox';box.className='deposit-terms';summary.after(box);}
   box.innerHTML=`<h4>🛡️ تعهدنامه ودیعه رنتیک</h4>
    <p>ودیعه، مبلغ تضمینی توافق‌شده میان اجاره‌کننده و اجاره‌دهنده است. رنتیک در این نسخه صرفاً اطلاعات و وضعیت ودیعه را به‌صورت نمایشی ثبت می‌کند.</p>
    <ul><li>این نسخه هیچ وجه واقعی دریافت یا نگهداری نمی‌کند.</li><li>پرداخت و بازپرداخت واقعی از طریق درگاه بانکی انجام نمی‌شود.</li><li>در محصول واقعی، شرایط نگهداری، کسر و بازپرداخت ودیعه باید پیش از راه‌اندازی به‌صورت حقوقی و مالی بررسی و اعلام شود.</li></ul>
    <label class="terms-check"><input id="depositTermsAccepted" type="checkbox"> مطالعه کردم و می‌پذیرم که این پرداخت و وضعیت ودیعه در نسخه فعلی صرفاً نمایشی است.</label>`;
   const payBtn=document.querySelector('#payModal button[onclick="completePayment()"]');if(payBtn){payBtn.disabled=true;payBtn.dataset.termsLock='1';payBtn.style.opacity='.5';payBtn.style.cursor='not-allowed';}
   const check=document.getElementById('depositTermsAccepted');check.addEventListener('change',()=>{if(payBtn){payBtn.disabled=!check.checked;payBtn.style.opacity=check.checked?'1':'.5';payBtn.style.cursor=check.checked?'pointer':'not-allowed';}});
 };
 const oldComplete=window.completePayment;
 window.completePayment=function(){if(pendingAction&&pendingAction.type==='rent'){
   const check=document.getElementById('depositTermsAccepted');if(!check||!check.checked){toast('برای ادامه، تعهدنامه نمایشی ودیعه را تأیید کنید.');return;}
   pendingAction.depositStatus='پرداخت نمایشی ثبت شد';pendingAction.termsAccepted=true;pendingAction.termsAcceptedAt=Date.now();
  }
  oldComplete();
  const payBtn=document.querySelector('#payModal button[onclick="completePayment()"]');if(payBtn){payBtn.disabled=false;payBtn.style.opacity='1';payBtn.style.cursor='pointer';}
  const terms=document.getElementById('depositTermsBox');if(terms)terms.remove();
 };
 const oldClose=window.closeModal;
 window.closeModal=function(id){if(id==='payModal'){const b=document.querySelector('#payModal button[onclick="completePayment()"]');if(b){b.disabled=false;b.style.opacity='1';b.style.cursor='pointer';}const t=document.getElementById('depositTermsBox');if(t)t.remove();}oldClose(id)};

 // Persist reports so the demo admin panel can review and resolve them.
 window.submitReport=function(){
   const text=(document.getElementById('reportText')?.value||'').trim();if(!text){toast('لطفاً شرح مشکل را بنویسید.');return;}
   reports.unshift({id:Date.now(),type:document.getElementById('reportType')?.value||'سایر موارد',text,createdAt:Date.now(),status:'در انتظار بررسی',reporter:(window.rentikProfile&&window.rentikProfile.fullName)||'کاربر رنتیک'});
   write(REPORTS_KEY,reports);closeModal('reportModal');document.getElementById('reportText').value='';toast('گزارش در همین مرورگر ثبت شد.');renderAdmin();
 };

 function allUsers(){const names=new Set();items.forEach(x=>x.owner&&names.add(x.owner));rentals.forEach(r=>{if(r.item&&r.item.owner)names.add(r.item.owner)});const me=window.rentikProfile&&window.rentikProfile.fullName;if(me)names.add(me);return [...names];}
 function setAdminTab(tab){activeAdminTab=tab;renderAdmin();}
 function card(label,value,sub){return `<div class="stat"><strong>${value}</strong><span class="muted">${label}</span>${sub?`<small class="muted" style="display:block;margin-top:5px">${sub}</small>`:''}</div>`}
 function renderOverview(){
  const waiting=rentals.filter(r=>!r.returnConfirmed).length;
  const refund=rentals.filter(r=>r.returnConfirmed).length;
  return `<div class="stats admin-stats">${card('تعداد کاربران',allUsers().length,'بر اساس داده‌های محلی')}${card('آگهی‌ها',items.length,'آگهی‌های موجود در این مرورگر')}${card('اجاره‌ها',rentals.length,'درخواست‌های ثبت‌شده')}${card('گزارش‌های باز',reports.filter(x=>x.status!=='رسیدگی شد').length,'نیازمند بررسی مدیر')}${card('ودیعه در جریان',waiting,'مبالغ واقعی دریافت نشده‌اند')}${card('در انتظار تعیین تکلیف',refund,'پس از ثبت بازگشت کالا')}</div>
  <div class="panel" style="margin-top:14px"><h3>خلاصه وضعیت ودیعه‌ها</h3><p class="muted">در این نسخه فقط وضعیت گردش ودیعه ثبت می‌شود؛ هیچ وجهی در حساب رنتیک نگهداری نمی‌شود.</p>${rentals.length?rentals.map(r=>`<div class="admin-row"><div><b>${safeText(r.item?.name||'کالا')}</b><small>${safeText(r.item?.owner||'')}</small></div><div><b>${money(r.item?.deposit||0)}</b><small>${safeText(depositStates[r.id]||r.depositStatus|| (r.returnConfirmed?'در انتظار تعیین تکلیف':'در جریان اجاره'))}</small></div></div>`).join(''):'<div class="empty">هنوز اجاره‌ای ثبت نشده است.</div>'}</div>`;
 }
 function renderRentalsAdmin(){return `<div class="panel"><h3>مدیریت اجاره‌ها و وضعیت ودیعه</h3>${rentals.length?rentals.map(r=>`<div class="admin-row admin-row-wrap"><div><b>${safeText(r.item?.name||'کالا')}</b><small>شناسه ${r.id} · ${safeText(r.item?.owner||'')}</small><small>ودیعه: ${money(r.item?.deposit||0)} · ${safeText(r.status||'')}</small></div><div class="admin-actions"><select aria-label="وضعیت ودیعه" onchange="adminSetDeposit(${r.id},this.value)"><option ${((depositStates[r.id]||r.depositStatus||'')==='پرداخت نمایشی ثبت شد')?'selected':''}>پرداخت نمایشی ثبت شد</option><option ${((depositStates[r.id]||'')==='در انتظار بازگشت کالا')?'selected':''}>در انتظار بازگشت کالا</option><option ${((depositStates[r.id]||'')==='در انتظار بررسی مدیر')?'selected':''}>در انتظار بررسی مدیر</option><option ${((depositStates[r.id]||'')==='بازپرداخت نمایشی تأیید شد')?'selected':''}>بازپرداخت نمایشی تأیید شد</option><option ${((depositStates[r.id]||'')==='نیازمند بررسی اختلاف')?'selected':''}>نیازمند بررسی اختلاف</option></select><button class="btn btn-light" onclick="adminRentalDetails(${r.id})">جزئیات</button></div></div>`).join(''):'<div class="empty">هنوز اجاره‌ای ثبت نشده است.</div>'}</div>`}
 function renderListings(){return `<div class="panel"><h3>مدیریت آگهی‌ها</h3>${items.length?items.map(x=>`<div class="admin-row"><div><b>${x.icon||'📦'} ${safeText(x.name)}</b><small>${safeText(x.owner)} · ${money(x.price)} / روز · ودیعه ${money(x.deposit)}</small></div><div class="admin-actions"><button class="btn btn-light" onclick="adminToggleVip(${x.id})">${x.vip?'حذف VIP':'فعال‌سازی VIP'}</button><button class="btn btn-danger" onclick="adminDeleteItem(${x.id})">حذف آگهی</button></div></div>`).join(''):'<div class="empty">آگهی‌ای وجود ندارد.</div>'}</div>`}
 function renderReports(){return `<div class="panel"><h3>گزارش‌ها و اختلافات کاربران</h3>${reports.length?reports.map(x=>`<div class="admin-row admin-row-wrap"><div><b>${safeText(x.type)}</b><small>${safeText(x.reporter)} · ${new Date(x.createdAt).toLocaleDateString('fa-IR')}</small><p style="margin:8px 0;line-height:1.8">${safeText(x.text)}</p><small>وضعیت: ${safeText(x.status)}</small></div><div class="admin-actions"><button class="btn ${x.status==='رسیدگی شد'?'btn-light':'btn-primary'}" onclick="adminResolveReport(${x.id})">${x.status==='رسیدگی شد'?'رسیدگی شد':'علامت‌گذاری به‌عنوان رسیدگی‌شده'}</button></div></div>`).join(''):'<div class="empty">گزارشی ثبت نشده است.</div>'}</div>`}
 function renderUsers(){const users=allUsers();return `<div class="panel"><h3>کاربران شناسایی‌شده در داده‌های محلی</h3><div class="notice gold">این فهرست احراز هویت واقعی نیست؛ فقط نام‌های موجود در آگهی‌ها، اجاره‌ها و پروفایل همین مرورگر را نشان می‌دهد.</div>${users.length?users.map(name=>`<div class="admin-row"><div><b>${safeText(name)}</b><small>${blocked.includes(name)?'وضعیت نمایشی: مسدود':'وضعیت نمایشی: فعال'}</small></div><button class="btn ${blocked.includes(name)?'btn-light':'btn-danger'}" onclick="adminToggleUser('${encodeURIComponent(name)}')">${blocked.includes(name)?'رفع مسدودی نمایشی':'مسدودسازی نمایشی'}</button></div>`).join(''):'<div class="empty">کاربری پیدا نشد.</div>'}</div>`}
 function renderReviews(){const list=read('rentik_reviews_v1',[]);return `<div class="panel"><h3>نظرات و امتیازها</h3>${list.length?list.slice().sort((a,b)=>b.createdAt-a.createdAt).map(x=>`<div class="admin-row admin-row-wrap"><div><b>${'★'.repeat(Number(x.score)||0)} ${safeText(x.itemName)}</b><small>${safeText(x.authorName)} برای ${safeText(x.ownerName)}</small><p style="margin:7px 0">${safeText(x.text||'بدون متن')}</p></div><button class="btn btn-danger" onclick="adminDeleteReview('${encodeURIComponent(x.id)}')">حذف نظر</button></div>`).join(''):'<div class="empty">هنوز نظری ثبت نشده است.</div>'}</div>`}
 window.renderAdmin=function(){const host=document.getElementById('adminDashboard');if(!host)return;const tabs=[['overview','نمای کلی'],['rentals','اجاره و ودیعه'],['listings','آگهی‌ها'],['users','کاربران'],['reports','گزارش‌ها'],['reviews','نظرات']];let body=activeAdminTab==='overview'?renderOverview():activeAdminTab==='rentals'?renderRentalsAdmin():activeAdminTab==='listings'?renderListings():activeAdminTab==='users'?renderUsers():activeAdminTab==='reports'?renderReports():renderReviews();host.innerHTML=`<div class="admin-tabs">${tabs.map(([id,label])=>`<button class="tab ${activeAdminTab===id?'active':''}" onclick="adminTab('${id}')">${label}</button>`).join('')}</div>${body}`;};
 window.adminTab=setAdminTab;
 window.adminSetDeposit=function(id,value){depositStates[id]=value;const r=rentals.find(x=>Number(x.id)===Number(id));if(r)r.depositStatus=value;write(ADMIN_DEPOSITS_KEY,depositStates);if(typeof saveRentals==='function')saveRentals();toast('وضعیت ودیعه به‌صورت نمایشی تغییر کرد.');renderAdmin();};
 window.adminRentalDetails=function(id){const r=rentals.find(x=>Number(x.id)===Number(id));if(!r)return;alert('کالا: '+(r.item?.name||'')+'\nودیعه: '+(r.item?.deposit||0)+' تومان\nوضعیت: '+(depositStates[id]||r.depositStatus||r.status)+'\nتأیید تحویل: '+(r.deliveryConfirmed?'بله':'خیر')+'\nتأیید بازگشت: '+(r.returnConfirmed?'بله':'خیر')+'\n\nاین اطلاعات صرفاً نمایشی است.');};
 window.adminToggleVip=function(id){const x=items.find(x=>Number(x.id)===Number(id));if(!x)return;x.vip=!x.vip;renderItems();renderAdmin();};
 window.adminDeleteItem=function(id){if(!confirm('این آگهی از فهرست محلی حذف شود؟'))return;items=items.filter(x=>Number(x.id)!==Number(id));renderItems();renderAdmin();toast('آگهی از نسخه محلی حذف شد.');};
 window.adminResolveReport=function(id){const x=reports.find(x=>Number(x.id)===Number(id));if(x){x.status='رسیدگی شد';write(REPORTS_KEY,reports);renderAdmin();}};
 window.adminToggleUser=function(encoded){const name=decodeURIComponent(encoded);blocked=blocked.includes(name)?blocked.filter(x=>x!==name):[...blocked,name];write(BLOCKED_KEY,blocked);renderAdmin();toast('وضعیت کاربر در پیش‌نمایش تغییر کرد.');};
 window.adminDeleteReview=function(encoded){const id=decodeURIComponent(encoded);if(!confirm('این نظر از حافظه همین مرورگر حذف شود؟'))return;const list=read('rentik_reviews_v1',[]).filter(x=>String(x.id)!==id);write('rentik_reviews_v1',list);if(typeof renderItems==='function')renderItems();renderAdmin();toast('نظر از نسخه محلی حذف شد.');};
 // Owner-only demo access. This is a front-end lock for the prototype, not production authentication.
 const OWNER_PASSWORD='Rentik@1405'; // Change this value before sharing the project.
 const OWNER_SESSION_KEY='rentik_owner_session_v1';
 let ownerUnlocked=sessionStorage.getItem(OWNER_SESSION_KEY)==='authorized';
 function syncOwnerUI(){
  document.querySelectorAll('[data-page="admin"]').forEach(el=>{el.style.display=ownerUnlocked?'':'none';});
  const adminPage=document.getElementById('admin');
  if(adminPage)adminPage.hidden=!ownerUnlocked;
  const entry=document.getElementById('ownerLoginEntry');
  if(entry)entry.textContent=ownerUnlocked?'ورود به پنل مدیریت':'ورود مالک';
 }
 function openOwnerLogin(){
  let modal=document.getElementById('ownerLoginModal');
  if(!modal){
   modal=document.createElement('div');modal.id='ownerLoginModal';modal.className='modal-back';
   modal.innerHTML='<div class="modal owner-login-modal"><div class="modal-head"><h3>ورود مالک رنتیک</h3><button class="close" type="button" id="ownerLoginClose">×</button></div><p class="muted" style="line-height:1.9">این بخش فقط برای مالک سایت است. رمز عبور مدیریت را وارد کنید.</p><form id="ownerLoginForm"><div class="field"><label for="ownerPasswordInput">رمز عبور مدیریت</label><input id="ownerPasswordInput" type="password" autocomplete="current-password" required placeholder="رمز عبور"></div><p id="ownerLoginError" class="notice gold" style="display:none">رمز عبور واردشده صحیح نیست.</p><button class="btn btn-primary" type="submit" style="width:100%;margin-top:14px">ورود به پنل مدیریت</button></form></div>';
   document.body.appendChild(modal);
   document.getElementById('ownerLoginClose').addEventListener('click',()=>closeModal('ownerLoginModal'));
   modal.addEventListener('mousedown',e=>{if(e.target===modal)closeModal('ownerLoginModal')});
   document.getElementById('ownerLoginForm').addEventListener('submit',e=>{
    e.preventDefault();const val=document.getElementById('ownerPasswordInput').value;
    if(val!==OWNER_PASSWORD){document.getElementById('ownerLoginError').style.display='block';return;}
    ownerUnlocked=true;sessionStorage.setItem(OWNER_SESSION_KEY,'authorized');syncOwnerUI();closeModal('ownerLoginModal');document.getElementById('ownerPasswordInput').value='';window.showPage('admin');
   });
  }
  document.getElementById('ownerLoginError').style.display='none';document.getElementById('ownerPasswordInput').value='';openModal('ownerLoginModal');
  setTimeout(()=>document.getElementById('ownerPasswordInput')?.focus(),80);
 }
 window.openOwnerLogin=openOwnerLogin;
 window.rentikOwnerLogout=function(){ownerUnlocked=false;sessionStorage.removeItem(OWNER_SESSION_KEY);syncOwnerUI();window.showPage('home');toast('از پنل مدیریت خارج شدید.');};
 const priorShowPage=window.showPage;
 window.showPage=function(id){
  if(id==='admin'&&!ownerUnlocked){openOwnerLogin();return;}
  if(id==='admin'&&document.getElementById('admin'))document.getElementById('admin').hidden=false;
  priorShowPage(id);if(id==='admin')renderAdmin();
 };
 syncOwnerUI();
 const style=document.createElement('style');style.textContent=`
 .deposit-terms{border:1px solid #cfe6df;background:#f5fbf9;border-radius:14px;padding:15px;margin:14px 0;color:#314b48;line-height:1.9;font-size:13px}.deposit-terms h4{margin:0 0 8px;color:#0f766e}.deposit-terms ul{padding-right:20px;margin:8px 0}.terms-check{display:flex;gap:9px;align-items:flex-start;margin-top:12px;padding:10px;background:white;border-radius:10px;font-weight:800}.terms-check input{margin-top:6px;min-width:18px;min-height:18px;accent-color:#0f766e}
 .admin-tabs{display:flex;gap:7px;flex-wrap:wrap;margin:16px 0}.admin-tabs .tab{border:1px solid var(--line);background:white}.admin-row{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:13px 0;border-bottom:1px solid var(--line)}.admin-row:last-child{border-bottom:0}.admin-row>div:first-child{min-width:0}.admin-row small{display:block;color:var(--muted);margin-top:4px}.admin-row-wrap{align-items:flex-start;flex-wrap:wrap}.admin-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.admin-actions select{max-width:230px;border:1px solid var(--line);border-radius:10px;padding:9px;background:#fff}.admin-stats{grid-template-columns:repeat(3,minmax(0,1fr))}
 @media(max-width:650px){.admin-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.admin-row{align-items:flex-start;flex-direction:column}.admin-actions{width:100%}.admin-actions select{max-width:100%;flex:1}}
 `;document.head.appendChild(style);
 renderAdmin();
})();
