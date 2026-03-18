/* ────────────────────────────────────────────────────
   Suraj Kumar Yadav Portfolio — script.js
   ──────────────────────────────────────────────────── */

// ── STICKY NAV + ACTIVE LINK ───────────────────────────
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');
const sections = document.querySelectorAll('section[id]');

function onScroll() {
  navbar.style.background = window.scrollY > 50
    ? 'rgba(10,12,15,0.97)'
    : 'rgba(10,12,15,0.85)';

  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 90) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').replace('#', '') === current) {
      link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', onScroll, { passive: true });

// ── MOBILE NAV TOGGLE ─────────────────────────────────
const navToggle   = document.getElementById('navToggle');
const navLinksList = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinksList.classList.toggle('open');
  const spans = navToggle.querySelectorAll('span');
  if (navLinksList.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

navLinksList.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinksList.classList.remove('open');
    navToggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ── SCROLL REVEAL ─────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal-up, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// Hero elements — trigger immediately on load
window.addEventListener('load', () => {
  document.querySelectorAll('#hero .reveal-up, #hero .reveal-right').forEach(el => {
    el.classList.add('visible');
  });
});

// ── SMOOTH SCROLL ─────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
    }
  });
});

// ── CURSOR GLOW (desktop only) ────────────────────────
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed; width: 320px; height: 320px; border-radius: 50%;
    background: radial-gradient(circle, rgba(57,255,136,0.04) 0%, transparent 70%);
    pointer-events: none; z-index: 9999;
    transform: translate(-50%, -50%); transition: opacity 0.3s;
    top: 0; left: 0;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
  document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { glow.style.opacity = '1'; });
}

// ── PROJECT CARDS — subtle tilt ───────────────────────
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const rotateY =  ((e.clientX - rect.left) / rect.width  - 0.5) * 8;
    const rotateX = -((e.clientY - rect.top)  / rect.height - 0.5) * 8;
    card.style.transform = `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

// ── CERT CARDS — subtle glow on hover ─────────────────
document.querySelectorAll('.cert-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width)  * 100;
    const y = ((e.clientY - rect.top)  / rect.height) * 100;
    card.style.setProperty('--mx', `${x}%`);
    card.style.setProperty('--my', `${y}%`);
  });
});

// ── TYPING EFFECT on hero subtitle ───────────────────
(function () {
  const titles = [
    'Software & Data Enthusiast',
    'CSE Student @ LPU',
    'Problem Solver',
    'Data Analyst',
  ];
  const el = document.querySelector('.hero-title .muted');
  if (!el) return;

  let titleIdx = 0, charIdx = 0, deleting = false, paused = false;

  function type() {
    if (paused) return;
    const current = titles[titleIdx];
    if (!deleting) {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        paused = true;
        setTimeout(() => { deleting = true; paused = false; type(); }, 2200);
      } else {
        setTimeout(type, 75);
      }
    } else {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        titleIdx = (titleIdx + 1) % titles.length;
        setTimeout(type, 400);
      } else {
        setTimeout(type, 40);
      }
    }
  }
  setTimeout(type, 1400);
})();

// ── STAT COUNTERS ─────────────────────────────────────
function animateCounter(el, target, isInt = true) {
  let start;
  const duration = 1200;
  const original = el.textContent;

  // Skip non-numeric stats like "LPU"
  if (isNaN(target)) return;

  const step = ts => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = isInt ? Math.floor(eased * target) : (eased * target).toFixed(0);
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = original;
  };
  requestAnimationFrame(step);
}

const statsBar = document.querySelector('.hero-stat-bar');
if (statsBar) {
  new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      statsBar.querySelectorAll('.stat-num').forEach(el => {
        const raw = el.textContent.trim();
        const num = parseInt(raw, 10);
        if (!isNaN(num)) animateCounter(el, num);
      });
    }
  }, { threshold: 0.5 }).observe(statsBar);
}