const menuBtn=document.getElementById('menuBtn'),navLinks=document.getElementById('navLinks');
if(menuBtn&&navLinks){menuBtn.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(open));menuBtn.textContent=open?'×':'☰';});navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navLinks.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');menuBtn.textContent='☰';}));}
const root=document.documentElement,themeBtn=document.getElementById('themeToggle');let theme='light';try{theme=localStorage.getItem('tpk-theme')|| (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){};
function setTheme(t){theme=t;root.dataset.theme=t;if(themeBtn){themeBtn.textContent=t==='dark'?'☀ Light':'☾ Dark';themeBtn.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode')}try{localStorage.setItem('tpk-theme',t)}catch(e){}}
setTheme(theme);if(themeBtn)themeBtn.addEventListener('click',()=>setTheme(theme==='dark'?'light':'dark'));
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
(()=>{const toggle=document.getElementById('assistToggle'),panel=document.getElementById('assistPanel'),close=document.getElementById('assistClose'),send=document.getElementById('assistSend'),message=document.getElementById('assistMessage'),status=document.getElementById('assistStatus');if(!toggle||!panel)return;let selected='';const open=v=>{panel.classList.toggle('open',v);toggle.setAttribute('aria-expanded',String(v));if(v&&message)message.focus()};toggle.addEventListener('click',()=>open(!panel.classList.contains('open')));close?.addEventListener('click',()=>open(false));document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});document.querySelectorAll('.assist-option').forEach(b=>b.addEventListener('click',()=>{selected=b.dataset.service;document.querySelectorAll('.assist-option').forEach(x=>x.classList.toggle('active',x===b));if(status)status.textContent='Selected: '+selected}));send?.addEventListener('click',()=>{if(!selected){status.textContent='Please choose a service first.';return}const detail=message.value.trim();const msg='Hello TPK TECH! I would like to enquire about: '+selected+(detail?'. My requirement: '+detail:'. Please contact me to discuss the details.');window.open('https://wa.me/919789317098?text='+encodeURIComponent(msg),'_blank','noopener');status.textContent='Your enquiry is ready in WhatsApp.'})})();
const params=new URLSearchParams(location.search);if(params.get('sent')==='1'){const note=document.getElementById('formNote');if(note)note.classList.add('show')}

/* Logo fallback: try logo.png, then logo.webp, then a text wordmark so the header never shows a broken image */
(function(){document.querySelectorAll('img.brand-logo').forEach(function(im){var step=0;function fail(){step++;if(step===1){im.src='logo.webp';return}var w=document.createElement('span');w.className='brand-wordmark';w.setAttribute('role','img');w.setAttribute('aria-label','TPK TECH');w.innerHTML='<span>TPK TECH<small>INNOVATE · DEVELOP · TEST · TRANSFORM</small></span>';if(im.parentNode)im.parentNode.replaceChild(w,im)}im.addEventListener('error',fail);if(im.complete&&im.naturalWidth===0)fail()})})();

/* Accessible slider: scroll-snap track, arrows, dots, keyboard, pause button, gentle autoplay (off for reduced motion) */
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-slider]').forEach(function(root){
    var track=root.querySelector('.slider-track'); if(!track) return;
    var slides=[].slice.call(track.children), dotsWrap=root.querySelector('.slider-dots');
    var prev=root.querySelector('.slider-btn.prev'), next=root.querySelector('.slider-btn.next'), toggle=root.querySelector('.slider-toggle');
    var delay=parseInt(root.getAttribute('data-autoplay')||'0',10), idx=0, timer=null, userPaused=reduce, inView=true, hover=false;
    slides.forEach(function(s,i){
      s.setAttribute('role','group'); s.setAttribute('aria-roledescription','slide'); s.setAttribute('aria-label',(i+1)+' of '+slides.length);
      var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label','Go to slide '+(i+1));
      b.addEventListener('click',function(){go(i);userPause()}); dotsWrap.appendChild(b);
    });
    var dots=[].slice.call(dotsWrap.children);
    function setActive(i){idx=i;dots.forEach(function(d,j){d.classList.toggle('is-active',j===i);d.setAttribute('aria-current',j===i?'true':'false')})}
    function step(){return slides.length>1?(slides[1].offsetLeft-slides[0].offsetLeft):track.clientWidth}
    function go(i){i=(i+slides.length)%slides.length;track.scrollTo({left:i*step(),behavior:reduce?'auto':'smooth'});setActive(i)}
    function stop(){if(timer){clearInterval(timer);timer=null}}
    function start(){stop();if(!delay||userPaused||!inView||hover||document.hidden||slides.length<2)return;timer=setInterval(function(){go(idx+1)},delay)}
    function userPause(){userPaused=true;syncToggle();stop()}
    function syncToggle(){if(!toggle)return;toggle.textContent=userPaused?'Play':'Pause';toggle.setAttribute('aria-label',userPaused?'Start automatic slide show':'Pause automatic slide show');track.setAttribute('aria-live',userPaused?'polite':'off')}
    if(prev)prev.addEventListener('click',function(){go(idx-1);userPause()});
    if(next)next.addEventListener('click',function(){go(idx+1);userPause()});
    if(toggle)toggle.addEventListener('click',function(){userPaused=!userPaused;syncToggle();start()});
    var ticking=false;
    track.addEventListener('scroll',function(){if(ticking)return;ticking=true;requestAnimationFrame(function(){ticking=false;var i=Math.round(track.scrollLeft/step());if(i!==idx&&i>=0&&i<slides.length)setActive(i)})},{passive:true});
    track.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(idx+1);userPause()}else if(e.key==='ArrowLeft'){e.preventDefault();go(idx-1);userPause()}});
    root.addEventListener('mouseenter',function(){hover=true;stop()});root.addEventListener('mouseleave',function(){hover=false;start()});
    root.addEventListener('focusin',stop);root.addEventListener('focusout',start);
    root.addEventListener('touchstart',function(){stop()},{passive:true});
    document.addEventListener('visibilitychange',function(){document.hidden?stop():start()});
    if('IntersectionObserver' in window){new IntersectionObserver(function(en){inView=en[0].isIntersecting;inView?start():stop()},{threshold:.35}).observe(root)}
    setActive(0);syncToggle();start();
  });
})();
