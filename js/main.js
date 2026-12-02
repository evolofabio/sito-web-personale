(function () {
  'use strict';

  document.documentElement.classList.add('js');

  const CODE_SNIPPET = [
    { text: '<!DOCTYPE html>\n', type: 'tok-tag' },
    { text: '<html lang="it">\n', type: 'tok-tag' },
    { text: '<head>\n', type: 'tok-tag' },
    { text: '  <title>', type: 'tok-tag' },
    { text: 'Evolo Digital Studio', type: 'tok-val' },
    { text: '</title>\n', type: 'tok-tag' },
    { text: '  <link rel="stylesheet" href="style.css">\n', type: 'tok-tag' },
    { text: '</head>\n', type: 'tok-tag' },
    { text: '<body>\n', type: 'tok-tag' },
    { text: '  <section class="hero">\n', type: 'tok-tag' },
    { text: '    <h1>', type: 'tok-tag' },
    { text: 'Siti che portano clienti', type: 'tok-text' },
    { text: '</h1>\n', type: 'tok-tag' },
    { text: '    <p>', type: 'tok-tag' },
    { text: 'HTML · CSS · JS · WordPress', type: 'tok-text' },
    { text: '</p>\n', type: 'tok-tag' },
    { text: '  </section>\n', type: 'tok-tag' },
    { text: '</body>\n', type: 'tok-tag' },
    { text: '</html>', type: 'tok-tag' },
  ];

  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');
  const codeEl = document.getElementById('code-animation');
  const contactForm = document.getElementById('contact-form');
  const stickyCta = document.getElementById('sticky-cta');
  const navLinks = document.querySelectorAll('.header__links a');
  const sections = document.querySelectorAll('section[id]');

  /* Safari paints later DOM nodes above earlier GPU layers — keep header on top */
  if (header && header.parentElement === document.body) {
    document.body.appendChild(header);
  }

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }

  /* ---- Header scroll ---- */
  function onScroll() {
    if (header) header.classList.toggle('header--scrolled', window.scrollY > 20);
    updateActiveNav();

    if (stickyCta) {
      const heroEl =
        document.getElementById('hero') ||
        document.querySelector('section.hero, .page-hero');
      const heroBottom = heroEl?.offsetHeight || 400;
      stickyCta.classList.toggle(
        'visible',
        window.scrollY > heroBottom && window.innerWidth <= 768
      );
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Skip link (a11y) ---- */
  if (!document.querySelector('.skip-link')) {
    const skip = document.createElement('a');
    skip.href = '#main-content';
    skip.className = 'skip-link';
    skip.textContent = 'Vai al contenuto';
    document.body.insertBefore(skip, document.body.firstChild);
  }
  const mainEl = document.querySelector('main');
  if (mainEl && !mainEl.id) mainEl.id = 'main-content';

  /* ---- Mobile menu ---- */
  if (menuToggle && nav) {
    const closeMenu = () => {
      nav.classList.remove('open');
      menuToggle.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Apri menu');
      document.body.classList.remove('menu-open');
    };

    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = nav.classList.toggle('open');
      menuToggle.classList.toggle('active', isOpen);
      menuToggle.setAttribute('aria-expanded', isOpen);
      menuToggle.setAttribute('aria-label', isOpen ? 'Chiudi menu' : 'Apri menu');
      document.body.classList.toggle('menu-open', isOpen);
    });

    document.addEventListener('click', (e) => {
      if (!nav.classList.contains('open')) return;
      if (!nav.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (nav) nav.classList.remove('open');
      if (menuToggle) {
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
      document.body.classList.remove('menu-open');
    });
  });

  /* ---- Code typing animation ---- */
  let charIndex = 0;
  const TYPING_SPEED = 26;
  const PAUSE_END = 3500;
  const PAUSE_START = 1000;

  function getFlatChars() {
    const chars = [];
    CODE_SNIPPET.forEach((token, ti) => {
      for (let i = 0; i < token.text.length; i++) {
        chars.push({ tokenIndex: ti, charIndex: i });
      }
    });
    return chars;
  }

  const flatChars = getFlatChars();

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderCode(upToChar) {
    let html = '';
    let count = 0;
    for (let ti = 0; ti < CODE_SNIPPET.length; ti++) {
      const token = CODE_SNIPPET[ti];
      const tokenLen = token.text.length;
      if (count + tokenLen <= upToChar) {
        html += `<span class="${token.type}">${escapeHtml(token.text)}</span>`;
        count += tokenLen;
      } else if (count < upToChar) {
        html += `<span class="${token.type}">${escapeHtml(token.text.slice(0, upToChar - count))}</span>`;
        break;
      } else {
        break;
      }
    }
    return html;
  }

  function typeCode() {
    if (!codeEl) return;
    if (charIndex < flatChars.length) {
      charIndex++;
      codeEl.innerHTML = renderCode(charIndex);
      setTimeout(typeCode, TYPING_SPEED);
    } else {
      setTimeout(resetCode, PAUSE_END);
    }
  }

  function resetCode() {
    charIndex = 0;
    if (codeEl) codeEl.innerHTML = '';
    setTimeout(typeCode, PAUSE_START);
  }

  if (codeEl) setTimeout(typeCode, PAUSE_START);

  /* ---- Counter animation ---- */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('.counter').forEach((el) => counterObserver.observe(el));

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Hero stagger ---- */
  const hero = document.getElementById('hero');
  if (hero) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => hero.classList.add('is-ready'));
    });
  }

  /* ---- Parallax + mouse tilt (studio presence) ---- */
  const heroBg = document.querySelector('.hero__bg');
  const heroVisual = document.querySelector('.hero__visual');
  const canParallax = !reduceMotion
    && window.matchMedia('(pointer: fine)').matches
    && window.matchMedia('(min-width: 769px)').matches;
  if (canParallax && (heroBg || heroVisual)) {
    let scrollY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let ticking = false;

    function renderMotion() {
      if (heroBg) {
        heroBg.style.transform = `translate3d(${mouseX * -12}px, ${scrollY * 0.22 + mouseY * -8}px, 0)`;
      }
      if (heroVisual) {
        heroVisual.style.transform = `translate3d(${mouseX * 18}px, ${mouseY * 12}px, 0)`;
      }
      ticking = false;
    }

    function requestRender() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(renderMotion);
    }

    window.addEventListener(
      'scroll',
      () => {
        scrollY = Math.min(window.scrollY, 700);
        requestRender();
      },
      { passive: true }
    );

    if (hero) {
      hero.addEventListener('pointermove', (e) => {
        const rect = hero.getBoundingClientRect();
        mouseX = (e.clientX - rect.left) / rect.width - 0.5;
        mouseY = (e.clientY - rect.top) / rect.height - 0.5;
        requestRender();
      });
      hero.addEventListener('pointerleave', () => {
        mouseX = 0;
        mouseY = 0;
        requestRender();
      });
    }
  }

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-scale');
  if (reduceMotion) {
    revealEls.forEach((el) => el.classList.add('visible'));
  } else if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* Auto-enrich section headers for studio motion */
  if (!reduceMotion) {
    document.querySelectorAll('.section__header, .stats-band__item, .service-card, .process__step, .method__step, .case-study, .plugin-card, .pricing-card, .faq__item').forEach((el, i) => {
      if (el.classList.contains('reveal') || el.classList.contains('reveal-left') || el.classList.contains('reveal-scale') || el.classList.contains('hero-enter') || el.classList.contains('method__step')) return;
      el.classList.add(i % 3 === 0 ? 'reveal-scale' : 'reveal');
      if (i % 4 === 1) el.classList.add('reveal--delay');
      if (i % 4 === 2) el.classList.add('reveal--delay-2');
      if (i % 4 === 3) el.classList.add('reveal--delay-3');
      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
        );
        obs.observe(el);
      } else {
        el.classList.add('visible');
      }
    });
  }

  /* ---- Method progress line (scroll-driven) ---- */
  const method = document.getElementById('method');
  const methodProgress = document.getElementById('method-progress');
  const methodSteps = document.querySelectorAll('.method__step');
  if (method && methodProgress && methodSteps.length && !reduceMotion) {
    function updateMethodProgress() {
      const rect = method.getBoundingClientRect();
      const view = window.innerHeight || 800;
      const start = view * 0.75;
      const end = view * 0.25;
      const raw = (start - rect.top) / (start - end + rect.height * 0.35);
      const progress = Math.max(0, Math.min(1, raw));
      methodProgress.style.width = `${progress * 100}%`;
      const activeCount = Math.min(methodSteps.length, Math.floor(progress * methodSteps.length + 0.2) + 1);
      methodSteps.forEach((step, i) => {
        step.classList.toggle('is-active', i < activeCount);
      });
    }
    window.addEventListener('scroll', updateMethodProgress, { passive: true });
    window.addEventListener('resize', updateMethodProgress);
    updateMethodProgress();
  } else if (methodSteps.length) {
    methodSteps.forEach((step) => step.classList.add('is-active'));
  }

  /* ---- Contact form (Web3Forms) ---- */
  if (contactForm) {
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('form-submit');
    const btnLabel = submitBtn ? submitBtn.querySelector('.btn__label') : null;
    let captchaLoader = null;

    function loadCaptchaScripts() {
      if (captchaLoader) return captchaLoader;
      captchaLoader = new Promise((resolve) => {
        const existing = document.querySelector('script[data-web3forms]');
        if (existing) {
          resolve();
          return;
        }
        const s = document.createElement('script');
        s.src = 'https://web3forms.com/client/script.js';
        s.async = true;
        s.dataset.web3forms = 'true';
        s.onload = () => resolve();
        s.onerror = () => resolve();
        document.body.appendChild(s);
      });
      return captchaLoader;
    }

    contactForm.addEventListener('focusin', () => {
      loadCaptchaScripts();
    }, { once: true });

    // Prefetch when form approaches viewport
    if ('IntersectionObserver' in window) {
      const captchaObs = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          loadCaptchaScripts();
          captchaObs.disconnect();
        }
      }, { rootMargin: '200px' });
      captchaObs.observe(contactForm);
    }

    function setFormStatus(type, message) {
      if (!formStatus) return;
      formStatus.hidden = false;
      formStatus.className = `form-status form-status--${type}`;
      formStatus.textContent = message;
    }

    function clearFieldErrors() {
      contactForm.querySelectorAll('.form-group--error').forEach((el) => {
        el.classList.remove('form-group--error');
      });
    }

    function markError(fieldId) {
      const field = document.getElementById(fieldId);
      if (!field) return;
      const group = field.closest('.form-group');
      if (group) group.classList.add('form-group--error');
    }

    function validateForm() {
      clearFieldErrors();
      let valid = true;
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      const privacy = document.getElementById('privacy-consent');
      const captchaGroup = document.getElementById('captcha-group');
      const hCaptchaResponse = contactForm.querySelector('textarea[name="h-captcha-response"]');

      if (!name || !name.value.trim()) {
        markError('name');
        valid = false;
      }
      if (!email || !email.value.trim() || !email.checkValidity()) {
        markError('email');
        valid = false;
      }
      if (!message || !message.value.trim()) {
        markError('message');
        valid = false;
      }
      if (!privacy || !privacy.checked) {
        markError('privacy-consent');
        valid = false;
      }
      if (!hCaptchaResponse || !hCaptchaResponse.value) {
        if (captchaGroup) captchaGroup.classList.add('form-group--error');
        valid = false;
      } else if (captchaGroup) {
        captchaGroup.classList.remove('form-group--error');
      }
      return valid;
    }

    function resetCaptcha() {
      if (typeof window.hcaptcha !== 'undefined') {
        try {
          window.hcaptcha.reset();
        } catch (err) {
          /* ignore */
        }
      }
    }

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!validateForm()) {
        const captchaMissing = !contactForm.querySelector('textarea[name="h-captcha-response"]')?.value;
        setFormStatus(
          'error',
          captchaMissing
            ? 'Completa la verifica hCaptcha prima di inviare.'
            : 'Controlla i campi obbligatori evidenziati e riprova.'
        );
        const firstError = contactForm.querySelector('.form-group--error input, .form-group--error textarea');
        if (firstError) firstError.focus();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add('is-loading');
      }
      if (btnLabel) btnLabel.textContent = 'Invio in corso…';
      if (formStatus) {
        formStatus.hidden = true;
        formStatus.textContent = '';
      }

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { Accept: 'application/json' },
        });
        const result = await response.json().catch(() => ({}));
        const ok =
          response.ok &&
          (result.success === true ||
            result.success === 'true' ||
            String(result.message || '')
              .toLowerCase()
              .includes('success'));

        if (ok) {
          const serviceField = contactForm.querySelector('#service, [name="service"]');
          const interesseServizio = serviceField && serviceField.value ? String(serviceField.value) : 'non_specificato';
          contactForm.reset();
          clearFieldErrors();
          resetCaptcha();
          setFormStatus('success', 'Messaggio inviato! Ti rispondo entro 24 ore lavorative.');
          /* GA4 generate_lead: solo dopo submit riuscito. DebugView richiede ?ga_debug=1 */
          const leadParams = {
            metodo_contatto: 'form_sito',
            interesse_servizio: interesseServizio,
          };
          if (window.EvoloAnalytics && typeof window.EvoloAnalytics.load === 'function') {
            /* Se ha già accettato i cookie ma lo script non è partito, forziamo il load */
            try {
              if (localStorage.getItem('evolo_cookie_consent') === 'accepted') {
                window.EvoloAnalytics.load();
              }
            } catch {
              /* ignore */
            }
          }
          if (window.EvoloAnalytics && typeof window.EvoloAnalytics.trackEvent === 'function') {
            window.EvoloAnalytics.trackEvent('generate_lead', leadParams);
          } else if (typeof window.gtag === 'function') {
            if (window.EvoloAnalytics && window.EvoloAnalytics.wantsDebug && window.EvoloAnalytics.wantsDebug()) {
              leadParams.debug_mode = true;
            }
            window.gtag('event', 'generate_lead', leadParams);
          }
        } else {
          resetCaptcha();
          setFormStatus('error', result.message || 'Invio non riuscito. Riprova tra poco o scrivimi via email.');
        }
      } catch (err) {
        resetCaptcha();
        setFormStatus('error', 'Connessione non disponibile. Controlla la rete e riprova.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.classList.remove('is-loading');
        }
        if (btnLabel) btnLabel.textContent = 'Invia richiesta';
      }
    });

    contactForm.querySelectorAll('input, textarea, select').forEach((field) => {
      field.addEventListener('input', () => {
        const group = field.closest('.form-group');
        if (group) group.classList.remove('form-group--error');
      });
    });
  }

  /* ---- Prefill contact form from query (?interesse=sumup) ---- */
  const contactService = document.getElementById('service');
  if (contactService) {
    const interesse = new URLSearchParams(window.location.search).get('interesse');
    if (interesse === 'sumup') {
      const sumupOption = Array.from(contactService.options).find((opt) =>
        /sumup/i.test(opt.value)
      );
      if (sumupOption) contactService.value = sumupOption.value;
    }
  }

  /* ---- FAQ: close others on open ---- */
  document.querySelectorAll('.faq__item, .ag-faq__item').forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        const group = item.classList.contains('ag-faq__item') ? '.ag-faq__item' : '.faq__item';
        document.querySelectorAll(group).forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  /* ---- Hero browser: rotate featured projects ---- */
  const heroBrowserImg = document.getElementById('hero-browser-img');
  const heroBrowserUrl = document.getElementById('hero-browser-url');
  if (heroBrowserImg && heroBrowserUrl) {
    const heroSlides = [
      {
        src: 'assets/project-visitamedical.webp',
        url: 'visitamedical.it',
        alt: 'Anteprima progetto Visita Medical',
      },
      {
        src: 'assets/project-civicos.webp',
        url: 'civicos.it',
        alt: 'Anteprima progetto CivicoS',
      },
      {
        src: 'assets/project-caladelsol.webp',
        url: 'caladelsol.it',
        alt: 'Anteprima progetto Cala del Sol',
      },
      {
        src: 'assets/project-nextgen.webp',
        url: 'nextgenenglishschool.it',
        alt: 'Anteprima progetto NextGen English School',
      },
    ];
    let heroSlideIndex = 0;
    const heroFadeMs = 450;
    const heroIntervalMs = 5500;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduceMotion && heroSlides.length > 1) {
      window.setInterval(() => {
        heroSlideIndex = (heroSlideIndex + 1) % heroSlides.length;
        heroBrowserImg.style.opacity = '0';
        window.setTimeout(() => {
          const slide = heroSlides[heroSlideIndex];
          heroBrowserImg.src = slide.src;
          heroBrowserImg.alt = slide.alt;
          heroBrowserUrl.textContent = slide.url;
          heroBrowserImg.style.opacity = '1';
        }, heroFadeMs);
      }, heroIntervalMs);
    }
  }
  /* ---- Portfolio carousel ---- */
  document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const viewport = carousel.querySelector('[data-carousel-viewport]');
    const track = carousel.querySelector('[data-carousel-track]');
    const slides = Array.from(carousel.querySelectorAll('.ev-carousel__slide'));
    const prevBtn = carousel.querySelector('[data-carousel-prev]');
    const nextBtn = carousel.querySelector('[data-carousel-next]');
    const dotsWrap = carousel.querySelector('[data-carousel-dots]');
    const countEl = carousel.querySelector('[data-carousel-count]');
    if (!viewport || !track || slides.length < 2) return;

    let index = 0;
    const dots = slides.map((_, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ev-carousel__dot';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-label', `Vai al progetto ${i + 1}`);
      btn.addEventListener('click', () => goTo(i));
      dotsWrap?.appendChild(btn);
      return btn;
    });

    function slideStep() {
      const slide = slides[0];
      const styles = window.getComputedStyle(track);
      const gap = parseFloat(styles.columnGap || styles.gap || '0') || 0;
      return slide.getBoundingClientRect().width + gap;
    }

    function goTo(i, behavior = 'smooth') {
      index = Math.max(0, Math.min(slides.length - 1, i));
      viewport.scrollTo({ left: slideStep() * index, behavior });
      updateUI();
    }

    function updateUI() {
      if (countEl) countEl.textContent = `${index + 1} / ${slides.length}`;
      dots.forEach((dot, i) => {
        dot.setAttribute('aria-selected', i === index ? 'true' : 'false');
      });
      if (prevBtn) prevBtn.disabled = index <= 0;
      if (nextBtn) nextBtn.disabled = index >= slides.length - 1;
    }

    function syncFromScroll() {
      const step = slideStep();
      if (step <= 0) return;
      const nextIndex = Math.round(viewport.scrollLeft / step);
      if (nextIndex !== index) {
        index = Math.max(0, Math.min(slides.length - 1, nextIndex));
        updateUI();
      }
    }

    prevBtn?.addEventListener('click', () => goTo(index - 1));
    nextBtn?.addEventListener('click', () => goTo(index + 1));
    viewport.addEventListener('scroll', () => {
      window.requestAnimationFrame(syncFromScroll);
    }, { passive: true });
    viewport.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goTo(index - 1);
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goTo(index + 1);
      }
    });
    window.addEventListener('resize', () => goTo(index, 'auto'));
    updateUI();
  });
})();
