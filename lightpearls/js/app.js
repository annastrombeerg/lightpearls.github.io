document.documentElement.classList.remove('no-js');

// Mobilmeny
const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('is-open', !open);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      navToggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
      navToggle.focus();
    }
  });
}

// Mjuk övergång när man byter sida
const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.addEventListener('click', (e) => {
  if (reduceMotion || e.defaultPrevented || e.button !== 0) return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

  const link = e.target.closest('a[href]');
  if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;

  const url = new URL(link.href, location.href);
  const samePage = url.pathname === location.pathname && url.search === location.search;
  if (url.origin !== location.origin && url.protocol !== 'file:') return;
  if (url.protocol !== 'http:' && url.protocol !== 'https:' && url.protocol !== 'file:') return;
  if (samePage) return;

  e.preventDefault();
  root.classList.add('is-leaving');
  setTimeout(() => { location.href = url.href; }, 300);
});

// Tillbaka-knappen kan visa sidan från cachen med utfaden kvar
window.addEventListener('pageshow', (e) => {
  if (e.persisted) root.classList.remove('is-leaving');
});

// Årtal i footern
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// Fade-in när sektioner scrollas in
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// Medlemskort som vänds
document.querySelectorAll('.flip-card').forEach((card) => {
  const front = card.querySelector('.flip-front');
  const back = card.querySelector('.flip-back');

  const setFlipped = (flipped) => {
    card.classList.toggle('is-flipped', flipped);
    back.inert = !flipped;
    front.inert = flipped;
    (flipped ? back.querySelector('a, button') : front).focus({ preventScroll: true });
  };

  front.addEventListener('click', () => setFlipped(true));
  front.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setFlipped(true);
    }
  });
  card.querySelector('.flip-back-btn').addEventListener('click', () => setFlipped(false));
  back.addEventListener('click', (e) => {
    if (!e.target.closest('a, button')) setFlipped(false);
  });
});

// Lightbox för fotoalbumet
const lightbox = document.querySelector('.lightbox');

if (lightbox) {
  const items = Array.from(document.querySelectorAll('.gallery button'));
  const img = lightbox.querySelector('img');
  const caption = lightbox.querySelector('figcaption');
  let current = 0;
  let lastFocus = null;

  const show = (index) => {
    current = (index + items.length) % items.length;
    const thumb = items[current].querySelector('img');
    img.src = items[current].dataset.full || thumb.src;
    img.alt = thumb.alt;
    caption.textContent = thumb.alt;
  };

  const open = (index) => {
    lastFocus = document.activeElement;
    show(index);
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('.lightbox-close').focus();
  };

  const close = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  };

  items.forEach((item, i) => item.addEventListener('click', () => open(i)));
  lightbox.querySelector('.lightbox-close').addEventListener('click', close);
  lightbox.querySelector('.lightbox-prev').addEventListener('click', () => show(current - 1));
  lightbox.querySelector('.lightbox-next').addEventListener('click', () => show(current + 1));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
}

// Ansökningsformulär (Formspree)
const form = document.querySelector('.application-form');

if (form) {
  const status = form.querySelector('.form-status');
  const submit = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (form.action.includes('DITT_FORMULAR_ID')) {
      status.className = 'form-status error';
      status.textContent = 'Formuläret är inte kopplat till Formspree än. Se README.md för instruktioner.';
      return;
    }

    submit.disabled = true;
    submit.textContent = 'Skickar...';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) throw new Error(response.statusText);

      form.reset();
      status.className = 'form-status success';
      status.textContent = 'Tack för din ansökan! Håll utkik på Discord, vi hör av oss inom 1–3 dagar.';
    } catch (err) {
      status.className = 'form-status error';
      status.textContent = 'Något gick fel när ansökan skulle skickas. Försök igen senare.';
    } finally {
      submit.disabled = false;
      submit.textContent = 'Skicka ansökan';
    }
  });
}
