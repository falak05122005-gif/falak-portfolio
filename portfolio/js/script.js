/* ============================================================
   Falak — Portfolio  |  Interactions & animations
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Year in footer ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Navbar scroll state ---------- */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 40);
    backToTop.classList.toggle('show', y > 500);
    updateActiveLink();
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  function closeMenu() {
    navLinks.classList.remove('open');
    menuToggle.classList.remove('open');
  }
  menuToggle.addEventListener('click', function () {
    navLinks.classList.toggle('open');
    menuToggle.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });

  /* ---------- Active nav link on scroll ---------- */
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const linkMap = {};
  document.querySelectorAll('.nav-link').forEach(function (l) {
    linkMap[l.getAttribute('href').slice(1)] = l;
  });

  function updateActiveLink() {
    const pos = window.scrollY + window.innerHeight / 3;
    let current = sections[0] ? sections[0].id : '';
    sections.forEach(function (s) {
      if (pos >= s.offsetTop) current = s.id;
    });
    Object.keys(linkMap).forEach(function (id) {
      linkMap[id].classList.toggle('active', id === current);
    });
  }

  /* ---------- Back to top ---------- */
  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Reveal on scroll (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(function (el) { io.observe(el); });

  /* ---------- Animate skill bars when visible ---------- */
  const bars = document.querySelectorAll('.bar');
  const barObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  bars.forEach(function (b) { barObserver.observe(b); });

  /* ---------- Animated stat counters ---------- */
  const stats = document.querySelectorAll('.stat-num');
  const statObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      let n = 0;
      const step = Math.max(1, Math.round(target / 40));
      const tick = setInterval(function () {
        n += step;
        if (n >= target) { n = target; clearInterval(tick); }
        el.textContent = n;
      }, 30);
      statObserver.unobserve(el);
    });
  }, { threshold: 0.6 });
  stats.forEach(function (s) { statObserver.observe(s); });

  /* ---------- Typing effect ---------- */
  const typedEl = document.getElementById('typed');
  const phrases = [
    'AI/ML solutions',
    'web applications',
    'intelligent systems',
    'data-driven products'
  ];
  let pIndex = 0, cIndex = 0, deleting = false;

  function type() {
    const phrase = phrases[pIndex];
    if (deleting) {
      cIndex--;
    } else {
      cIndex++;
    }
    typedEl.textContent = phrase.slice(0, cIndex);

    let delay = deleting ? 45 : 90;
    if (!deleting && cIndex === phrase.length) {
      delay = 1700; deleting = true;
    } else if (deleting && cIndex === 0) {
      deleting = false;
      pIndex = (pIndex + 1) % phrases.length;
      delay = 350;
    }
    setTimeout(type, delay);
  }
  type();

  /* ---------- Contact form (front-end validation) ---------- */
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !email || !subject || !message) {
      status.textContent = 'Please fill in all fields.';
      status.className = 'form-status error';
      return;
    }
    if (!emailOk) {
      status.textContent = 'Please enter a valid email address.';
      status.className = 'form-status error';
      return;
    }

    // Open the user's email client with a prefilled message.
    const body = encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')');
    window.location.href =
      'mailto:falak@example.com?subject=' + encodeURIComponent(subject) + '&body=' + body;

    status.textContent = 'Thanks, ' + name + '! Opening your email client…';
    status.className = 'form-status success';
    form.reset();
  });

  /* ---------- Lightweight particle background ---------- */
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let w, h;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  function initParticles() {
    const count = Math.min(70, Math.floor((w * h) / 18000));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.8 + 0.6
      });
    }
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(100, 255, 218, 0.55)';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = 'rgba(124, 138, 255, ' + (0.12 * (1 - dist / 120)) + ')';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  if (!reduceMotion) {
    resize();
    initParticles();
    draw();
    let rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () { resize(); initParticles(); }, 200);
    });
  } else {
    canvas.style.display = 'none';
  }

  // Initial paint
  onScroll();
})();
