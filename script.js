
// sticky header shadow
const header = document.getElementById('siteHeader');
if(header){
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// mobile nav
const hamburger = document.getElementById('hamburgerBtn');
const mobileNav = document.getElementById('mobileNav');
const overlay = document.getElementById('navOverlay');
const mobileClose = document.getElementById('mobileClose');
if(hamburger && mobileNav && overlay && mobileClose){
  function openNav(){mobileNav.classList.add('open');overlay.classList.add('open');}
  function closeNav(){mobileNav.classList.remove('open');overlay.classList.remove('open');}
  hamburger.addEventListener('click', openNav);
  mobileClose.addEventListener('click', closeNav);
  overlay.addEventListener('click', closeNav);
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));
}

// scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, {threshold:0.12});
revealEls.forEach(el => io.observe(el));

// counters
const counters = document.querySelectorAll('.counter');
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1600;
      const start = performance.now();
      function tick(now){
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.floor(eased * target);
        el.textContent = val.toLocaleString() + suffix;
        if(progress < 1) requestAnimationFrame(tick);
        else el.textContent = target.toLocaleString() + suffix;
      }
      requestAnimationFrame(tick);
      counterIO.unobserve(el);
    }
  });
}, {threshold:0.4});
counters.forEach(el => counterIO.observe(el));

// contact form (front-end only demo)
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    document.getElementById('formNote').style.display = 'block';
    this.reset();
  });
}

// scroll-to-top button
const scrollBtn = document.getElementById('scrollTopBtn');
if(scrollBtn){
  window.addEventListener('scroll', () => {
    scrollBtn.classList.toggle('show', window.scrollY > 500);
  });
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({top:0, behavior:'smooth'});
  });
}

// plots carousel — auto-slides on its own, pauses on hover/manual use
const plotsTrack = document.getElementById('plotsTrack');
if(plotsTrack){
  const prevBtn = document.getElementById('plotsPrev');
  const nextBtn = document.getElementById('plotsNext');
  const scrollAmt = 302;
  let autoTimer = null;

  function advance(){
    const atEnd = plotsTrack.scrollLeft + plotsTrack.clientWidth >= plotsTrack.scrollWidth - 4;
    if(atEnd){
      plotsTrack.scrollTo({left:0, behavior:'smooth'});
    } else {
      plotsTrack.scrollBy({left:scrollAmt, behavior:'smooth'});
    }
  }

  function startAuto(){
    stopAuto();
    autoTimer = setInterval(advance, 3000);
  }
  function stopAuto(){
    if(autoTimer){ clearInterval(autoTimer); autoTimer = null; }
  }
  function restartAuto(){ stopAuto(); startAuto(); }

  if(nextBtn) nextBtn.addEventListener('click', () => { plotsTrack.scrollBy({left:scrollAmt, behavior:'smooth'}); restartAuto(); });
  if(prevBtn) prevBtn.addEventListener('click', () => { plotsTrack.scrollBy({left:-scrollAmt, behavior:'smooth'}); restartAuto(); });

  plotsTrack.addEventListener('mouseenter', stopAuto);
  plotsTrack.addEventListener('mouseleave', startAuto);
  plotsTrack.addEventListener('touchstart', stopAuto, {passive:true});
  plotsTrack.addEventListener('touchend', () => setTimeout(startAuto, 2000), {passive:true});

  startAuto();
}

// preloader hide on load (with fallback timeout in case external images stall)
(function(){
  const pl = document.getElementById('preloader');
  if(!pl) return;
  let hidden = false;
  function hidePreloader(){
    if(hidden) return;
    hidden = true;
    pl.classList.add('hide');
  }
  window.addEventListener('load', () => setTimeout(hidePreloader, 200));
  document.addEventListener('DOMContentLoaded', () => setTimeout(hidePreloader, 1200));
  setTimeout(hidePreloader, 2500); // hard fallback so it never spins forever
})();

// timeline: reveal 2020 -> 2021 -> ... -> 2026 one after another, in order
const timelineStrips = document.querySelectorAll('.timeline-strip');
timelineStrips.forEach(strip => {
  const items = strip.querySelectorAll('.tl-item');
  const tlObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        items.forEach((item, i) => {
          setTimeout(() => item.classList.add('show'), i * 450);
        });
        tlObserver.unobserve(entry.target);
      }
    });
  }, {threshold:0.4});
  tlObserver.observe(strip);
});

// hero background image rotator — cross-fades every 3 seconds, captions change with it
(function(){
  const rotator = document.getElementById('heroRotator');
  if(!rotator) return;
  const imgs = rotator.querySelectorAll('.hero-rotator-img');
  const slides = document.querySelectorAll('#heroCaptions .hero-slide');
  if(imgs.length < 2) return;
  let current = 0;
  setInterval(() => {
    imgs[current].classList.remove('active');
    if(slides[current]) slides[current].classList.remove('active');
    current = (current + 1) % imgs.length;
    imgs[current].classList.add('active');
    if(slides[current]) slides[current].classList.add('active');
  }, 3000);
})();
