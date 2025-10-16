// App interactions: scroll reveal, counters, sticky nav, progress, smooth anchors, basic parallax, page transitions
(function(){
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));

  // Reading progress bar
  function initProgress(){
    let bar = $('.reading-progress');
    if(!bar){
      bar = document.createElement('div');
      bar.className = 'reading-progress';
      document.body.appendChild(bar);
    }
    function onScroll(){
      const h = document.documentElement;
      const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight);
      bar.style.width = (scrolled * 100) + '%';
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    
    // Reset progress bar on page load
    bar.style.width = '0%';
  }

  // Sticky nav blur
  function initStickyNav(){
    const nav = $('nav');
    if(!nav) return;
    function onScroll(){ nav.classList.toggle('nav-blur', window.scrollY > 10); }
    window.addEventListener('scroll', onScroll, { passive:true });
    onScroll();
  }

  // Scroll reveal
  function initReveal(){
    const els = $$('.reveal');
    if(els.length === 0) return;
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('show'); io.unobserve(e.target); } });
    }, { threshold: .15 });
    els.forEach(el=> io.observe(el));
  }

  // Counters
  function initCounters(){
    const counters = $$('.stat-counter');
    if(counters.length === 0) return;
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(!e.isIntersecting) return;
        const el = e.target; const target = parseInt(el.dataset.target||'0',10) || 0; const dur = 1200; const t0 = performance.now();
        function tick(t){
          const p = Math.min(1, (t - t0)/dur);
          el.textContent = Math.floor(target * (0.2 + 0.8*p));
          if(p < 1) requestAnimationFrame(tick); else el.textContent = target.toLocaleString();
        }
        el.style.opacity = '1'; requestAnimationFrame(tick); io.unobserve(el);
      });
    }, { threshold: .4 });
    counters.forEach(el=> io.observe(el));
  }

  // Smooth anchor fallback (most browsers support CSS scroll-behavior)
  function initSmoothAnchors(){
    document.addEventListener('click', (e)=>{
      const a = e.target.closest('a[href^="#"]');
      if(!a) return;
      const id = a.getAttribute('href').slice(1);
      const tgt = document.getElementById(id);
      if(!tgt) return;
      e.preventDefault();
      tgt.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // Basic parallax for elements with [data-parallax]
  function initParallax(){
    const els = $$('.parallax');
    if(els.length === 0) return;
    function onScroll(){
      const y = window.scrollY;
      els.forEach(el=>{
        const rate = parseFloat(el.dataset.speed||'0.2');
        el.style.transform = `translateY(${y * rate}px)`;
      });
    }
    window.addEventListener('scroll', onScroll, { passive:true });
    onScroll();
  }

  // Enhanced page transition effects
  function initPageTransitions(){
    const transition = $('.page-transition');
    const body = document.body;
    
    if(!transition) return;
    
    // Enhanced page load transition
    window.addEventListener('load', function(){
      // Start with page content slightly below and scaled
      body.classList.add('page-enter');
      
      // Use requestAnimationFrame for smoother timing
      requestAnimationFrame(() => {
        setTimeout(() => {
          body.classList.remove('page-enter');
          body.classList.add('page-loaded');
          body.classList.add('loaded');
          
          // Smooth transition layer fade out with scale effect
          setTimeout(() => {
            transition.classList.add('slide-up');
          }, 150);
        }, 100);
      });
    });
    
    // Enhanced navigation link transitions
    const navLinks = $$('a[href$=".html"]');
    navLinks.forEach(link => {
      link.addEventListener('click', function(e){
        const href = this.getAttribute('href');
        if(href && href !== window.location.pathname.split('/').pop()){
          e.preventDefault();
          
          // Add smooth content fade out
          const pageContent = $('.page-content') || body;
          pageContent.classList.add('fade-out');
          
          // Use requestAnimationFrame for smoother animation start
          requestAnimationFrame(() => {
            // Current page slides up with subtle scale
            body.classList.add('page-exit');
            
            // Transition layer slides down with scale effect
            transition.classList.remove('slide-up');
            transition.classList.add('slide-down');
            
            // Longer delay for smoother transition
            setTimeout(() => {
              window.location.href = href;
            }, 800);
          });
        }
      });
    });
    
    // Add page content wrapper if it doesn't exist
    if (!$('.page-content')) {
      const pageContent = document.createElement('div');
      pageContent.className = 'page-content';
      
      // Move all body children except transition and progress bar into page-content
      const children = Array.from(body.children);
      children.forEach(child => {
        if (!child.classList.contains('page-transition') && 
            !child.classList.contains('reading-progress')) {
          pageContent.appendChild(child);
        }
      });
      
      body.appendChild(pageContent);
    }
  }

  document.addEventListener('DOMContentLoaded', function(){
    initProgress();
    initStickyNav();
    initReveal();
    initCounters();
    initSmoothAnchors();
    initParallax();
    initPageTransitions();
  });
})();


