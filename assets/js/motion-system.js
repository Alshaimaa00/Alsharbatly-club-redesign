/* ===== SA — نظام الحركة (GSAP + ScrollTrigger + Lenis + Motion) =====
   كل شي هنا له بديل: لو ما تحمّلت مكتبة من الـ CDN، الصفحة تشتغل بالطريقة القديمة. */
window.SA=(()=>{
const G=window.gsap,ST=window.ScrollTrigger,M=window.Motion;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const hasG=!!(G&&ST);
const cl=v=>Math.min(1,Math.max(0,v));
let lenis=null;
if(hasG){
 G.registerPlugin(ST);
 if(window.Lenis&&!reduce){
  try{
   lenis=new Lenis({lerp:.1,smoothWheel:true,syncTouch:false,autoRaf:false,anchors:false,allowNestedScroll:true});
   lenis.on('scroll',ST.update);
   G.ticker.add(t=>lenis.raf(t*1000));
   G.ticker.lagSmoothing(0);
  }catch(e){console.warn('Lenis off',e);lenis=null}
 }
}
document.documentElement.classList.toggle('sa-on',hasG);

/* ---------- تتبّع موقع قسم بالنسبة للسكرول ----------
   rect() يرجّع نفس قيم getBoundingClientRect (top/bottom/height) بدون ما يقيس الصفحة كل فريم.
   raw() = -top/(height-innerHeight)  ← نفس معادلة الكود الأصلي بالضبط. */
const tracks=[];
function track(el){
 const o={el,top0:0,h:0};
 if(hasG){
  o.st=ST.create({trigger:el,start:'top top',end:'bottom bottom'});
  /* المقاسات الدقيقة (كسور البكسل) عشان المعادلة تطابق getBoundingClientRect حرفياً */
  o.sync=()=>{const r=el.getBoundingClientRect();o.top0=r.top+scrollY;o.h=r.height};
  o.sync();tracks.push(o);
  o.rect=()=>{const top=o.top0-scrollY;return{top,height:o.h,bottom:top+o.h}};
 }else{
  o.rect=()=>el.getBoundingClientRect();
 }
 o.raw=()=>{const r=o.rect();return -r.top/(r.height-innerHeight)};
 o.get=()=>cl(o.raw());
 o.onScreen=(m=0)=>{const r=o.rect();return r.bottom>-m&&r.top<innerHeight+m};
 return o;
}
if(hasG){
 ST.addEventListener('refresh',()=>tracks.forEach(t=>t.sync()));
 /* أي تغيّر في طول الصفحة (صور، خطوط) → نحدّث المواقع */
 let rt;const ro=new ResizeObserver(()=>{clearTimeout(rt);rt=setTimeout(()=>ST.refresh(),120)});
 ro.observe(document.body);
 addEventListener('load',()=>ST.refresh());
 document.fonts&&document.fonts.ready.then(()=>ST.refresh());
}

/* ---------- لوب الفريمات: بعد تحديث Lenis في نفس الفريم ---------- */
function loop(fn){
 if(hasG)G.ticker.add(()=>fn(performance.now()));
 else{const f=n=>{fn(n);requestAnimationFrame(f)};requestAnimationFrame(f)}
}

/* ---------- سكرول لعنصر ---------- */
const pad=()=>parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
function scrollTo(t,o={}){
 if(typeof t==='string')t=document.querySelector(t);if(!t)return;
 if(lenis){lenis.scrollTo(t.id==='top'?0:t,{offset:t.id==='top'?0:-pad(),immediate:!!o.immediate,force:true,duration:o.immediate?0:1.2});}
 else t.scrollIntoView({behavior:o.immediate?'instant':'smooth'});
}
/* روابط #القسم داخل الصفحة تمر على Lenis (اللي عندها معالج خاص تتجاهل) */
document.addEventListener('click',e=>{
 if(!lenis||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey)return;
 const a=e.target.closest('a[href^="#"]');if(!a)return;
 const id=a.getAttribute('href');if(id.length<2)return;
 const t=document.querySelector(id);if(!t)return;
 e.preventDefault();scrollTo(t);
});

/* ---------- سبرنق صغير (Motion) لخصائص CSS المستقلة: translate / scale / rotate ----------
   نستخدم الخصائص المستقلة عشان ما نخرب transform اللي في الـ CSS (hover وغيره) */
function setProp(el,s){
 if('x' in s||'y' in s)el.style.translate=`${s.x||0}px ${s.y||0}px`;
 if('scale' in s)el.style.scale=s.scale;
}
function spring(el,vals,o={}){
 const s=el._sa||(el._sa={x:0,y:0,scale:1});
 Object.entries(vals).forEach(([k,to])=>{
  el._saA=el._saA||{};el._saA[k]&&el._saA[k].stop&&el._saA[k].stop();
  if(!M||reduce){s[k]=to;setProp(el,s);return}
  el._saA[k]=M.animate(s[k],to,{type:'spring',stiffness:o.stiffness||380,damping:o.damping||20,mass:o.mass||1,
   onUpdate:v=>{s[k]=v;setProp(el,s)}});
 });
}

/* ---------- data-reveal ---------- */
function splitWords(el){
 if(el.dataset.saSplit||el.children.length)return [el];
 el.dataset.saSplit=1;
 const parts=el.textContent.trim().split(/(\s+)/);
 el.textContent='';
 const ws=[];
 parts.forEach(p=>{if(/^\s+$/.test(p)){el.appendChild(document.createTextNode(' '));return}
  const s=document.createElement('span');s.className='sa-w';s.textContent=p;el.appendChild(s);ws.push(s)});
 el.setAttribute('aria-label',parts.join(''));
 return ws;
}
function initReveal(root=document){
 if(!hasG||reduce)return;
 root.querySelectorAll('[data-reveal]').forEach(el=>{
  if(el._saR)return;el._saR=1;
  const kind=el.dataset.reveal||'up',st={trigger:el,start:'top 88%',once:true};
  if(kind==='words'){
   const ws=splitWords(el);
   G.from(ws,{yPercent:70,opacity:0,rotate:-3,duration:.9,ease:'power3.out',stagger:.07,scrollTrigger:st,clearProps:'transform,opacity'});
  }else if(kind==='scale'){
   G.from(el,{scale:.86,opacity:0,duration:1,ease:'back.out(1.6)',scrollTrigger:st,clearProps:'transform,opacity'});
  }else{
   G.from(el,{y:50,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:st,clearProps:'transform,opacity'});
  }
 });
}

/* ---------- data-parallax="px" (يتحرك بين +px و -px أثناء مروره بالشاشة) ---------- */
function initParallax(root=document){
 if(!hasG||reduce)return;
 root.querySelectorAll('[data-parallax]').forEach(el=>{
  if(el._saP)return;el._saP=1;const d=+el.dataset.parallax||40;
  ST.create({trigger:el,start:'top bottom',end:'bottom top',
   onUpdate:s=>{el.style.translate=`0 ${((.5-s.progress)*2*d).toFixed(1)}px`}});
 });
}

/* ---------- data-magnetic (الأزرار تنجذب للماوس) ---------- */
function initMagnetic(root=document){
 if(!fine||reduce)return;
 root.querySelectorAll('[data-magnetic]').forEach(el=>{
  if(el._saM)return;el._saM=1;const k=+el.dataset.magnetic||.3;
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();
   spring(el,{x:(e.clientX-r.left-r.width/2)*k,y:(e.clientY-r.top-r.height/2)*k},{stiffness:300,damping:18})});
  el.addEventListener('pointerleave',()=>spring(el,{x:0,y:0},{stiffness:220,damping:12}));
 });
}

/* ---------- data-press (ضغطة ناعمة) ---------- */
function initPress(){
 document.addEventListener('pointerdown',e=>{const el=e.target.closest('[data-press]');if(!el)return;
  spring(el,{scale:.93},{stiffness:600,damping:30});
  const up=()=>{spring(el,{scale:1},{stiffness:500,damping:12});removeEventListener('pointerup',up);removeEventListener('pointercancel',up)};
  addEventListener('pointerup',up);addEventListener('pointercancel',up);
 });
}

/* ---------- data-tilt على عناصر تنرسم ديناميكي (delegation) ---------- */
function tilt(container,sel,max=6){
 if(!fine||reduce||!container)return;
 container.addEventListener('pointermove',e=>{const el=e.target.closest(sel);if(!el)return;
  const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5,m=Math.hypot(x,y);
  el.style.rotate=m<.01?'':`${-y} ${x} 0 ${(m*2*max).toFixed(2)}deg`;});
 container.addEventListener('pointerout',e=>{const el=e.target.closest(sel);if(el&&!el.contains(e.relatedTarget))el.style.rotate='';});
}

/* ---------- المنتج يطير للسلة ---------- */
function flyToCart(img,cartSel='#cart'){
 const cart=document.querySelector(cartSel);if(!img||!cart||reduce)return;
 const a=img.getBoundingClientRect(),b=cart.getBoundingClientRect();if(!a.width)return;
 const c=document.createElement('img');c.src=img.currentSrc||img.src;c.className='sa-fly';c.alt='';
 Object.assign(c.style,{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px'});
 document.body.appendChild(c);
 const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);
 const done=()=>{c.remove();bumpCart(cart)};
 if(!M){c.animate([{transform:'none'},{transform:`translate(${dx}px,${dy}px) scale(.12)`,opacity:.6}],{duration:700,easing:'cubic-bezier(.5,0,.75,0)'}).onfinish=done;return}
 const s=Math.max(.08,36/a.width);
 M.animate(c,{x:[0,dx],y:[0,dy],scale:[1,1.08,s],rotate:[0,-18],opacity:[1,1,.85]},
  {duration:.85,x:{ease:[.45,0,.2,1]},y:{ease:[.6,-0.45,.75,.4]},scale:{times:[0,.25,1]}}).then(done);
}
function bumpCart(cart=document.querySelector('#cart')){
 if(!cart||!M||reduce)return;
 M.animate(cart,{rotate:[0,-14,11,-6,3,0]},{duration:.6,ease:'easeOut'});
 const n=cart.querySelector('span');n&&M.animate(n,{y:[0,-7,0]},{duration:.45,ease:'easeOut'});
}

/* ---------- مبدّل منتجات/زهور بمؤشر ينزلق ---------- */
function segment(seg){
 if(!seg)return;const ind=document.createElement('i');ind.className='seg-ind';seg.prepend(ind);seg.classList.add('seg-js');
 const place=(inst)=>{const b=seg.querySelector('button.on');if(!b)return;
  const l=b.offsetLeft,w=b.offsetWidth;
  if(inst||!M||reduce){ind.style.left=l+'px';ind.style.width=w+'px';ind._l=l;ind._w=w;return}
  M.animate(ind,{left:[ind._l+'px',l+'px'],width:[ind._w+'px',w+'px']},{type:'spring',stiffness:420,damping:30});ind._l=l;ind._w=w;};
 place(true);addEventListener('resize',()=>place(true));
 document.fonts&&document.fonts.ready.then(()=>place(true));
 new MutationObserver(()=>place(false)).observe(seg,{subtree:true,attributes:true,attributeFilter:['class']});
}

function init(){initReveal();initParallax();initMagnetic();initPress();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();

return {hasG,lenis,reduce,track,loop,scrollTo,spring,flyToCart,bumpCart,segment,tilt,initReveal,initParallax,initMagnetic};
})();
