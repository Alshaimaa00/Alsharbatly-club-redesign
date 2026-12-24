{
const $=s=>document.querySelector(s);

/* ===== موشن الطاقية والفواكه ===== */
const NV='#1F2B7B',W='#fff';
const SH={
apple:[['M50 30 C40 20 18 22 16 44 C14 66 30 88 42 88 C46 88 48 85 50 85 C52 85 54 88 58 88 C70 88 86 66 84 44 C82 22 60 20 50 30Z','#E0323F',1],['M50 30 C50 22 52 16 56 12','none'],['M54 22 C60 10 74 10 80 14 C74 22 62 25 54 22Z','#4FAF32'],['M28 44 C28 36 33 31 39 30','none',0,W]],
gold:[['M50 30 C40 20 18 22 16 44 C14 66 30 88 42 88 C46 88 48 85 50 85 C52 85 54 88 58 88 C70 88 86 66 84 44 C82 22 60 20 50 30Z','#F6C341',1],['M62 40 C74 42 80 54 78 66 C70 60 64 52 62 40Z','#F08A4B',0,'none'],['M50 30 C50 22 52 16 56 12','none'],['M54 22 C60 10 74 10 80 14 C74 22 62 25 54 22Z','#4FAF32'],['M28 44 C28 36 33 31 39 30','none',0,W]],
strawberry:[['M50 92 C30 80 16 56 22 40 C28 28 44 30 50 34 C56 30 72 28 78 40 C84 56 70 80 50 92Z','#E0323F',1],['M28 34 L42 30 L50 16 L58 30 L72 34 L58 40 L50 36 L42 40Z','#4FAF32'],['M36 50 l2 4 M52 48 l2 4 M66 52 l-2 4 M42 64 l2 4 M58 66 l-2 4 M50 78 l0 4','none',0,W]],
orange:[['M50 22 C70 22 86 38 86 58 C86 78 70 92 50 92 C30 92 14 78 14 58 C14 38 30 22 50 22Z','#F39A2B',1],['M50 22 C52 12 60 8 70 8 C68 18 60 22 50 22Z','#4FAF32'],['M30 50 C32 42 38 36 46 34','none',0,W],['M60 70 l1 1 M68 58 l1 1 M54 82 l1 1','none']],
lemon:[['M12 52 C18 30 40 22 60 26 C74 28 86 40 90 50 C86 70 64 80 44 78 C28 76 16 66 12 52Z','#F7D23E',1],['M30 46 C36 38 46 34 54 34','none',0,W]],
banana:[['M16 30 C20 64 46 86 84 80 C90 79 92 73 86 70 C58 70 38 54 30 26 C28 20 18 22 16 30Z','#F7D23E',1],['M86 70 C90 73 90 79 84 80Z','#1F2B7B'],['M16 30 C12 22 16 14 24 12 L30 16 C26 20 28 24 30 26Z','#8A6A2E'],['M34 48 C42 62 54 70 68 72','none',0,W]],
grapes:[['M50 24 C50 16 54 10 60 6','none'],['M54 14 C62 4 76 6 80 12 C72 20 62 20 54 14Z','#4FAF32'],['M38 34 a10 10 0 1 0 0.1 0Z M60 34 a10 10 0 1 0 0.1 0Z M28 50 a10 10 0 1 0 0.1 0Z M49 50 a10 10 0 1 0 0.1 0Z M70 50 a10 10 0 1 0 0.1 0Z M38 66 a10 10 0 1 0 0.1 0Z M60 66 a10 10 0 1 0 0.1 0Z M49 82 a10 10 0 1 0 0.1 0Z','#8CCB5E',1]],
cherry:[['M34 64 C34 44 44 24 58 12 M66 66 C64 46 62 28 58 12','none'],['M58 12 C66 4 80 6 84 12 C76 18 66 18 58 12Z','#4FAF32'],['M34 58 a14 14 0 1 0 0.1 0Z M66 60 a14 14 0 1 0 0.1 0Z','#E0323F',1],['M26 70 C26 64 30 60 34 60','none',0,W]],
rose:[['M50 62 C50 78 48 90 46 98','none'],['M48 80 C36 70 22 74 18 82 C30 90 42 88 48 80Z M50 86 C60 76 76 78 80 86 C68 94 56 92 50 86Z','#4FAF32'],['M50 14 C70 14 84 28 84 44 C84 60 70 70 50 70 C30 70 16 60 16 44 C16 28 30 14 50 14Z','#F06A8C',1],['M50 40 C56 36 60 46 52 48 C42 50 40 38 48 32 C60 26 70 42 62 52 C54 62 34 58 30 44 C28 34 34 24 44 22','none']],
daisy:[['M50 8 C58 8 60 30 50 36 C40 30 42 8 50 8Z M50 92 C42 92 40 70 50 64 C60 70 58 92 50 92Z M8 50 C8 42 30 40 36 50 C30 60 8 58 8 50Z M92 50 C92 58 70 60 64 50 C70 40 92 42 92 50Z M20 20 C26 14 42 32 38 38 C32 42 14 26 20 20Z M80 80 C74 86 58 68 62 62 C68 58 86 74 80 80Z M80 20 C86 26 68 42 62 38 C58 32 74 14 80 20Z M20 80 C14 74 32 58 38 62 C42 68 26 86 20 80Z','#fff',1],['M50 38 a12 12 0 1 0 0.1 0Z','#F7D23E']],
lettuce:[['M18 80 C8 60 16 30 38 20 C44 10 60 10 64 18 C84 24 94 50 84 70 C80 82 64 90 50 88 C38 92 24 88 18 80Z','#6CC04A',1],['M50 86 C50 64 52 44 56 26 M50 64 C42 56 34 52 26 52 M52 50 C60 44 68 42 76 44','none',0,W]],
leaf:[['M10 70 C20 30 60 14 90 20 C84 56 50 80 10 70Z','#4FAF32',1],['M18 64 C40 50 60 38 80 26','none',0,W]]
};
function sym(id,parts){return `<symbol id="f-${id}" viewBox="-12 -12 124 124" overflow="visible">`+parts.filter(p=>p[2]).map(p=>`<path d="${p[0]}" fill="${W}" stroke="${W}" stroke-width="14" stroke-linejoin="round"/>`).join('')+parts.map(p=>`<path d="${p[0]}" fill="${p[1]}" stroke="${p[3]||NV}" stroke-width="${p[3]===W?5:4}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')+'</symbol>'}
$('#fruitDefs').innerHTML=Object.entries(SH).map(([k,v])=>sym(k,v)).join('');
/* x,y = موقع الاستقرار من مركز الشاشة (vw, vh) — s = الحجم */
const ITEMS=[
['apple',-36,-20,1.25,-1],['rose',39,-4,1.2,1],['orange',-42,10,1.05,-1],['lettuce',44,18,1.1,1],
['strawberry',-24,-2,.85,-1],['cherry',25,2,.85,1],['banana',-34,32,1.05,-1],['gold',31,36,1,1],
['grapes',-46,-38,.95,-1],['daisy',-27,-40,.85,1],['lemon',-17,12,.7,-1],['leaf',16,12,.6,1],['rose',-47,38,.8,-1],['leaf',47,40,.65,1]];
const itemsEl=$('#items');
itemsEl.innerHTML=ITEMS.map(i=>`<div class="it" style="--s:calc(clamp(58px,9vw,132px) * ${i[3]})"><svg viewBox="0 0 100 100"><use href="#f-${i[0]}"/></svg></div>`).join('');
const its=[...itemsEl.children];
$('#rays').innerHTML=Array.from({length:12},(_,k)=>{const a=k/12*Math.PI*2;return `<line x1="${Math.cos(a)*30}" y1="${Math.sin(a)*30}" x2="${Math.cos(a)*80}" y2="${Math.sin(a)*80}" stroke="${k%2?'#FFE08A':'#fff'}" stroke-width="7" stroke-linecap="round"/>`}).join('');
const cl=v=>Math.min(1,Math.max(0,v)),seg=(t,a,b)=>cl((t-a)/(b-a)),lerp=(a,b,p)=>a+(b-a)*p;
const oCub=p=>1-Math.pow(1-p,3),oBack=p=>{const c=1.7;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)},iOut=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const oBounce=p=>{const n=7.5625,d=2.75;if(p<1/d)return n*p*p;if(p<2/d)return n*(p-=1.5/d)*p+.75;if(p<2.5/d)return n*(p-=2.25/d)*p+.9375;return n*(p-=2.625/d)*p+.984375};
const intro=$('#top'),svgB=$('#boySvg'),capL=$('#capL'),headL=$('#headL'),words=[...document.querySelectorAll('.w')],hl=$('#headline'),rays=$('#rays'),hint=$('#hint');
const glow=$('#glow'),wipe=$('#wipe'),confEl=$('#conf');confEl.innerHTML=Array.from({length:30},(_,k)=>`<i class="${k%3?'':'st'}" style="background:${['#FFE08A','#fff','#4FAF32','#F06A8C','#F39A2B'][k%5]}"></i>`).join('');const confs=[...confEl.children];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let cur=0,mx=0,my=0;
const heroT=SA.track(intro);function target(){return heroT.get()}
function frame(now){
const tg=target();cur=reduce?tg:cur+(tg-cur)*.1;const t=cur,T=now/1000;
/* أداء: لو الهيرو برّا الشاشة وما فيه حركة باقية، لا نكتب على الصفحة */
if(Math.abs(tg-cur)<1e-4&&!heroT.onScreen(80))return;
const R=svgB.getBoundingClientRect(),u=R.width/250,cx=R.left+(114+10)*u,cy=R.top+52*u;
const vw=innerWidth/100,vh=innerHeight/100;
/* الكلمات */
const wo=seg(t,.05,.2);words.forEach((w,i)=>{const d=i%2?-1:1;w.style.transform=`translate(${d*-oCub(wo)*110}vw,${mx*14}px)`;w.style.opacity=wo>.97?0:1-wo;w.style.visibility=wo>.97?'hidden':'visible'});
hint&&(hint.style.opacity=1-seg(t,0,.03));
/* الراس يتنفس */
const squash=seg(t,.1,.17)*(1-seg(t,.17,.2));
headL.setAttribute('transform',`translate(0 ${Math.sin(T*2)*1.2+squash*4}) scale(1 ${1-squash*.03})`);
/* الطاقية: ترتفع شوي، تطلع الفواكه، ترجع لراسه */
let dx=0,dy=0,rot=0,hg=0;
const mob=innerWidth<700,shake=seg(t,.06,.13)*(1-seg(t,.13,.14));
const up=oBack(seg(t,.13,.22)),down=oBounce(seg(t,.5,.6));
if(t<.13){rot=Math.sin(T*38)*5*shake;dy=-Math.abs(Math.sin(T*38))*4*shake;}
else{const lift=up*(1-down);dy=-95*lift+Math.sin(T*2)*4*lift;dx=8*lift;rot=-14*lift+Math.sin(T*1.6)*3*lift;hg=10*lift;}
capL.setAttribute('transform',`translate(${dx} ${dy}) rotate(${rot} 110 70) rotate(${hg} 205 100)`);
/* الولد يروح لليمين */
const sl=iOut(seg(t,.64,.8));$('#boyWrap').style.transform=mob?`translateY(${sl*6}vh) scale(${1-sl*.12})`:`translateX(${sl*22}vw)`;
/* توهج + قصاصات */
const gl=seg(t,.12,.2)*(1-seg(t,.4,.56));glow.style.opacity=gl;glow.style.transform=`translate(${cx}px,${cy}px) scale(${.6+gl*.5+Math.sin(T*3)*.03})`;
const cp=seg(t,.18,.38);confs.forEach((c,k)=>{const a=k/confs.length*Math.PI*2+k*.3,dist=(18+(k%5)*7)*vh*oCub(cp);c.style.opacity=cp>0&&cp<1?1-cp:0;c.style.transform=`translate(${cx+Math.cos(a)*dist}px,${cy+Math.sin(a)*dist*.8+cp*cp*14*vh}px) rotate(${cp*720}deg) scale(${1-cp*.4})`});
wipe.style.transform='scale(0)';
const rp=seg(t,.18,.27);rays.style.transform=`translate(${cx-innerHeight*.2}px,${cy-innerHeight*.2}px) scale(${.3+oCub(rp)*1.2}) rotate(${rp*40}deg)`;rays.style.opacity=rp>0&&rp<1?1-rp:0;
/* الفواكه تطلع من تحت الطاقية، وتختفي لما يتحرك */
its.forEach((el,i)=>{const d=ITEMS[i],st=.18+i*.016,p=seg(t,st,st+.14);
if(p<=0){el.style.opacity=0;return}
const back=seg(t,.6,.72),e=oCub(p);
const fx=innerWidth/2+d[1]*vw+mx*d[3]*-18,fy=innerHeight/2+d[2]*vh+my*d[3]*-12;
let x=lerp(cx,fx,e),y=lerp(cy,fy,e)-Math.sin(Math.PI*Math.min(p,1))*22*vh;
const land=seg(p,.85,1);y+=Math.sin(T*1.6+i)*7*land;x+=Math.cos(T*1.1+i)*4*land;
x=lerp(x,innerWidth/2+d[1]*vw*1.9,oCub(back));y=lerp(y,innerHeight/2+d[2]*vh*1.9,oCub(back));
const sc=lerp(.15,1,oBack(Math.min(p*1.1,1))),r=d[4]*(1-e)*540+Math.sin(T+i)*8*land;
el.style.opacity=1-back;el.style.transform=`translate(${x}px,${y}px) rotate(${r}deg) scale(${sc})`;});
/* العنوان على اليسار */
const ho=seg(t,.72,.84),he=oCub(ho);hl.style.opacity=ho<.01?0:ho;hl.style.visibility=ho<.01?'hidden':'visible';hl.style.transform=mob?`translateY(${(1-he)*30}px)`:`translate(${(1-he)*-40}px,-50%)`;hl.style.pointerEvents=ho>.5?'auto':'none';
$('#scrub').style.width=(t*100)+'%';

if(t>=.8&&!winked){winked=true;play('wink')}if(t<.7)winked=false;
}
let winked=false;function play(c){svgB.classList.remove('blink','wink');void svgB.getBBox();svgB.classList.add(c);setTimeout(()=>svgB.classList.remove(c),1700)}
setInterval(()=>{if(!svgB.classList.contains('wink'))play('blink')},3800);
SA.loop(frame);
intro.addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
intro.addEventListener('pointerleave',()=>{mx=0;my=0});


const cats=['الفواكه الطازجة','الخضروات الطازجة','الزهور الطازجة','الأعشاب والتوابل','المكسرات والفواكه المجففة','المنتجات العضوية','الباقات','العروض'];
$('#track').innerHTML=[...cats,...cats].map(c=>`<span>${c}</span>`).join('');


function onScroll(){
$('#nav').classList.toggle('solid',scrollY>heroT.rect().height-innerHeight*.2);
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));


const PW={apple:'assets/img/fx_apple_w.webp',strawberry:'assets/img/fx_strawberry_w.webp',orange:'assets/img/fx_orange_w.webp',mango:'assets/img/fx_mango_w.webp',pineapple:'assets/img/fx_pineapple_w.webp',banana:'assets/img/fx_banana_w.webp'};
const PC={apple:'assets/img/fx_apple_c.webp',strawberry:'assets/img/fx_strawberry_c.webp',orange:'assets/img/fx_orange_c.webp',mango:'assets/img/fx_mango_c.webp',pineapple:'assets/img/fx_pineapple_c.webp',banana:'assets/img/fx_banana_c.webp'};
const prods=[
{id:'apple',n:'تفاح أحمر',u:'عبوة 1 كجم',p:9.99,bg:'#F9D3C8',c:'#C4472E',b:'الأكثر مبيعًا',d:'مقرمش وحلو، مغسول وجاهز للأكل.'},
{id:'strawberry',n:'فراولة',u:'علبة 250 جم',p:14.5,bg:'#FFD9DC',c:'#D23A4F',b:'موسمية',d:'حمراء عصيرية بأوراقها الخضراء.'},
{id:'mango',n:'مانجو',u:'حبة واحدة',p:8.75,bg:'#FFE9A8',c:'#C98410',b:'استوائية',d:'ناضجة بطعم عسلي وقوام ناعم.'},
{id:'orange',n:'برتقال',u:'عبوة 1 كجم',p:7.95,bg:'#FFE0B8',c:'#D9731A',b:'للعصير',d:'عصيري ومليان فيتامين C.'},
{id:'pineapple',n:'أناناس',u:'حبة واحدة',p:12.99,bg:'#FFF0B3',c:'#A8860C',b:'ذهبي',d:'حلو وعطري، بتاجه الأخضر.'},
{id:'banana',n:'موز',u:'عبوة 1 كجم',p:6.5,bg:'#FFF2B8',c:'#B08A10',b:'طاقة يومية',d:'أصفر ناضج، للفطور والسموذي.'}];
const cart={},SHOP={n:0,tot:0};
function renderGrid(){
$('#grid').innerHTML=prods.map(p=>{const q=cart[p.id]||0;return `<article class="pc" style="--pb:${p.bg};--pk:${p.c}"><div class="pc-top"><span class="pc-badge">${p.b}</span><img class="pc-w" loading="lazy" decoding="async" src="${PW[p.id]}" alt="${p.n}"><img class="pc-c" loading="lazy" decoding="async" src="${PC[p.id]}" alt="" aria-hidden="true"></div><div class="pc-body"><div class="pc-name"><h3>${p.n}</h3><span>${p.u}</span></div><p>${p.d}</p><div class="pc-row"><span class="price">${p.p.toFixed(2)} <small>ر.س</small></span>${q?`<div class="qty"><button data-dec="${p.id}" aria-label="إنقاص" data-press>−</button><span>${q}</span><button data-add="${p.id}" aria-label="زيادة" data-press>+</button></div>`:`<button class="add" data-add="${p.id}" data-press>أضف للسلة</button>`}</div></div></article>`}).join('');
let n=SHOP.n,tot=SHOP.tot;prods.forEach(p=>{n+=cart[p.id]||0;tot+=(cart[p.id]||0)*p.p});
$('#cartN').textContent=n;const left=Math.max(0,100-tot);
$('#meter').style.width=Math.min(100,tot)+'%';
$('#shipMsg').textContent=left>0?`باقي ${left.toFixed(2)} ر.س وتحصل على توصيل مجاني`:'مبروك! صار توصيل طلبك مجاني';}
let tt;
/* المنتج يطير للسلة — capture عشان نلقط الصورة قبل ما تنرسم الكروت من جديد */
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(!a)return;const pc=a.closest('.pc');if(!pc)return;
 SA.flyToCart(pc.querySelector(pc.matches(':hover')?'.pc-c':'.pc-w'));},true);
SA.tilt($('#grid'),'.pc',6);SA.segment(document.querySelector('.seg'));
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]'),d=e.target.closest('[data-dec]');
if(a){const id=a.dataset.add;cart[id]=(cart[id]||0)+1;renderGrid();const c=$('#cart');c.classList.add('bump');setTimeout(()=>c.classList.remove('bump'),300);
const t=$('#toast');t.textContent='انضاف للسلة: '+prods.find(p=>p.id===id).n;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),1800);}
if(d){const id=d.dataset.dec;cart[id]=Math.max(0,(cart[id]||0)-1);renderGrid();}});
renderGrid();

/* ===== صفحة الزهور: نسخة احتياطية بدون three.js ===== */
/* زهور بصورتها الطبيعية تحت العرض ثلاثي الأبعاد */
const FLP={
peony:{t:'الفاوانيا',p:[['b','باقة فاوانيا وردي','10 سيقان · تغليف كرافت',149.99,'الأكثر مبيعًا'],['v','فاوانيا في مزهرية','تنسيق جاهز للإهداء',219.99,'فاخر'],['s','فاوانيا وردي','ساق واحد',16.99,'']]},
hydrangea:{t:'الهيدرانجيا',p:[['b','باقة هيدرانجيا زرقاء','5 رؤوس · تغليف كرافت',119.99,'الأكثر مبيعًا'],['v','هيدرانجيا في مزهرية','تنسيق منخفض',169.99,'فاخر'],['s','هيدرانجيا زرقاء','ساق واحد',24.99,'']]},
sunflower:{t:'عباد الشمس',p:[['b','باقة عباد الشمس','5 سيقان · تغليف كرافت',32.99,'الأكثر مبيعًا'],['v','عباد الشمس في مزهرية','تنسيق طويل',89.99,'ينفد بسرعة'],['s','عباد الشمس','ساق واحد',7.99,'']]},
lilyW:{t:'الزنبق الشرقي',p:[['b','باقة زنبق شرقي','5 سيقان · أبيض ووردي',79.99,'الأكثر مبيعًا'],['v','زنبق شرقي في مزهرية','تنسيق جاهز للإهداء',129.99,'فاخر'],['s','زنبق شرقي','ساق واحد مع براعم',18.99,'']]},
lilyP:{t:'زنبق الأورينتال',p:[['b','باقة زنبق أورينتال','5 سيقان · وردي',99.99,'الأكثر مبيعًا'],['v','أورينتال في مزهرية','تنسيق جاهز للإهداء',149.99,'ينفد بسرعة'],['s','زنبق أورينتال وردي','ساق واحد مع براعم',21.99,'']]}};
const FLI={peony_b:'assets/img/bn_fl_peony_b.webp',peony_v:'assets/img/bn_fl_peony_v.webp',peony_s:'assets/img/bn_fl_peony_s.webp',hydrangea_b:'assets/img/bn_fl_hydrangea_b.webp',hydrangea_v:'assets/img/bn_fl_hydrangea_v.webp',hydrangea_s:'assets/img/bn_fl_hydrangea_s.webp',sunflower_b:'assets/img/bn_fl_sunflower_b.webp',sunflower_v:'assets/img/bn_fl_sunflower_v.webp',sunflower_s:'assets/img/bn_fl_sunflower_s.webp',lilyW_b:'assets/img/bn_fl_lilyW_b.webp',lilyW_v:'assets/img/bn_fl_lilyW_v.webp',lilyW_s:'assets/img/bn_fl_lilyW_s.webp',lilyP_b:'assets/img/bn_fl_lilyP_b.webp',lilyP_v:'assets/img/bn_fl_lilyP_v.webp',lilyP_s:'assets/img/bn_fl_lilyP_s.webp'};
let flShopK=null;
function flShop(k){const sh=document.getElementById('flShop');if(!FLP[k]){if(sh)sh.hidden=true;return}if(sh)sh.hidden=false;const d=FLP[k],box=document.getElementById('flCards');if(!d||!box||k===flShopK)return;const first=flShopK===null;flShopK=k;
 const plus='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
 const html=d.p.map(([v,n,sub,pr,tag])=>`<article class="flp" role="listitem"><div class="flp-img">${tag?`<span class="flp-tag${tag==='ينفد بسرعة'?' hot':''}">${tag}</span>`:''}<img src="${FLI[k+'_'+v]}" alt="${n}" loading="lazy" decoding="async"></div><div class="flp-body"><h4>${n}</h4><span class="flp-sub">${sub}</span><div class="flp-row"><span class="flp-pr">${pr.toFixed(2)}<small>ر.س</small></span><button class="flp-add" data-buy="${pr}" data-name="${n}" aria-label="أضف ${n} للسلة">${plus}</button></div></div></article>`).join('');
 document.getElementById('flShopT').textContent='تسوّقي '+d.t;
 const G2=window.gsap,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(first||!G2||rm){box.innerHTML=html;return}
 G2.to(box.children,{y:-14,autoAlpha:0,duration:.28,ease:'power2.in',stagger:.04,onComplete(){box.innerHTML=html;G2.from(box.children,{y:22,autoAlpha:0,duration:.6,ease:'power3.out',stagger:.07,clearProps:'transform,opacity,visibility'})}});}
if(!window.THREE){
const FL=[
{k:'dahlia',name:'داليا',lat:'Dahlia',fam:'الفصيلة النجمية',origin:'المكسيك',color:'وردي فوشي',glow:'#5a1330',c:'#F06A8C',desc:'طبقات بتلات مرتّبة كأنها منحوتة باليد، تتدرّج من الوردي الفاتح للفوشي الغامق. زهرة تخطف العين في أي باقة.'},
{k:'gerbera',name:'جيربيرا',lat:'Gerbera',fam:'الفصيلة النجمية',origin:'جنوب أفريقيا',color:'بنفسجي',glow:'#2c1658',c:'#9C6BFF',desc:'بتلات طويلة مفرودة حول قلب داكن، بسيطة ومبهجة. تنحط لحالها في مزهرية وتسوي فرق في المكان.'},
{k:'chrys',name:'أقحوان',lat:'Chrysanthemum',fam:'الفصيلة النجمية',origin:'شرق آسيا',color:'برتقالي ذهبي',glow:'#4a2406',c:'#F5A020',desc:'بتلات رفيعة مدببة بلون الغروب، كثيفة ومليانة حياة. تعطي الباقة دفء ولمسة طاقة.'},
{k:'rose',name:'جوري',lat:'Rose',fam:'الفصيلة الوردية',origin:'آسيا',color:'أحمر',glow:'#4d0812',c:'#E3364F',desc:'ملكة الورد. بتلات مخملية ملفوفة على بعض بلون أحمر عميق، للحظات اللي تبين تقولين فيها الكثير.'}];
const P={
round:(l,w)=>`M0 0 C${-w} ${-l*.3} ${-w} ${-l*.92} 0 ${-l} C${w} ${-l*.92} ${w} ${-l*.3} 0 0Z`,
ray:(l,w)=>`M0 0 C${-w} ${-l*.35} ${-w*.9} ${-l*.9} ${-w*.35} ${-l} L0 ${-l*.96} L${w*.35} ${-l} C${w*.9} ${-l*.9} ${w} ${-l*.35} 0 0Z`,
spike:(l,w)=>`M0 0 C${-w} ${-l*.45} ${-w*.5} ${-l*.88} ${w*.25} ${-l} C${w*.15} ${-l*.75} ${w*.9} ${-l*.4} 0 0Z`};
// rings: [count, len, width, shape, gradient [base,tip], offsetDeg]
const SPEC={
dahlia:{R:[[20,170,40,'round',['#7d1440','#f7a9bd'],0],[18,148,38,'round',['#7a1240','#f39ab2'],9],[16,124,34,'round',['#6e0f3a','#ec86a2'],4],[14,100,30,'round',['#600c33','#e07391'],12],[12,76,26,'round',['#520a2c','#cf5f80'],6],[10,52,20,'round',['#45072a','#bb4a6e'],15],[8,30,14,'round',['#3a0522','#a53a5c'],3]],core:['#2c0418',10]},
gerbera:{R:[[30,180,15,'ray',['#5b2fb8','#b48cff'],0],[30,150,13,'ray',['#4a2399','#a179ff'],6]],core:['#1c0f24',46],stam:['#6a3f8a',30]},
chrys:{R:[[26,175,17,'spike',['#b3470a','#ffb13b'],0],[24,152,16,'spike',['#a8420a','#ffc04f'],7],[22,128,15,'spike',['#9c3c08','#ffcb5e'],3],[20,104,14,'spike',['#8f3606','#ffcf6a'],11],[16,78,12,'spike',['#7f2f05','#f7bb50'],5],[12,52,10,'spike',['#6d2804','#eaa33c'],14],[8,28,8,'spike',['#5a2003','#d98b2a'],2]],core:['#4a1a02',8]},
rose:{R:[[6,175,120,'round',['#5c0614','#d72a47'],0],[6,150,100,'round',['#610718','#e0344f'],30],[5,122,86,'round',['#56061a','#cf2a45'],12],[5,96,70,'round',['#4c0516','#c0243e'],48],[4,70,56,'round',['#430414','#b01f38'],20],[3,46,40,'round',['#3a0311','#a01a32'],70]],core:['#30020e',12],spiral:true}};
function flowerSVG(f,uid,stat){
const sp=SPEC[f.k];let defs='',petals='',ri=0,total=0;
sp.R.forEach(([n,l,w,sh,g,off],i)=>{const gid=`${uid}g${i}`;defs+=`<linearGradient id="${gid}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></linearGradient>`;
 for(let j=0;j<n;j++){const a=off+j*360/n+(j%2?3:-3),s=1-((j*7)%5)*.025,d=(i*.09+j*.012).toFixed(3);const tr=stat?` transform="rotate(${a}) scale(${s})"`:'';
  petals+=`<path class="pt" d="${P[sh](l,w)}" fill="url(#${gid})" stroke="${g[0]}" stroke-opacity=".5" stroke-width="1" style="--r:${a}deg;--s:${s};--d:${d}s"${tr}/>`;}});
/* الطبقة الأولى ترسم أول: نعكس ترتيب الحلقات بحيث الخارجية تحت */
if(sp.stam){for(let j=0;j<36;j++){const a=j*10;petals+=`<circle cx="${Math.cos(a*Math.PI/180)*sp.stam[1]}" cy="${Math.sin(a*Math.PI/180)*sp.stam[1]}" r="3.2" fill="${sp.stam[0]}"/>`}}
let core=`<circle r="${sp.core[1]}" fill="${sp.core[0]}"/>`;
if(f.k==='gerbera')core=`<circle r="46" fill="url(#${uid}c)"/>`+Array.from({length:40},(_,j)=>{const a=j*137.5*Math.PI/180,r=Math.sqrt(j)*6;return `<circle cx="${Math.cos(a)*r}" cy="${Math.sin(a)*r}" r="2.4" fill="#3a2244"/>`}).join('');
defs+=`<radialGradient id="${uid}c"><stop offset="0" stop-color="#120914"/><stop offset=".7" stop-color="#2a1530"/><stop offset="1" stop-color="#4b2a56"/></radialGradient><linearGradient id="${uid}st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f8f3a"/><stop offset="1" stop-color="#1d3a1a"/></linearGradient><linearGradient id="${uid}lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5fa548"/><stop offset="1" stop-color="#244d1f"/></linearGradient>`;
if(sp.spiral)core+=`<path d="M0 0 C8 -6 4 -16 -6 -12 C-18 -6 -14 12 2 14 C20 14 26 -8 14 -22" fill="none" stroke="#2a020b" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
const op=stat?' open':'';
const vb=stat?"30 60 540 540":"0 0 600 1000";
return `<svg class="fl${op}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs>${defs}</defs>
<path class="fl-stem" d="M300 360 C296 540 312 730 300 1000" stroke="url(#${uid}st)" stroke-width="11" fill="none" stroke-linecap="round"/>
<g transform="translate(300 640)"><path class="fl-leaf" d="M0 0 C-40 -50 -110 -60 -150 -30 C-110 0 -50 20 0 0Z" fill="url(#${uid}lf)"/></g>
<g transform="translate(306 780)"><path class="fl-leaf" d="M0 0 C40 -40 110 -44 150 -14 C110 14 50 26 0 0Z" fill="url(#${uid}lf)" style="transition-delay:.7s"/></g>
<g transform="translate(300 330) scale(1.45)"><g class="fl-head">${petals}${core}</g></g></svg>`;}
const stage=$('#flStage'),thumb=$('#flThumb'),info=document.querySelector('.fl-info'),dotsEl=$('#flDots'),sec=$('#flowers');
dotsEl.innerHTML=FL.map((f,i)=>`<button aria-label="${f.name}"></button>`).join('');
let cur=-1,busy=false,uidN=0;
function setText(f,i){flShop(f.k);$('#flName').textContent=f.name;$('#flLat').textContent=f.lat;$('#flFam').textContent=f.fam;$('#flDesc').textContent=f.desc;$('#flOrigin').textContent=f.origin;$('#flColor').textContent=f.color;($('#flCtaT')||$('#flCta')).textContent='اطلب باقة '+f.name;
const n=FL[(i+1)%FL.length];$('#flNextName').textContent=n.name;thumb.innerHTML=flowerSVG(n,'t'+(uidN++),true);
$('#flCount').textContent=String(i+1).padStart(2,'0')+' / '+String(FL.length).padStart(2,'0');
[...dotsEl.children].forEach((d,j)=>d.setAttribute('aria-current',j===i));
sec.style.setProperty('--flglow',f.glow+'88');sec.style.setProperty('--flc',f.c);}
function go(i){if(busy||i===cur)return;busy=true;const f=FL[(i+FL.length)%FL.length];i=(i+FL.length)%FL.length;
const old=stage.querySelector('svg.fl');
if(old){old.classList.remove('open');old.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate(35%,8%) scale(.35)',opacity:0}],{duration:1000,easing:'cubic-bezier(.6,0,.4,1)',fill:'forwards'}).onfinish=()=>old.remove();}
info.classList.add('out');
setTimeout(()=>{setText(f,i);info.classList.remove('out')},old?450:0);
stage.insertAdjacentHTML('beforeend',flowerSVG(f,'f'+(uidN++),false));const nw=stage.lastElementChild;
nw.animate([{transform:'translate(-70%,-6%) scale(.22)',opacity:0},{transform:'translate(-30%,-2%) scale(.55)',opacity:1,offset:.45},{transform:'translate(0,0) scale(1)',opacity:1}],{duration:old?1300:900,easing:'cubic-bezier(.25,.8,.25,1)',fill:'forwards',delay:old?250:0});
setTimeout(()=>nw.classList.add('open'),old?600:150);
cur=i;setTimeout(()=>busy=false,old?1500:900);}
stage.addEventListener('click',()=>go(cur+1));$('#flNext').addEventListener('click',()=>go(cur+1));$('#flNext2').addEventListener('click',()=>go(cur+1));$('#flPrev').addEventListener('click',()=>go(cur-1));
dotsEl.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go([...dotsEl.children].indexOf(b))});
sec.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(cur+1);if(e.key==='ArrowRight')go(cur-1)});
const fio=new IntersectionObserver(es=>{if(es[0].isIntersecting&&cur<0){go(0);fio.disconnect()}},{threshold:.35});fio.observe(sec);
}


/* ===== الزهور ثلاثية الأبعاد (three.js) ===== */
if(window.THREE){
const T3=THREE;
const FL=[
{k:'peony',name:'فاوانيا',lat:'Peony',fam:'زهور طازجة',origin:'هولندا',color:'وردي فاتح',glow:'#5a1336',c:'#F4A6C6',rim:0xffb3d1,desc:'بتلات كثيفة ومكشكشة تتفتح مثل الغيمة الوردية. زهرة فخمة وناعمة تملأ الباقة لحالها.'},
{k:'hydrangea',name:'هيدرانجيا',lat:'Hydrangea',fam:'زهور طازجة',origin:'هولندا',color:'أزرق',glow:'#152c66',c:'#6E8EF5',rim:0x7fa2ff,desc:'عناقيد من زهرات صغيرة على شكل قبة زرقاء. رشّي رؤوسها بالماء يوميًا وتدوم معك أطول.'},
{k:'sunflower',name:'عباد الشمس',lat:'Sunflower',fam:'5 سيقان · 32.99 ر.س',origin:'هولندا',color:'أصفر ذهبي',glow:'#4a3204',c:'#F7C21E',rim:0xffc940,desc:'بتلات ذهبية حول قلب بني كبير، تجيب الشمس لأي زاوية في البيت أو المكتب.'},
{k:'lilyW',name:'زنبق شرقي',lat:'Oriental Lily · Breanno',fam:'5 سيقان · 79.99 ر.س',origin:'هولندا',color:'أبيض ووردي',glow:'#4d0f2c',c:'#E8508A',rim:0xff7ab0,desc:'زنابق معطّرة ببتلات بيضاء وخطوط وردية في النص. براعم خاصة تتفتح تدريجيًا عندك.'},
{k:'lilyP',name:'زنبق أورينتال',lat:'Oriental Lily',fam:'5 سيقان · 99.99 ر.س',origin:'كينيا',color:'وردي',glow:'#5a1040',c:'#F062A8',rim:0xff7ac0,desc:'زنابق وردية فاتحة بريحة قوية وبتلات عريضة. تملأ المكان عطر من أول يوم.'}];
/* حلقة: [عدد, طول, عرض, تقعّر, انحناء الطرف, زاوية التفتح, شكل, لون القاعدة, لون الطرف, إزاحة, خيارات] */
const SPEC={
peony:{tilt:.95,rings:[[10,1.75,1.25,.7,.22,96,'wide',0xc2457a,0xf08bb5,0],[10,1.6,1.15,.8,.3,82,'wide',0xbc4176,0xf08bb5,18],[9,1.45,1.05,.9,.38,68,'wide',0xb43c71,0xf08bb5,6],[9,1.3,.95,1.0,.46,56,'wide',0xc05c85,0xf08bb5,26],[8,1.15,.85,1.05,.5,44,'wide',0xb8547e,0xeeb0cc,12],[7,1.0,.75,1.1,.55,32,'wide',0xb04d78,0xe9a5c5,34],[6,.85,.65,1.15,.6,20,'wide',0xa84672,0xe39cbe,4],[5,.7,.55,1.2,.6,10,'wide',0xa04070,0xdd92b8,40]],core:[.12,0xd07a9e]},
hydrangea:{tilt:.75,floret:{n:64,r:1.45,c0:0x2a3fb8,c1:0x8ea6ff},core:[1.25,0x2a3f9a]},
sunflower:{tilt:1.12,rings:[[24,2.05,.42,.18,.05,98,'ray',0xb86200,0xffbf00,0],[22,1.75,.38,.2,.03,86,'ray',0xa85800,0xffb400,8]],core:[.95,0x1e0e03],disc:{n:220,r:.92,c:0x1e0e03,c2:0x5a3208}},
lilyW:{tilt:.85,rings:[[3,2.5,.82,.3,-.55,72,'lily',0xd8f0c8,0xffffff,0,{stripe:0xd42a6a}],[3,2.45,.95,.32,-.5,78,'lily',0xd8f0c8,0xfff4f8,60,{stripe:0xe23a78}]],core:[.12,0x9cc46a],stamen:{n:6,c:0x9a3a12}},
lilyP:{tilt:.85,rings:[[3,2.5,.85,.3,-.55,72,'lily',0xf2d0e6,0xf06aaa,0,{stripe:0xc81f6c}],[3,2.45,1.0,.32,-.5,78,'lily',0xf2d0e6,0xf47ab4,60,{stripe:0xd02a74}]],core:[.12,0x9cc46a],stamen:{n:6,c:0x8a2c10}}};
function petalGeo(len,wid,cup,curl,shape,c0,c1,opt){
 opt=opt||{};const g=new T3.PlaneGeometry(1,1,8,18),p=g.attributes.position,col=[];const A=new T3.Color(c0),B=new T3.Color(c1),tmp=new T3.Color(),ST=opt.stripe?new T3.Color(opt.stripe):null;
 for(let i=0;i<p.count;i++){const u=p.getX(i)+.5,v=p.getY(i)+.5;let wp;
  if(shape==='round')wp=Math.pow(Math.sin(Math.PI*Math.min(1,Math.pow(v,.8))),.75)*(.35+.65*Math.min(1,v*3));
  else if(shape==='wide')wp=Math.pow(Math.sin(Math.PI*Math.min(1,Math.pow(v,.5))),.35)*(.3+.7*Math.min(1,v*2.5));
  else if(shape==='lily')wp=Math.pow(Math.sin(Math.PI*Math.pow(v,.75)),.9)*(.25+.75*Math.min(1,v*4));
  else if(shape==='ray')wp=(v<.88?1:Math.max(.05,(1-v)/.12))*(.3+.7*Math.min(1,v*5));
  else wp=Math.pow(Math.sin(Math.PI*Math.pow(v,.6)),1.2)*(1-v*.55);
  const x=(u-.5)*wid*wp,y=v*len,xx=(u-.5)*2;
  const z=-cup*xx*xx*wid*.5*wp+curl*v*v*len;
  p.setXYZ(i,x,y,z);tmp.copy(A).lerp(B,Math.pow(Math.min(1,v*(shape==='lily'?2.2:1)),.7));if(ST){const k=Math.max(0,1-Math.abs(xx)/.45)*Math.sin(Math.PI*Math.min(1,v*1.25))*.85;tmp.lerp(ST,k)}tmp.convertSRGBToLinear();const e=1-Math.abs(xx)*.12;col.push(tmp.r*e,tmp.g*e,tmp.b*e);}
 g.setAttribute('color',new T3.Float32BufferAttribute(col,3));g.computeVertexNormals();return g;}
function buildFlower(f){
 const sp=SPEC[f.k],root=new T3.Group(),head=new T3.Group(),petals=[];
 (sp.rings||[]).forEach(([n,len,wid,cup,curl,elev,shape,c0,c1,off,opt],ri)=>{
  const geo=petalGeo(len,wid,cup,curl,shape,c0,c1,opt),mat=new T3.MeshStandardMaterial({vertexColors:true,side:T3.DoubleSide,roughness:.5,metalness:0});
  for(let j=0;j<n;j++){const az=new T3.Group(),hinge=new T3.Group(),m=new T3.Mesh(geo,mat);
   az.rotation.y=(off+j*360/n+(j%2?4:-4))*Math.PI/180;hinge.add(m);az.add(hinge);head.add(az);
   const e=(elev+((j*7)%5-2)*2)*Math.PI/180;m.userData={hinge,open:e,closed:Math.min(e,.12),ring:ri,off:0,vel:0};petals.push(m);}});
 const core=new T3.Mesh(new T3.SphereGeometry(sp.core[0],24,16),new T3.MeshStandardMaterial({color:sp.core[1],roughness:.8}));core.scale.y=.6;head.add(core);
 if(sp.disc){const D=sp.disc,c1=new T3.Color(D.c),c2=new T3.Color(D.c2),geoS=new T3.SphereGeometry(.05,6,5);for(let j=0;j<D.n;j++){const a=j*2.39996,r=Math.sqrt(j/D.n)*D.r,b=new T3.Mesh(geoS,new T3.MeshStandardMaterial({color:c1.clone().lerp(c2,r/D.r),roughness:.95}));b.position.set(Math.cos(a)*r,.32*Math.cos(r/D.r*1.4),Math.sin(a)*r);head.add(b);}core.scale.set(1,.35,1);}
 if(sp.floret){const F=sp.floret,fg=petalGeo(.42,.42,.25,.05,'round',F.c0,F.c1),fm=new T3.MeshStandardMaterial({vertexColors:true,side:T3.DoubleSide,roughness:.55}),cm=new T3.MeshStandardMaterial({color:0xeef2ff,roughness:.6});
  for(let j=0;j<F.n;j++){const y=1-(j+.5)/F.n*1.15,rr=Math.sqrt(Math.max(0,1-y*y)),th=j*2.39996;const pos=new T3.Vector3(Math.cos(th)*rr,y,Math.sin(th)*rr).multiplyScalar(F.r);
   const fl=new T3.Group();fl.position.copy(pos);fl.lookAt(pos.clone().multiplyScalar(2));fl.rotateX(Math.PI/2);head.add(fl);
   const ctr=new T3.Mesh(new T3.SphereGeometry(.05,6,5),cm);fl.add(ctr);
   for(let q=0;q<4;q++){const az=new T3.Group(),hinge=new T3.Group(),m=new T3.Mesh(fg,fm);az.rotation.y=q*Math.PI/2+j;hinge.add(m);az.add(hinge);fl.add(az);const e=(78+(j%3)*6)*Math.PI/180;m.userData={hinge,open:e,closed:.1,ring:Math.floor((1-y)*3),off:0,vel:0};petals.push(m);}}
  core.scale.setScalar(1);}
 if(sp.stamen){const S=sp.stamen,fm=new T3.MeshStandardMaterial({color:0xcfe6a8,roughness:.6}),am=new T3.MeshStandardMaterial({color:S.c,roughness:.8});
  for(let j=0;j<S.n;j++){const a=j/S.n*Math.PI*2,curve=new T3.CatmullRomCurve3([new T3.Vector3(0,0,0),new T3.Vector3(Math.cos(a)*.2,.8,Math.sin(a)*.2),new T3.Vector3(Math.cos(a)*.5,1.45,Math.sin(a)*.5)]);
   head.add(new T3.Mesh(new T3.TubeGeometry(curve,12,.022,5,false),fm));const an=new T3.Mesh(T3.CapsuleGeometry?new T3.CapsuleGeometry(.05,.18,4,6):new T3.SphereGeometry(.08,8,6),am);an.position.set(Math.cos(a)*.5,1.48,Math.sin(a)*.5);an.rotation.z=Math.PI/2;an.rotation.y=-a;head.add(an);}
  const pis=new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3([new T3.Vector3(0,0,0),new T3.Vector3(0,1.6,0)]),4,.035,6,false),fm);head.add(pis);}
 head.rotation.x=sp.tilt;head.position.y=1.4;root.add(head);
 const curve=new T3.CatmullRomCurve3([new T3.Vector3(0,1.3,-.2),new T3.Vector3(.06,-.4,-.1),new T3.Vector3(-.05,-2.4,0),new T3.Vector3(.04,-5,0)]);
 const stemMat=new T3.MeshStandardMaterial({color:0x1f4a19,roughness:.6});root.add(new T3.Mesh(new T3.TubeGeometry(curve,40,.07,10,false),stemMat));
 const lg=petalGeo(1.7,.75,.3,.15,'round',0x22501d,0x5fa548),lm=new T3.MeshStandardMaterial({vertexColors:true,side:T3.DoubleSide,roughness:.55});
 [[-1.6,1.1,.3],[-2.8,-1.2,-.4]].forEach(([y,rz,ry],i)=>{const l=new T3.Mesh(lg,lm);l.position.set(0,y,0);l.rotation.set(-.3,ry,rz);l.userData.leaf=1;root.add(l);});
 root.userData={petals,head,bloom:0,target:1};return root;}
/* ---------- المسرح: Botanical Editorial ---------- */
const stage=$('#flStage'),sec=$('#flowers'),dotsEl=$('#flDots'),wordEl=$('#flWord');
const G=window.gsap,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse=matchMedia('(pointer:coarse)').matches,small=()=>innerWidth<=820;
const parts=[...document.querySelectorAll('.fl-top > *, .fl-bot > *')];
dotsEl.innerHTML=FL.map(f=>`<button aria-label="${f.name}"></button>`).join('');
function setText(f,i){flShop(f.k);$('#flName').textContent=f.name;$('#flLat').textContent=f.lat;$('#flFam').textContent=f.fam;$('#flDesc').textContent=f.desc;$('#flOrigin').textContent=f.origin;$('#flColor').textContent=f.color;$('#flCtaT').textContent='اطلب باقة '+f.name;wordEl.textContent=f.lat.split(' · ')[0];
 const ni=(i+1)%FL.length;$('#flNextName').textContent=FL[ni].name;$('#flNext').style.setProperty('--nc',FL[ni].c);
 $('#flCount').textContent=String(i+1).padStart(2,'0')+' / '+String(FL.length).padStart(2,'0');[...dotsEl.children].forEach((d,j)=>d.setAttribute('aria-current',j===i));
 sec.style.setProperty('--flt',f.c);sec.style.setProperty('--flc',f.c);stage.setAttribute('aria-label','زهرة '+f.name+' ثلاثية الأبعاد');}
setText(FL[0],0);
/* دخول النصوص أول مرة يوصل القسم */
if(G&&window.ScrollTrigger&&!RM)G.from(parts,{y:26,opacity:0,duration:1,ease:'power3.out',stagger:.07,clearProps:'transform,opacity',scrollTrigger:{trigger:sec,start:'top 72%',once:true}});

let ren,scene,cam,holder,key,rim,ready=false;
const LOOK_Y=1.12;
function init(){
 ready=true;stage.innerHTML='';
 ren=new T3.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
 ren.setPixelRatio(Math.min(devicePixelRatio,coarse?1.5:2));ren.outputEncoding=T3.sRGBEncoding;ren.toneMapping=T3.ACESFilmicToneMapping;ren.toneMappingExposure=.88;
 ren.shadowMap.enabled=true;ren.shadowMap.type=T3.PCFShadowMap;
 stage.appendChild(ren.domElement);ren.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;display:block;-webkit-mask-image:linear-gradient(#000 78%,transparent 99%);mask-image:linear-gradient(#000 78%,transparent 99%)';
 scene=new T3.Scene();cam=new T3.PerspectiveCamera(30,1,.1,100);
 /* بيئة استوديو ناعمة (عاجي فوق، بيج تحت، وسوفت بوكس) → انعكاسات وإضاءة طبيعية للبتلات */
 {const pm=new T3.PMREMGenerator(ren),es=new T3.Scene(),sg=new T3.SphereGeometry(10,32,16),pos=sg.attributes.position,col=[];
  const top=new T3.Color(0xfffdf8),mid=new T3.Color(0xf6eee0),bot=new T3.Color(0xcfc3a6),c=new T3.Color();
  for(let i=0;i<pos.count;i++){const y=pos.getY(i)/10;if(y>0)c.copy(mid).lerp(top,y);else c.copy(mid).lerp(bot,Math.min(1,-y*1.6));c.convertSRGBToLinear();col.push(c.r,c.g,c.b)}
  sg.setAttribute('color',new T3.Float32BufferAttribute(col,3));es.add(new T3.Mesh(sg,new T3.MeshBasicMaterial({vertexColors:true,side:T3.BackSide})));
  const sb=new T3.Mesh(new T3.PlaneGeometry(7,5),new T3.MeshBasicMaterial({color:new T3.Color(2.2,2.1,2)}));sb.position.set(6,6,6);sb.lookAt(0,0,0);es.add(sb);
  scene.environment=pm.fromScene(es,.04).texture;pm.dispose();sg.dispose();}
 scene.add(new T3.HemisphereLight(0xfffaf0,0xcfc4ab,.28));
 key=new T3.DirectionalLight(0xfff2df,1.35);key.position.set(4.5,7,6.5);key.castShadow=true;
 const sz=coarse?1024:2048;key.shadow.mapSize.set(sz,sz);key.shadow.radius=12;key.shadow.bias=-.0006;key.shadow.normalBias=.02;
 Object.assign(key.shadow.camera,{left:-6,right:6,top:7,bottom:-7,near:1,far:30});scene.add(key);
 const fill=new T3.DirectionalLight(0xeaf0ff,.22);fill.position.set(-6,2,5);scene.add(fill);
 rim=new T3.DirectionalLight(0xffb3d1,.55);rim.position.set(-4,4,-6);scene.add(rim);
 /* جدار خلفي يستقبل ظل الزهرة فقط (شفاف) — يحس الواحد إنها مصوّرة في استوديو */
 const wall=new T3.Mesh(new T3.PlaneGeometry(40,40),new T3.ShadowMaterial({opacity:.075}));wall.position.z=-3.6;wall.receiveShadow=true;scene.add(wall);
 holder=new T3.Group();scene.add(holder);
 new ResizeObserver(size).observe(stage);size();
 bindInput();requestAnimationFrame(loop);
}
function size(){if(!ren)return;const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;ren.setSize(w,h,false);cam.aspect=w/h;
 const tv=Math.tan(cam.fov*Math.PI/360),needH=small()?5.5:6.0,needW=small()?4.5:5.1;
 const z=Math.max(needH/2/tv,needW/2/(tv*cam.aspect));cam.position.set(0,LOOK_Y+.35,z);cam.lookAt(0,LOOK_Y,0);cam.updateProjectionMatrix();rim.intensity=.55;}
/* المواد: نفس الألوان والموديل، بس تتفاعل مع بيئة الاستوديو وتعطي ظل */
function dress(fl){fl.traverse(m=>{if(!m.isMesh)return;m.castShadow=true;const mt=m.material;if(mt&&!mt.userData.dressed){mt.userData.dressed=1;mt.envMapIntensity=.32;mt.roughness=Math.max(mt.roughness,.68);mt.needsUpdate=true}})}
function fade(fl,o){fl.traverse(m=>{if(m.isMesh&&m.material){m.material.transparent=o<.999;m.material.opacity=o;m.castShadow=o>.35}})}
function disposeFl(fl){const seen=new Set();fl.traverse(m=>{if(m.isMesh){if(!seen.has(m.geometry)){seen.add(m.geometry);m.geometry.dispose()}if(!seen.has(m.material)){seen.add(m.material);m.material.dispose()}}})}
function tw(o,v){if(G&&!RM)return G.to(o,v);const{duration,ease,delay,onUpdate,onComplete,...rest}=v;Object.assign(o,rest);onUpdate&&onUpdate();onComplete&&onComplete();}
/* البتلات الطايرة لما تلمسين الزهرة */
const falling=[];
function dropPetal(fl){const ps=fl.userData.petals.filter(p=>p.userData.ring<=1&&p.visible);if(!ps.length)return;const p=ps[(Math.random()*ps.length)|0];
 const wp=new T3.Vector3(),wq=new T3.Quaternion();p.getWorldPosition(wp);p.getWorldQuaternion(wq);const c=new T3.Mesh(p.geometry,p.material);c.castShadow=true;c.position.copy(wp);c.quaternion.copy(wq);scene.add(c);
 p.visible=false;setTimeout(()=>{p.visible=true;p.scale.setScalar(.01);p.userData.regrow=1},2600);
 falling.push({m:c,v:new T3.Vector3((Math.random()-.5)*.02,.01,.02),spin:new T3.Vector3(Math.random()*.06,Math.random()*.08,Math.random()*.06),t:0});}
let cur=-1,flower=null,busy=false;
function go(i){if(busy)return;if(!ready)init();i=(i+FL.length)%FL.length;if(i===cur)return;busy=true;const f=FL[i],first=cur<0;
 /* النص: يطلع بهدوء ويدخل الجديد بتتابع */
 if(first||!G||RM)setText(f,i);
 else{G.to(parts,{y:-12,opacity:0,duration:.32,ease:'power2.in',stagger:.025,onComplete:()=>{setText(f,i);G.fromTo(parts,{y:18,opacity:0},{y:0,opacity:1,duration:.75,ease:'power3.out',stagger:.05,clearProps:'transform,opacity'})}});
  G.to(wordEl,{opacity:0,duration:.35,onComplete:()=>G.to(wordEl,{opacity:.09,duration:1.1,delay:.15})});}
 rim.color.setHex(f.rim);
 /* الزهرة الطالعة: تقفل بتلاتها، ترتفع شوي وتختفي */
 if(flower){const o=flower,st={o:1};o.userData.target=0;
  tw(o.position,{y:.45,duration:.9,ease:'power2.in'});tw(o.rotation,{y:o.rotation.y+.7,duration:.9,ease:'power2.in'});tw(o.scale,{x:.86,y:.86,z:.86,duration:.9,ease:'power2.in'});
  tw(st,{o:0,duration:.75,delay:.15,ease:'power1.in',onUpdate:()=>fade(o,st.o),onComplete:()=>{holder.remove(o);disposeFl(o)}});}
 /* الزهرة الجاية: تطلع من تحت وتتفتح */
 const nf=buildFlower(f);dress(nf);nf.position.y=-.7;nf.rotation.y=-.6;nf.scale.setScalar(.84);holder.add(nf);flower=nf;
 const st2={o:0};fade(nf,0);const d=first?0:.35;
 setTimeout(()=>{nf.userData.target=1},(first?100:d*1000+150));
 tw(st2,{o:1,duration:.9,delay:d,ease:'power1.out',onUpdate:()=>fade(nf,st2.o)});
 tw(nf.position,{y:0,duration:1.5,delay:d,ease:'power3.out'});tw(nf.rotation,{y:0,duration:1.8,delay:d,ease:'power3.out'});tw(nf.scale,{x:1,y:1,z:1,duration:1.5,delay:d,ease:'power3.out'});
 cur=i;setTimeout(()=>busy=false,first?200:1000);}
/* التفاعل: سحب 360° بالماوس واللمس، زخم بعد الإفلات، رجوع ناعم، وحركة خفيفة وقت الراحة */
let yaw=0,pitch=0,tyaw=0,tpitch=0,vel=0,drag=null,moved=0,lastInt=-1e4,hx=0,hy=0,thx=0,thy=0;
const ray=new T3.Raycaster(),ptr=new T3.Vector2(5,5);
function touchFlower(){if(!flower)return;flower.userData.petals.forEach(p=>{p.userData.vel-=.05+Math.random()*.04});dropPetal(flower);dropPetal(flower);}
function bindInput(){const cv=ren.domElement;
 cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,t:performance.now()};moved=0;vel=0;lastInt=performance.now();try{cv.setPointerCapture(e.pointerId)}catch(_){}stage.style.cursor='grabbing'});
 cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width,ny=(e.clientY-r.top)/r.height;ptr.set(nx*2-1,-ny*2+1);
  if(drag){const now=performance.now(),dx=e.clientX-drag.x,dy=e.clientY-drag.y,dts=Math.max(8,now-drag.t);moved+=Math.abs(dx)+Math.abs(dy);
   const a=dx*.0105;tyaw+=a;vel=vel*.5+(a/dts*16)*.5;tpitch=Math.max(-.42,Math.min(.5,tpitch+dy*.005));drag={x:e.clientX,y:e.clientY,t:now};lastInt=now;}
  else if(e.pointerType==='mouse'){thx=nx-.5;thy=ny-.5}});
 const up=e=>{stage.style.cursor='';if(drag&&moved<8&&e.type==='pointerup')touchFlower();drag=null;lastInt=performance.now()};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('pointerleave',()=>{ptr.set(5,5);thx=0;thy=0});
 stage.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();tyaw+=(e.key==='ArrowLeft'?-.5:.5);lastInt=performance.now()}
  else if(e.key==='Enter'||e.key===' '){e.preventDefault();touchFlower()}});}
$('#flNext').addEventListener('click',()=>go(cur+1));$('#flNext2').addEventListener('click',()=>go(cur+1));$('#flPrev').addEventListener('click',()=>go(cur-1));
dotsEl.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go([...dotsEl.children].indexOf(b))});
/* الحلقة: تشتغل بس والقسم ظاهر */
let visible=false,last=performance.now();
new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible&&cur<0)go(0)},{threshold:.15}).observe(sec);
/* نجهّز المشهد قبل ما يوصل له المستخدم بشوي (عشان ما يعلّق وقت السكرول) */
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){if(!ready)init();o.disconnect()}},{rootMargin:'900px 0px'}).observe(sec);
function step(fl,dt,t){const u=fl.userData;u.bloom+=(u.target-u.bloom)*Math.min(1,dt*1.6);
 u.petals.forEach(p=>{const d=p.userData;const b=Math.max(0,Math.min(1,u.bloom*1.25-d.ring*.06));const e=d.closed+(d.open-d.closed)*(1-Math.pow(1-b,3));
  d.vel+=(-d.off*14-d.vel*4)*dt;d.off+=d.vel*dt*6;if(d.regrow){p.scale.setScalar(Math.min(1,p.scale.x+dt*.8));if(p.scale.x>=1)d.regrow=0}
  d.hinge.rotation.x=e+d.off+(RM?0:Math.sin(t*1.3+d.ring+p.id)*.015);});
 u.head.rotation.z=RM?0:Math.sin(t*.7)*.05;}
function loop(now){requestAnimationFrame(loop);if(!visible)return;const dt=Math.min(.05,(now-last)/1000);last=now;const t=now/1000,k=1-Math.pow(.88,dt*60);
 if(!drag){
  if(Math.abs(vel)>1e-4){tyaw+=vel*dt*60;vel*=Math.pow(.93,dt*60);}
  const rest=now-lastInt;
  if(rest>1500){const ramp=Math.min(1,(rest-1500)/2500),home=Math.round(tyaw/(Math.PI*2))*Math.PI*2,sway=RM?0:Math.sin(t*.42)*.34*ramp;
   const kk=Math.min(1,dt*(.6+ramp));tyaw+=(home+sway-tyaw)*kk;tpitch+=(0-tpitch)*kk;}
 }
 hx+=(thx-hx)*k*.5;hy+=(thy-hy)*k*.5;
 yaw+=(tyaw-yaw)*k;pitch+=(tpitch-pitch)*k;holder.rotation.y=yaw+(RM?0:hx*.22);holder.rotation.x=pitch*.6+(RM?0:hy*.08);
 holder.children.forEach(fl=>step(fl,dt,t));
 if(flower&&!drag&&!coarse){ray.setFromCamera(ptr,cam);const hit=ray.intersectObjects(flower.userData.petals,false)[0];if(hit){const d=hit.object.userData;if(d.off<.05)d.vel+=.25;}}
 for(let i=falling.length-1;i>=0;i--){const f=falling[i];f.t+=dt;f.v.y-=dt*.012;f.m.position.add(f.v);f.m.position.x+=Math.sin(f.t*3)*.012;f.m.rotation.x+=f.spin.x;f.m.rotation.y+=f.spin.y;f.m.rotation.z+=f.spin.z;if(f.t>5){scene.remove(f.m);falling.splice(i,1)}}
 ren.render(scene,cam);}
}


/* ===== الأقسام: طبق دوّار ===== */
{
const CX=[
{n:'الفواكه الطازجة',c:'#C4472E',img:'assets/img/cx_fruits.webp',d:'تفاح وفراولة ومانجو وأناناس وموز، مختارة كل صباح من أفضل المزارع.'},
{n:'الخضروات الطازجة',c:'#5C8F3A',img:'assets/img/cx_veg.webp',d:'خس وأوراق خضراء وأساسيات المطبخ، مغسولة وجاهزة للطبخ والسلطات.'},
{n:'الزهور الطازجة',c:'#C2557A',img:'assets/img/cx_flowers.webp',d:'ورد وباقات مرتّبة بعناية، جاهزة للإهداء في كل مناسبة.'},
{n:'الأعشاب والتوابل',c:'#7A8B3C',img:'assets/img/cx_herbs.webp',d:'ثوم وأعشاب طازجة تعطي طبختك نكهتها الحقيقية.'},
{n:'المكسرات والفواكه المجففة',c:'#B9772E',img:'assets/img/cx_nuts.webp',d:'سناك صحي ومقرمش لكل وقت.'},
{n:'المنتجات العضوية',c:'#3F8A6B',img:'assets/img/cx_organic.webp',d:'منتجات عضوية مزروعة بدون مبيدات كيميائية.'},
{n:'الباقات',c:'#4E5FB0',img:'assets/img/cx_bundles.webp',d:'سلال فواكه وزهور جاهزة، هدية تفرّح أي أحد.'},
{n:'العروض',c:'#D23A4F',img:'assets/img/cx_offers.webp',d:'أفضل الأسعار على الطازج، عروض تتجدد كل أسبوع.'}];
const sec=$('#cats'),tabs=$('#cxTabs'),plate=$('#cxPlate'),head=document.querySelector('.cx-head');
tabs.innerHTML=CX.map((c,i)=>`<button class="cx-tab" role="tab" aria-selected="false" style="--tc:${c.c}" data-i="${i}"><img src="${c.img}" alt=""><span>${c.n}</span></button>`).join('');
const tabEls=[...tabs.children];
let cur=-1,busy=false;
function plateEl(i){const d=document.createElement('div');d.className='pl';d.innerHTML=`<img src="${CX[i].img}" alt="${CX[i].n}">`;return d;}
function text(i){const c=CX[i];$('#cxTitle').textContent=c.n;$('#cxDesc').textContent=c.d;$('#cxCta').textContent='تسوّق '+c.n;$('#cxCount').textContent=String(i+1).padStart(2,'0')+' / '+String(CX.length).padStart(2,'0');}
function go(i,dir){if(busy)return;i=(i+CX.length)%CX.length;if(i===cur)return;busy=true;
 if(dir===undefined)dir=cur<0||i>cur?1:-1;
 sec.style.setProperty('--cxc',CX[i].c);tabEls.forEach((t,j)=>t.setAttribute('aria-selected',j===i));
 const old=plate.querySelector('.pl'),nw=plateEl(i);plate.appendChild(nw);
 if(old){old.animate([{transform:'translateX(0) rotate(0)'},{transform:`translateX(${dir*-120}%) rotate(${dir*-120}deg)`}],{duration:950,easing:'cubic-bezier(.6,0,.3,1)',fill:'forwards'}).onfinish=()=>old.remove();
  nw.animate([{transform:`translateX(${dir*120}%) rotate(${dir*120}deg)`},{transform:'translateX(0) rotate(0)'}],{duration:950,easing:'cubic-bezier(.6,0,.3,1)',fill:'backwards'});
  head.classList.add('out');setTimeout(()=>{text(i);head.classList.remove('out')},420);}
 else{text(i);nw.animate([{transform:'translateY(40%) rotate(-90deg)',opacity:0},{transform:'none',opacity:1}],{duration:1000,easing:'cubic-bezier(.2,.9,.3,1)'});}
 cur=i;setTimeout(()=>busy=false,960);}
tabs.addEventListener('click',e=>{const b=e.target.closest('.cx-tab');if(b)go(+b.dataset.i)});
$('#cxNext').addEventListener('click',()=>go(cur+1,1));$('#cxPrev').addEventListener('click',()=>go(cur-1,-1));
let sx=null;plate.parentElement.addEventListener('pointerdown',e=>sx=e.clientX);plate.parentElement.addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>50)go(e.clientX<sx?cur+1:cur-1,e.clientX<sx?1:-1);sx=null});
plate.parentElement.addEventListener('pointermove',e=>{const pl=plate.querySelector('.pl:last-child img');if(pl)pl.style.transform=`rotate(${(e.clientX/innerWidth-.5)*-30}deg)`});
go(0);
let auto=setInterval(()=>{const r=sec.getBoundingClientRect();if(r.top<innerHeight*.5&&r.bottom>innerHeight*.5&&!sec.matches(':hover'))go(cur+1,1)},5000);
}


/* ===== ps: رفوف المنتجات + العروض + آراء العملاء ===== */
{
const CUT={apple:'assets/img/fx_apple_c.webp',banana:'assets/img/fx_banana_c.webp',orange:'assets/img/fx_orange_c.webp',kiwi:'assets/img/bn_pk_kiwi_c.webp',blueberry:'assets/img/bn_pk_blueberry_c.webp',grapes:'assets/img/bn_pk_grapes_c.webp',mandarin:'assets/img/bn_pk_mandarin_c.webp',guava:'assets/img/bn_pk_guava_c.webp',onion:'assets/img/bn_pk_onion_c.webp',potato:'assets/img/bn_pk_potato_c.webp',carrot:'assets/img/bn_pk_carrot_c.webp',ypepper:'assets/img/bn_pk_ypepper_c.webp',corn:'assets/img/bn_pk_corn_c.webp',beans:'assets/img/bn_pk_beans_c.webp',gchili:'assets/img/bn_pk_gchili_c.webp',mint:'assets/img/bn_pk_mint_c.webp',dill:'assets/img/bn_pk_dill_c.webp',sonion:'assets/img/bn_pk_sonion_c.webp',parsley:'assets/img/bn_pk_parsley_c.webp',coriander:'assets/img/bn_pk_coriander_c.webp',tomato:'assets/img/bn_pk_tomato_c.webp',cucumber:'assets/img/bn_pk_cucumber_c.webp',walnut:'assets/img/bn_pk_walnut_c.webp'};
const IM={cnashi:'assets/img/bn_pk_cnashi.webp',cnavel:'assets/img/bn_pk_cnavel.webp',cvalencia:'assets/img/bn_pk_cvalencia.webp',kiwi:'assets/img/bn_pk_kiwi.webp',blueberry:'assets/img/bn_pk_blueberry.webp',grapes:'assets/img/bn_pk_grapes.webp',mandarin:'assets/img/bn_pk_mandarin.webp',guava:'assets/img/bn_pk_guava.webp',nashi:'assets/img/bn_pk_nashi.webp',onion:'assets/img/bn_pk_onion.webp',potato:'assets/img/bn_pk_potato.webp',carrot:'assets/img/bn_pk_carrot.webp',ypepper:'assets/img/bn_pk_ypepper.webp',corn:'assets/img/bn_pk_corn.webp',beans:'assets/img/bn_pk_beans.webp',gchili:'assets/img/bn_pk_gchili.webp',mint:'assets/img/bn_pk_mint.webp',dill:'assets/img/bn_pk_dill.webp',sonion:'assets/img/bn_pk_sonion.webp',parsley:'assets/img/bn_pk_parsley.webp',coriander:'assets/img/bn_pk_coriander.webp',walnut:'assets/img/bn_pk_walnut.webp',apple:'assets/img/fx_apple_w.webp',banana:'assets/img/fx_banana_w.webp',orange:'assets/img/fx_orange_w.webp',tomato:'assets/img/bn_pk_tomato2.webp',cucumber:'assets/img/bn_pk_cucumber2.webp',vegbox:'assets/img/bn_st_vegbox.webp',fruitbox:'assets/img/bn_st_fruitbox.webp',pack:'assets/img/bn_st_pack.webp'};
/* [الاسم، السعر، السعر قبل الخصم، الصورة (أو رمز مؤقت)، الوسوم] */
const SH={
fruits:[['كيوي ذهبي زيسبري – عبوة 6 قطع',19.99,0,'kiwi',['جاهز للأكل','الأكثر مبيعًا']],['توت دريسكول، علبة 0.125 كجم',12.99,0,'blueberry',['جاهز للأكل']],['تفاح رويال جالا – عبوة 1 كجم',9.99,0,'apple',['طازج ومقرمش']],['عنب أبيض بدون بذور – عبوة 0.5',9.99,0,'grapes',['جاهز للأكل','حلو المذاق']],['يوسف أفندي – عبوة 1 كجم',14.99,0,'mandarin',['جاهز للأكل']],['موز الشربتلي – حزمة 1 كجم',6.99,0,'banana',['يكتمل نضجه في المنزل','الأفضل في موسمه']]],
veg:[['بصل أحمر – كيس 1.6 كجم',9.99,0,'onion',['عبوة اقتصادية','من أساسيات الطبخ']],['بقدونس – حزمة 0.1 كجم',1.99,0,'parsley',['من أساسيات الطبخ','نكهة عطرية']],['طماطم دائرية – عبوة 1 كجم',8.99,0,'tomato',['من أساسيات الطبخ']],['جزر وسط – كيس 1 كجم',9.99,0,'carrot',['جودة ممتازة','حلو المذاق']],['بطاطس محلي – كيس 1.6 كجم',7.99,0,'potato',['من الأساسيات اليومية','جودة ممتازة']],['خيار – عبوة 1 كجم',6.99,0,'cucumber',['من أساسيات الطبخ','من الأساسيات اليومية']]],
offers:[['ذرة حلوة، مطبوخة مسبقًا، قطعة واحدة',3.50,5.99,'corn',['من أساسيات الطبخ']],['فلفل حلو أصفر، علبة 1 كيلو',13.50,16.99,'ypepper',['طازج ومقرمش','ينفد بسرعة']],['فاصوليا – عبوة 0.5 كجم',5.99,8.99,'beans',['من أساسيات الطبخ']],['جوز – عبوة 0.5 كجم',12.50,16.99,'walnut',['وجبة خفيفة صحية']],['جوافة – كرتون 2 كجم',13.99,24.99,'guava',['يكتمل نضجه في المنزل']],['برتقال أبو سرة – كيس 2 كجم',14.99,19.99,'orange',['جاهز للأكل','حلو المذاق']]],
cartons:[['برتقال، سرة، كرتونة 14 كيلو',85,0,'cnavel',['عبوة اقتصادية']],['برتقال، فالنسيا للعصير، كرتونة 14 كيلو',75,0,'cvalencia',['غني بالعصارة']],['كمثرى يا ناشي – كرتون 3 كجم',29.99,0,'cnashi',['يكتمل نضجه في المنزل','ينفد بسرعة']],['صندوق خضار متنوع – كرتون',99.99,0,'vegbox',['عبوة اقتصادية','باقي 4 فقط']],['صندوق فواكه متنوع – كرتون',99.99,0,'fruitbox',['عبوة اقتصادية','ينفد بسرعة']],['صندوق فواكه متنوعة للمكاتب – كرتون',99.99,0,'pack',['عبوة اقتصادية','ينفد بسرعة']]],
herbs:[['فلفل أخضر حار محلي – عبوة 0.3 كجم',2.99,0,'gchili',['من أساسيات الطبخ']],['نعناع مديني – عبوة 0.1 كجم',1.99,0,'mint',['نكهة عطرية']],['شبت – 0.1 كجم',1.99,0,'dill',['من أساسيات الطبخ']],['بصل أخضر – حزمة 0.2 كجم',3.50,0,'sonion',['من أساسيات الطبخ']],['بقدونس – حزمة 0.1 كجم',1.99,0,'parsley',['من أساسيات الطبخ','نكهة عطرية']],['كزبرة – حزمة 0.1 كجم',1.99,0,'coriander',['نكهة عطرية']]]};
const plus='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const card=(p,k)=>{const [n,pr,old,im,tags]=p,src=IM[im],cut=CUT[im];
 return `<article class="pk${cut?' has-c':''}" role="listitem"><div class="pk-img">${old?`<span class="pk-off">-${Math.round((old-pr)/old*100)}%</span>`:''}${cut?`<img class="pk-c" src="${cut}" alt="" aria-hidden="true" loading="lazy" decoding="async">`:''}${src?`<img class="pk-w" src="${src}" alt="${n}" loading="lazy" decoding="async">`:`<span class="pk-ph" role="img" aria-label="${n}">${im}</span>`}<button class="pk-add" data-buy="${pr}" data-name="${n}" aria-label="أضف ${n} للسلة">${plus}</button></div>
 <div class="pk-body"><div class="pk-price"><b>${pr.toFixed(2)}</b><small>ر.س</small>${old?`<s>${old.toFixed(2)}</s>`:''}</div><h3>${n}</h3><div class="pk-tags">${tags.map(t=>`<span>${t}</span>`).join('')}</div></div></article>`;};
document.querySelectorAll('[data-shelf]').forEach(b=>{const k=b.dataset.shelf,rail=b.querySelector('.ps-rail');if(!SH[k])return;rail.innerHTML=SH[k].map(p=>card(p,k)).join('');
 const bar=b.querySelector('.ps-bar i'),prev=b.querySelector('.ps-prev'),next=b.querySelector('.ps-next');
 const upd=()=>{const max=rail.scrollWidth-rail.clientWidth,p=max>0?Math.abs(rail.scrollLeft)/max:1,vis=rail.clientWidth/rail.scrollWidth;
  bar.style.width=Math.min(100,(vis+(1-vis)*p)*100)+'%';prev.disabled=p<.01;next.disabled=p>.99;};
 const step=()=>rail.querySelector('.pk').offsetWidth+16;
 /* في الاتجاه العربي: "التالي" يمشي لليسار */
 next.addEventListener('click',()=>rail.scrollBy({left:-step()*2,behavior:'smooth'}));prev.addEventListener('click',()=>rail.scrollBy({left:step()*2,behavior:'smooth'}));
 rail.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
 /* سحب بالماوس */
 let dx=null,sl=0,mv=0;rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.target.closest('button'))return;dx=e.clientX;sl=rail.scrollLeft;mv=0;});
 addEventListener('pointermove',e=>{if(dx===null)return;const d=e.clientX-dx;mv=Math.abs(d);if(mv>6){rail.classList.add('drag');rail.scrollLeft=sl-d;}});
 addEventListener('pointerup',()=>{if(dx===null)return;dx=null;setTimeout(()=>rail.classList.remove('drag'),0);});
 /* دخول الكروت بالتتابع */
 if(window.gsap&&window.ScrollTrigger&&!SA.reduce)gsap.from(rail.children,{y:40,opacity:0,duration:.8,ease:'power3.out',stagger:.07,clearProps:'transform,opacity',scrollTrigger:{trigger:rail,start:'top 88%',once:true}});
});
/* الجوال: لمسة على الصورة = تشوفها مقطّعة */
document.addEventListener('click',e=>{const im=e.target.closest('.pk.has-c .pk-img');if(!im||e.target.closest('[data-buy]'))return;const c=im.closest('.pk');document.querySelectorAll('.pk.cut').forEach(x=>x!==c&&x.classList.remove('cut'));c.classList.toggle('cut');});
/* أضف للسلة */
let tt2;document.addEventListener('click',e=>{const b=e.target.closest('[data-buy]');if(!b)return;
 const fc=b.closest('.flp');if(fc){SA.flyToCart(fc.querySelector('.flp-img img'));SHOP.n++;SHOP.tot+=+b.dataset.buy;renderGrid();const c0=$('#cart');c0.classList.add('bump');setTimeout(()=>c0.classList.remove('bump'),300);return}
 const card=b.closest('.pk'),img=card&&card.querySelector((card.matches(':hover')||card.classList.contains('cut'))&&card.classList.contains('has-c')?'.pk-c':'.pk-w');if(img)SA.flyToCart(img);else SA.bumpCart();
 SHOP.n++;SHOP.tot+=+b.dataset.buy;renderGrid();const c=$('#cart');c.classList.add('bump');setTimeout(()=>c.classList.remove('bump'),300);
 const t=$('#toast');t.textContent='انضاف للسلة: '+b.dataset.name;t.classList.add('show');clearTimeout(tt2);tt2=setTimeout(()=>t.classList.remove('show'),1800);
 if(window.Motion&&!SA.reduce)Motion.animate(b,{scale:[1,.8,1.15,1]},{duration:.45});});
/* عدّاد العروض: لين نهاية اليوم */
const tm=$('#psTimer');const tick=()=>{const n=new Date(),e=new Date(n);e.setHours(24,0,0,0);let s=Math.max(0,(e-n)/1000|0);const h=s/3600|0;s-=h*3600;const m=s/60|0;s-=m*60;tm.textContent=[h,m,s].map(v=>String(v).padStart(2,'0')).join(':');};tick();setInterval(tick,1000);
/* آراء العملاء */
const RV=[['Amal Alansari','تجنن رقيقة ومنعشه تجربتي معها 🤍👍🏻 وااااو وااااو وااااو ، شكرًا نادي الشربتلي ☘️ الورد عندكم يفوز رقم واحد 🥇','#F06A8C'],
['Khaldoun Alsabbagh','هاذا تاني طلب من متجركم ماشاء الله الله يسعدكم أمل ان تستمروا بهذه الطريقة من الخدمة والجودة','#F39A2B'],
['Rawan Al','الفواكه والخضار نظيفة ولذيذة وتوصل باااردة والتوصيل سريع والموقع جدا سهل ومريح 👍🏻✨','#4FAF32'],
['شوق الجهني','الورد جميل ولا غلطه كل يوم يصير احلى وعاش اسبوعين 💗💗💗💗💗💗','#D7263D']];
$('#rvGrid').innerHTML=RV.map(r=>`<article class="rv"><div class="rv-top"><span class="rv-av" style="background:${r[2]}" aria-hidden="true">${r[0].trim()[0]}</span><div><b>${r[0]}</b><small>مشترون موثّقون</small><div class="rv-stars" aria-label="5 من 5">★★★★★</div></div></div><p>${r[1]}</p></article>`).join('');
if(window.gsap&&window.ScrollTrigger&&!SA.reduce)gsap.from('#rvGrid .rv',{y:50,opacity:0,rotation:2,duration:.9,ease:'power3.out',stagger:.1,clearProps:'transform,opacity',scrollTrigger:{trigger:'#rvGrid',start:'top 88%',once:true}});
}

/* ===== st: مشاهد المزايا — حملة إعلانية تمشي مع السكرول (GSAP ScrollTrigger) ===== */
{
const sec=$('#features'),G=window.gsap,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const T=[...sec.querySelectorAll('.st-t')],steps=[...sec.querySelectorAll('.st-steps button')],cur=$('#stCur');
$('#stTicks').innerHTML=Array.from({length:12},(_,k)=>{const a=k/12*Math.PI*2;return `<line x1="${(100+Math.sin(a)*76).toFixed(1)}" y1="${(100-Math.cos(a)*76).toFixed(1)}" x2="${(100+Math.sin(a)*85).toFixed(1)}" y2="${(100-Math.cos(a)*85).toFixed(1)}"/>`}).join('');
if(!G||!window.ScrollTrigger||RM){sec.classList.add('st-static');}
else{
 const mob=()=>innerWidth<=900;
 const van=$('#stVan'),wh=[...sec.querySelectorAll('.st-wh')],road=$('#stRoad'),badge=$('#stBadge'),bg=$('#stBg');
 const basket=$('#stBasket'),bits=[...sec.querySelectorAll('.st-bit')];
 const pack=$('#stPack'),clockW=$('#stClockW'),fruits=[...sec.querySelectorAll('.st-fruit')],hm=$('#stHandM'),hh=$('#stHandH');
 const phone=$('#stPhone'),feed=$('#stFeed'),order=$('#stOrder'),bubble=$('#stBubble'),fbox=$('#stFbox');
 /* عرض الصندوق = وحدة القياس للعناصر الطايرة، عشان تبقى ملتصقة فيه بكل المقاسات */
 const BW=()=>basket.offsetWidth||innerWidth*.4;
 /* أماكن الختم والساعة: جنب بداية العنوان (يسار النص) على الديسكتوب */
 const pinEl=sec.querySelector('.st-pin');
 const off=el=>{let x=0,y=0,n=el;while(n&&n!==pinEl){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}return[x,y]};
 const nearTitle=(art,el,fx,fy)=>{const h=art.querySelector('h2'),[x,y]=off(h),r=document.createRange();r.selectNodeContents(h);
  const tw=Math.min(h.offsetWidth,r.getBoundingClientRect().width);el.style.left=(x+h.offsetWidth-tw-el.offsetWidth*fx)+'px';el.style.top=(y-el.offsetHeight*fy)+'px';el.style.bottom='auto';};
 const place=()=>{if(mob()){const[vx,vy]=off(van);badge.style.left=(vx+van.offsetWidth*.97-badge.offsetWidth)+'px';badge.style.top=(vy-badge.offsetHeight*.45)+'px';clockW.style.left=clockW.style.top=clockW.style.bottom='';return}
  nearTitle(T[0],badge,.9,.62);nearTitle(T[2],clockW,.95,.55);};
 place();ScrollTrigger.addEventListener('refreshInit',place);addEventListener('resize',place);
 const tl=G.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:sec,start:'top top',end:'bottom bottom',scrub:.7,invalidateOnRefresh:true,
  onUpdate:s=>{const p=s.progress*4;steps.forEach((el,i)=>el.firstChild.style.setProperty('--f',Math.max(0,Math.min(1,p-i)).toFixed(3)));
   const n=Math.min(4,Math.floor(p)+1);cur.textContent='0'+n;steps.forEach((el,i)=>el.setAttribute('aria-current',i===n-1));}}});
 /* النص: يظهر بالتتابع (أيقونة ← رقم ← عنوان ← وصف ← زر) */
 const tin=(el,at)=>{const kids=[...el.children];tl.set(el,{autoAlpha:1},at);
  tl.fromTo(kids,{autoAlpha:0,y:34},{autoAlpha:1,y:0,duration:.13,ease:'power2.out',stagger:.025},at);
  tl.fromTo(el.querySelector('.st-ic'),{scale:.4,rotation:-30},{scale:1,rotation:0,duration:.16,ease:'back.out(2)'},at);};
 const tout=(el,at)=>tl.to(el,{autoAlpha:0,y:-30,duration:.1,ease:'power1.in'},at);
 /* 1) توصيل مجاني: الفان يدخل من اليسار مع تكبير خفيف، يوقف على الأرضية، بعده الختم ثم النص */
 const vb=sec.querySelector('.st-vbody'),dust=[...sec.querySelectorAll('.st-dust')],floor=sec.querySelector('.st-floor'),roadW=sec.querySelector('.st-road');
 tl.fromTo([floor,roadW],{autoAlpha:0},{autoAlpha:1,duration:.12},0);
 tl.fromTo(van,{x:()=>-innerWidth*(mob()?1:.7),scale:.9,autoAlpha:1},{x:0,scale:1,duration:.45,ease:'power2.out'},0);
 tl.fromTo(wh,{rotation:0},{rotation:1080,duration:.45,ease:'power2.out'},0);
 tl.fromTo(road,{xPercent:-30},{xPercent:-16,duration:.45,ease:'power2.out'},0);
 tl.fromTo(dust,{autoAlpha:1},{autoAlpha:0,duration:.05},.38);
 tl.fromTo(vb,{rotation:0},{rotation:1,transformOrigin:'80% 95%',duration:.04,ease:'power1.out'},.42);tl.to(vb,{rotation:0,duration:.08,ease:'power2.out'},.46);
 tl.fromTo(badge,{autoAlpha:0,scale:.7,rotation:-14,y:16},{autoAlpha:1,scale:1,rotation:-8,y:0,duration:.14,ease:'power3.out'},.47);
 tin(T[0],.52);
 tout(T[0],.88);tl.to([van,floor,roadW,badge],{autoAlpha:0,duration:.12,ease:'power1.in'},.88);
 tl.to(bg,{backgroundColor:'#CDE8A6',duration:.15},.9);
 /* 2) طازج دائمًا: الصندوق يطلع، والخضار يطلع منه لطبقات خلف وقدّام */
 tl.fromTo(basket,{autoAlpha:0,y:90,scale:.9},{autoAlpha:1,y:0,scale:1,duration:.28,ease:'power3.out'},1.0);
 bits.forEach((b,i)=>{const dx=+b.dataset.x,dy=+b.dataset.y,r=+b.dataset.r,back=b.classList.contains('back');
  tl.fromTo(b,{autoAlpha:0,x:0,y:()=>BW()*.08,scale:.3,rotation:0},{autoAlpha:1,x:()=>dx/100*BW(),y:()=>dy/100*BW(),scale:1,rotation:r,duration:.3,ease:'back.out(1.3)'},1.12+(back?.06:0)+i*.02);
  tl.to(b,{y:()=>dy/100*BW()-BW()*(back?.015:.035),rotation:r+(i%2?8:-8),duration:.42},1.44);});
 tin(T[1],1.3);
 tout(T[1],1.86);tl.to(basket,{autoAlpha:0,y:-50,scale:.95,duration:.13,ease:'power1.in'},1.86);tl.to(bits,{autoAlpha:0,scale:.5,duration:.11},1.86);
 tl.to(bg,{backgroundColor:'#FFF1B8',duration:.15},1.9);
 /* 3) التحضير في نفس اليوم: الصندوق، الساعة وراه، وفواكه حوله؛ العقارب تدور مع السكرول */
 tl.fromTo(pack,{autoAlpha:0,y:90,scale:.9},{autoAlpha:1,y:0,scale:1,duration:.28,ease:'power3.out'},2.0);
 tl.fromTo(clockW,{autoAlpha:0,y:50,scale:.75},{autoAlpha:1,y:0,scale:1,duration:.22,ease:'back.out(1.5)'},2.1);
 fruits.forEach((f,i)=>{tl.fromTo(f,{autoAlpha:0,x:0,y:()=>BW()*.06,scale:.4,rotation:0},{autoAlpha:1,x:()=>+f.dataset.x/100*BW(),y:()=>+f.dataset.y/100*BW(),scale:1,rotation:+f.dataset.r,duration:.28,ease:'back.out(1.3)'},2.16+i*.04);});
 tl.fromTo(hm,{rotation:0},{rotation:720,svgOrigin:'100 100',duration:.6},2.24);tl.fromTo(hh,{rotation:0},{rotation:60,svgOrigin:'100 100',duration:.6},2.24);
 tin(T[2],2.32);
 tout(T[2],2.88);tl.to([pack,clockW],{autoAlpha:0,y:-50,duration:.12,ease:'power1.in'},2.88);tl.to(fruits,{autoAlpha:0,scale:.5,duration:.1},2.88);
 tl.to(bg,{backgroundColor:'#F8D6DE',duration:.15},2.9);
 /* 4) سهولة وراحة: الجوال، بعدين الصندوق قدّامه، الإشعار، و"تم الطلب" */
 tl.fromTo(phone,{autoAlpha:0,y:()=>innerHeight*.45,rotation:4},{autoAlpha:1,y:0,rotation:-6,duration:.3,ease:'power3.out'},3.0);
 tl.fromTo(fbox,{autoAlpha:0,y:80,x:40,scale:.9},{autoAlpha:1,y:0,x:0,scale:1,duration:.26,ease:'power3.out'},3.12);
 tl.fromTo(feed,{y:0},{y:()=>-feed.scrollHeight*.25,duration:.4,ease:'power1.inOut'},3.18);
 tl.fromTo(bubble,{autoAlpha:0,scale:.5,y:20},{autoAlpha:1,scale:1,y:0,duration:.13,ease:'back.out(2)'},3.3);
 tl.fromTo(order,{autoAlpha:0,y:24},{autoAlpha:1,y:0,duration:.12,ease:'back.out(2)'},3.56);
 tin(T[3],3.26);
 tl.to({},{duration:.01},4);
 /* أشرطة التقدّم: الضغط ينقل للمشهد */
 steps.forEach((b,i)=>b.addEventListener('click',()=>{const st=tl.scrollTrigger,y=st.start+(st.end-st.start)*((i+.62)/4);SA.lenis?SA.lenis.scrollTo(y,{duration:1.4}):scrollTo({top:y,behavior:'smooth'});}));
}
}

{const nv=$('#nav'),hero=$('#top');let ly=0;const heroR=SA.track(hero),red=()=>nv.classList.toggle('on-red',heroR.rect().bottom>80);red();addEventListener('scroll',()=>{const y=scrollY;red();nv.classList.toggle('compact',y>120&&y>ly);if(y<ly-8)nv.classList.remove('compact');ly=y},{passive:true});
document.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.seg button').forEach(x=>x.classList.toggle('on',x===b));SA.scrollTo(b.dataset.seg)}));}

}
