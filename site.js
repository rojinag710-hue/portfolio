// ---- Contact links: add your usernames once and every page updates ----
// github: username or full link | linkedin: username (the part after /in/) or full link
const CONTACT={github:'',linkedin:''};
document.querySelectorAll('[data-contact]').forEach(a=>{
  const k=a.dataset.contact,v=(CONTACT[k]||'').trim();if(!v)return;
  if(k==='github')a.href=/^https?:/.test(v)?v:'https://github.com/'+v;
  if(k==='linkedin')a.href=/^https?:/.test(v)?v:'https://www.linkedin.com/in/'+v;
});

// ---- Light / dark theme ----
const themeBtn=document.querySelector('.theme-btn');
if(themeBtn){
  const paint=()=>{const d=document.documentElement.dataset.theme==='dark';
    themeBtn.setAttribute('aria-pressed',d);themeBtn.setAttribute('aria-label',d?'Switch to light theme':'Switch to dark theme')};
  paint();
  themeBtn.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
    document.documentElement.dataset.theme=next;try{localStorage.setItem('rg-theme',next)}catch(e){}paint()});
}

// ---- Copy buttons on code blocks ----
document.querySelectorAll('pre:not(.dev-code):not(.mini-json)').forEach(pre=>{
  const box=document.createElement('div');box.className='codebox';pre.parentNode.insertBefore(box,pre);box.appendChild(pre);
  const b=document.createElement('button');b.type='button';b.className='copy';b.textContent='Copy';b.setAttribute('aria-label','Copy this code');box.prepend(b);
  b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(pre.innerText);b.textContent='Copied!';b.classList.add('ok')}catch(e){b.textContent='Press Ctrl+C'}
    setTimeout(()=>{b.textContent='Copy';b.classList.remove('ok')},1800)});
});

// ---- Scroll progress bar, back-to-top button, reveal on scroll ----
const bar=document.createElement('div');bar.className='progress-bar';document.body.prepend(bar);
const topBtn=document.querySelector('.to-top');
const onScroll=()=>{const h=document.documentElement,max=h.scrollHeight-h.clientHeight;
  bar.style.width=(max>0?h.scrollTop/max*100:0)+'%';if(topBtn)topBtn.classList.toggle('show',h.scrollTop>700)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
if(topBtn)topBtn.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll('.sec,.cards article,.id-card,.profile,.contact-card,.demo,.jump,.pager a,.chips,.node,.practice').forEach(el=>{el.classList.add('reveal');rv.observe(el)});
}

// ---- Splash screen: click or press Escape to skip, otherwise it ends by itself ----
const splash=document.getElementById('splash'),root=document.documentElement;
if(splash){
  const done=()=>{root.classList.remove('splash-on');splash.remove()};
  splash.addEventListener('click',done);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')done()});
  setTimeout(done,3300);
}

// Mobile menu toggle and "on this page" highlighting
const btn=document.querySelector('.menu'),nav=document.querySelector('.top nav');
btn.addEventListener('click',()=>{const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',open)});
const links=[...document.querySelectorAll('.toc a')];
if(links.length&&'IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-20% 0px -70% 0px'});
  links.forEach(l=>{const t=document.querySelector(l.getAttribute('href'));if(t)io.observe(t)});
}

// ---- Hero: light follows the mouse, mockup tilts slightly ----
const heroWrap=document.querySelector('.hero-wrap'),vis=document.querySelector('.hero-vis');
if(heroWrap&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&matchMedia('(hover: hover)').matches){
  heroWrap.addEventListener('mousemove',e=>{const r=heroWrap.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    heroWrap.style.setProperty('--mx',(x*100)+'%');heroWrap.style.setProperty('--my',(y*100)+'%');
    if(vis)vis.style.transform='perspective(1100px) rotateY('+((x-.5)*7)+'deg) rotateX('+((.5-y)*6)+'deg)'});
  heroWrap.addEventListener('mouseleave',()=>{if(vis)vis.style.transform=''});
}

// ---- Home cards: preview video plays on hover (or when the card is in view on touch screens) ----
(function(){
  const cards=document.querySelectorAll('.sec'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!cards.length||calm)return;
  const start=c=>{const v=c.querySelector('video');if(!v)return;if(!v.getAttribute('src'))v.src=v.dataset.src;v.currentTime=0;
    v.play().then(()=>{v.classList.add('on');c.querySelector('.shot-view').classList.add('playing')}).catch(()=>{})};
  const stop=c=>{const v=c.querySelector('video');if(!v)return;v.pause();v.classList.remove('on');c.querySelector('.shot-view').classList.remove('playing')};
  cards.forEach(c=>{['mouseenter','focusin'].forEach(e=>c.addEventListener(e,()=>start(c)));['mouseleave','focusout'].forEach(e=>c.addEventListener(e,()=>stop(c)))});
  if(matchMedia('(hover: none)').matches&&'IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?start(e.target):stop(e.target)),{threshold:.7});
    cards.forEach(c=>io.observe(c));
  }
})();

// ---- Clips: play when on screen, pause when off screen ----
(function(){
  const vids=document.querySelectorAll('.clip video');if(!vids.length)return;
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(calm||!('IntersectionObserver' in window))return;
  const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting)v.play().catch(()=>{});else v.pause()}),{threshold:.5});
  vids.forEach(v=>io.observe(v));
})();
