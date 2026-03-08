/* =============================================
   ABHINAV VERMA — PORTFOLIO SCRIPT
   Features: custom cursor, particles, typing,
             counter, scroll-reveal, skill bars,
             navbar, hamburger, contact form,
             scroll-to-top
   ============================================= */

'use strict';

// ── Helpers ──────────────────────────────────
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

// ── Wait for DOM ─────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initParticles();
  initTyping();
  initNavbar();
  initHamburger();
  initScrollReveal();
  initSkillBars();
  initCounters();
  initScrollTop();
  initContactForm();
  initCardTilt();
});

/* ============================================
   1. CUSTOM CURSOR
   ============================================ */
function initCursor() {
  const cursor   = $('cursor');
  const follower = $('cursorFollower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Smooth follower
  (function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
  })();

  // Hover effects
  document.addEventListener('mouseover', e => {
    const t = e.target.closest('a, button, .badge, .project-card, .skill-category, .stat-card');
    if (t) {
      cursor.style.width    = '18px';
      cursor.style.height   = '18px';
      follower.style.width  = '52px';
      follower.style.height = '52px';
    }
  });
  document.addEventListener('mouseout', e => {
    const t = e.target.closest('a, button, .badge, .project-card, .skill-category, .stat-card');
    if (t) {
      cursor.style.width    = '10px';
      cursor.style.height   = '10px';
      follower.style.width  = '36px';
      follower.style.height = '36px';
    }
  });
}

/* ============================================
   2. PARTICLES
   ============================================ */
function initParticles() {
  const canvas = $('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', () => { resize(); buildParticles(); });
  resize();

  function buildParticles() {
    const count = Math.min(80, Math.floor((W * H) / 14000));
    particles = Array.from({ length: count }, () => newParticle());
  }

  function newParticle() {
    return {
      x:     Math.random() * W,
      y:     Math.random() * H,
      r:     Math.random() * 1.8 + 0.4,
      vx:    (Math.random() - 0.5) * 0.35,
      vy:    (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.5 + 0.1
    };
  }

  buildParticles();

  function drawLines() {
    const THRESH = 130;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < THRESH) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0,212,255,${0.12 * (1 - d / THRESH)})`;
          ctx.lineWidth   = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,212,255,${p.alpha})`;
      ctx.fill();
    });
    drawLines();
    requestAnimationFrame(loop);
  }
  loop();
}

/* ============================================
   3. TYPING ANIMATION
   ============================================ */
function initTyping() {
  const el = $('typingText');
  if (!el) return;

  const phrases  = ['Full Stack Developer', 'C / C++ Programmer', 'Python Developer', 'Web Developer', 'Problem Solver'];
  let pIdx = 0, cIdx = 0, deleting = false;

  function tick() {
    const phrase = phrases[pIdx];
    el.textContent = deleting ? phrase.slice(0, cIdx--) : phrase.slice(0, cIdx++);

    let delay = deleting ? 60 : 90;
    if (!deleting && cIdx > phrase.length) {
      delay = 1800;
      deleting = true;
    } else if (deleting && cIdx < 0) {
      deleting = false;
      cIdx = 0;
      pIdx = (pIdx + 1) % phrases.length;
      delay = 400;
    }
    setTimeout(tick, delay);
  }
  tick();
}

/* ============================================
   4. NAVBAR — scroll effects
   ============================================ */
function initNavbar() {
  const nav = $('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // Active link highlighting
  const sections = $$('section[id]');
  const links    = $$('.nav-link');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }, { passive: true });
}

/* ============================================
   5. HAMBURGER MENU
   ============================================ */
function initHamburger() {
  const btn   = $('hamburger');
  const links = $('navLinks');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    links.classList.toggle('open');
  });

  // Close on link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('open');
      links.classList.remove('open');
    });
  });
}

/* ============================================
   6. SCROLL REVEAL
   ============================================ */
function initScrollReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        // Don't unobserve so we can trigger counters on card
      }
    });
  }, { threshold: 0.12 });

  $$('.reveal').forEach(el => observer.observe(el));
}

/* ============================================
   7. SKILL BARS
   ============================================ */
function initSkillBars() {
  const items = $$('.skill-item');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const level = e.target.dataset.level;
        const fill  = e.target.querySelector('.skill-fill');
        if (fill) fill.style.width = level + '%';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  items.forEach(el => io.observe(el));
}

/* ============================================
   8. ANIMATED COUNTERS
   ============================================ */
function initCounters() {
  const nums = $$('.stat-num');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = parseInt(e.target.dataset.target, 10);
        animateCount(e.target, target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  nums.forEach(el => io.observe(el));
}

function animateCount(el, target) {
  const dur  = 1400;
  const step = 16;
  const steps = dur / step;
  let current = 0;
  const inc = target / steps;
  const timer = setInterval(() => {
    current = Math.min(current + inc, target);
    el.textContent = Math.floor(current);
    if (current >= target) clearInterval(timer);
  }, step);
}

/* ============================================
   9. SCROLL-TO-TOP
   ============================================ */
function initScrollTop() {
  const btn = $('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================
   10. CONTACT FORM
   ============================================ */
function initContactForm() {
  const form    = $('contactForm');
  const success = $('formSuccess');
  if (!form || !success) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = $('sendBtn');

    // Simulate send
    btn.disabled = true;
    btn.textContent = 'Sending…';

    setTimeout(() => {
      form.reset();
      btn.textContent = 'Send Message →';
      btn.disabled = false;
      success.classList.remove('hidden');
      setTimeout(() => success.classList.add('hidden'), 5000);
    }, 1200);
  });
}

/* ============================================
   11. CARD TILT (subtle 3-D on hover)
   ============================================ */
function initCardTilt() {
  $$('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const { left, top, width, height } = card.getBoundingClientRect();
      const x = (e.clientX - left) / width  - 0.5;
      const y = (e.clientY - top)  / height - 0.5;
      card.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ============================================
   12. CODE CARD floating parallax on mouse
   ============================================ */
document.addEventListener('mousemove', e => {
  const card = $('codeCard');
  if (!card) return;
  const cx = window.innerWidth  / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;
  card.style.transform = `perspective(1000px) rotateX(${-dy * 6}deg) rotateY(${dx * 6}deg)`;
});
