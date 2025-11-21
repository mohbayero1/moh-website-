// ---------- helpers ----------
    const $ = (s, r=document) => r.querySelector(s);
    const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));

    // navbar hamburger
    const hamb = document.getElementById('hamb');
    const menu = document.getElementById('menu');
    hamb.addEventListener('click', ()=> menu.classList.toggle('show'));
    hamb.addEventListener('keypress', (e)=>{ if(e.key==='Enter') menu.classList.toggle('show') });

    // theme toggle (persist)
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    const savedTheme = localStorage.getItem('mb-theme');
    if(savedTheme) html.setAttribute('data-theme', savedTheme);
    themeToggle.addEventListener('click', ()=>{
      const current = html.getAttribute('data-theme') === 'dark';
      html.setAttribute('data-theme', current ? 'light' : 'dark');
      localStorage.setItem('mb-theme', current ? 'light' : 'dark');
      themeToggle.setAttribute('aria-pressed', String(!current));
      themeToggle.textContent = current ? '🌙' : '☀';
    });
    // set button initial icon
    themeToggle.textContent = (html.getAttribute('data-theme') === 'dark') ? '☀' : '🌙';

    // reveal on scroll
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(en=>{
        if(en.isIntersecting) en.target.classList.add('show');
      });
    }, {threshold:0.12});
    $$('.reveal').forEach(e=>io.observe(e));

    // FAQ accordion
    $$('.faq-q').forEach(q=>{
      q.addEventListener('click', ()=> {
        const parent = q.parentElement;
        parent.classList.toggle('open');
        const a = q.nextElementSibling;
        if(parent.classList.contains('open')) a.style.display='block'; else a.style.display='none';
      });
    });

    // testimonials slider
    const testimonials = $$('.testimonial');
    let tIndex = 0;
    const showTest = i => {
      testimonials.forEach(t => t.classList.remove('active'));
      if(testimonials[i]) testimonials[i].classList.add('active');
    }
    showTest(tIndex);
    $('#next').addEventListener('click', ()=> { tIndex = (tIndex+1) % testimonials.length; showTest(tIndex); });
    $('#prev').addEventListener('click', ()=> { tIndex = (tIndex-1 + testimonials.length) % testimonials.length; showTest(tIndex); });
    // auto rotate
    if(testimonials.length > 1) setInterval(()=>{ tIndex = (tIndex+1) % testimonials.length; showTest(tIndex); }, 6000);

    // blog read more toggles
    $$('.read-more').forEach(btn => {
      btn.addEventListener('click', ()=> {
        const card = btn.closest('.blog-card');
        card.classList.toggle('expanded');
        const p = card.querySelector('p');
        if(card.classList.contains('expanded')) { p.style.maxHeight='500px'; btn.textContent='Show less'; }
        else { p.style.maxHeight='60px'; btn.textContent='Read more'; }
      });
    });

    // gallery lightbox
    const lightbox = $('#lightbox');
    const lightImg = lightbox.querySelector('img');
    $$('.gallery img').forEach(img=>{
      img.addEventListener('click', ()=> {
        lightImg.src = img.src;
        lightbox.classList.add('show');
        lightbox.setAttribute('aria-hidden', 'false');
      });
    });
    lightbox.addEventListener('click', ()=> {
      lightbox.classList.remove('show');
      lightbox.setAttribute('aria-hidden','true');
      lightImg.src = '';
    });

    // smooth anchor scrolling fallback for older browsers handled by CSS scroll-behavior
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', (e)=>{
        const href = a.getAttribute('href');
        if(href.length>1){
          e.preventDefault();
          const target = document.querySelector(href);
          if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
          // close mobile menu if open
          if(menu.classList.contains('show')) menu.classList.remove('show');
        }
      });
    });

    // set year
    $('#year').textContent = new Date().getFullYear();

    // accessibility: close lightbox with Esc
    document.addEventListener('keydown', (e)=>{
      if(e.key === 'Escape'){
        if(lightbox.classList.contains('show')) lightbox.click();
        if(menu.classList.contains('show')) menu.classList.remove('show');
      }
    });