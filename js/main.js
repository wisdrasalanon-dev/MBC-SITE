/**
 * MBC IMMOBILIER & SERVICES SARL — Main JavaScript Controller
 * Multilingual Engine (FR/EN) • Interactive Forms • WhatsApp Messaging • Motion
 */

(function () {
  'use strict';

  // State
  let currentLang = 'fr';
  let translations = {};

  // Initialize
  document.addEventListener('DOMContentLoaded', async () => {
    initLanguage();
    initHeaderScroll();
    initMobileNav();
    initFloatingWhatsApp();
    initScrollAnimations();
    initNumberCounters();
    initForms();
    applySiteConfig();
  });

  /* ==========================================================================
     1. Language Management & Dictionaries
     ========================================================================== */
  async function initLanguage() {
    // 1. Detect ?lang= URL param, saved language, or browser preference
    const urlParams = new URLSearchParams(window.location.search);
    const paramLang = urlParams.get('lang');
    const savedLang = localStorage.getItem('mbc_lang');
    if (paramLang === 'fr' || paramLang === 'en') {
      currentLang = paramLang;
      localStorage.setItem('mbc_lang', paramLang);
    } else if (savedLang && (savedLang === 'fr' || savedLang === 'en')) {
      currentLang = savedLang;
    } else {
      const browserLang = (navigator.language || navigator.userLanguage || 'fr').toLowerCase();
      currentLang = browserLang.startsWith('en') ? 'en' : 'fr';
    }

    document.documentElement.lang = currentLang;
    applyInlineTranslations(currentLang);
    updateLanguageUI();

    // 2. Fetch both dictionaries
    try {
      const basePath = getBasePath();
      const [resFR, resEN] = await Promise.all([
        fetch(basePath + 'fr.json').then(r => r.json()),
        fetch(basePath + 'en.json').then(r => r.json())
      ]);
      translations = { fr: resFR, en: resEN };
      applyTranslations(currentLang);
    } catch (e) {
      console.warn('Could not load translations via fetch (local static file mode):', e);
    }

    // 3. Setup Language Switcher Buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const selected = e.currentTarget.getAttribute('data-lang');
        if (selected && selected !== currentLang) {
          setLanguage(selected);
        }
      });
    });

    updateLanguageUI();
  }

  function getBasePath() {
    // Check if we are inside a subfolder or root
    const path = window.location.pathname;
    const depth = (path.match(/\//g) || []).length;
    // For root (/) or (/index.html) depth is 1
    if (depth > 2) {
      return '../../';
    } else if (depth === 2 && !path.endsWith('/')) {
      return '../';
    } else if (depth === 2 && path.endsWith('/')) {
      return '../';
    }
    return './';
  }

  function setLanguage(lang) {
    if (lang !== 'fr' && lang !== 'en') return;
    currentLang = lang;
    localStorage.setItem('mbc_lang', lang);
    document.documentElement.lang = lang;
    updateLanguageUI();
    applyInlineTranslations(lang);
    if (translations[lang]) {
      applyTranslations(lang);
    }
    // Update opening hours and SEO meta title & description
    const cfg = window.SITE_CONFIG;
    if (cfg) {
      document.querySelectorAll('.config-hours').forEach(el => {
        const val = cfg.contacts.openingHours[lang];
        if (val) el.textContent = val;
      });
    }
    if (translations[lang]?.meta) {
      const meta = translations[lang].meta;
      const titleTag = document.querySelector('title');
      const metaDesc = document.querySelector('meta[name="description"]');
      if (titleTag && !titleTag.hasAttribute('data-en') && titleTag.getAttribute('data-default-title') !== 'locked') {
        const pageKey = document.body.getAttribute('data-page-title-key');
        if (pageKey && meta[pageKey]) {
          document.title = meta[pageKey];
        } else if (document.body.classList.contains('home-page')) {
          document.title = meta.homeTitle;
        }
      }
      if (metaDesc && !metaDesc.hasAttribute('data-en') && document.body.classList.contains('home-page')) {
        metaDesc.setAttribute('content', meta.homeDescription);
      }
    }
  }

  function updateLanguageUI() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      if (btn.getAttribute('data-lang') === currentLang) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });
  }

  function applyTranslations(lang) {
    const dict = translations[lang];
    if (!dict) return;

    // Apply data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const value = getNestedTranslation(dict, key);
      if (value !== undefined) {
        el.textContent = value;
      }
    });

    // Apply data-i18n-html
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      const value = getNestedTranslation(dict, key);
      if (value !== undefined) {
        el.innerHTML = value;
      }
    });

    // Apply data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const value = getNestedTranslation(dict, key);
      if (value !== undefined) {
        el.setAttribute('placeholder', value);
      }
    });

    // Apply data-i18n-title
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      const value = getNestedTranslation(dict, key);
      if (value !== undefined) {
        el.setAttribute('title', value);
      }
    });

    applyInlineTranslations(lang);
  }

  function applyInlineTranslations(lang) {
    // Plain text elements with data-en
    document.querySelectorAll('[data-en]').forEach(el => {
      if (el.tagName === 'META') {
        if (!el.hasAttribute('data-fr')) el.setAttribute('data-fr', el.getAttribute('content') || '');
        el.setAttribute('content', lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-fr'));
        return;
      }
      if (el.tagName === 'TITLE') {
        if (!el.hasAttribute('data-fr')) el.setAttribute('data-fr', document.title);
        document.title = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-fr');
        return;
      }
      if (!el.hasAttribute('data-fr')) {
        el.setAttribute('data-fr', el.textContent);
      }
      el.textContent = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-fr');
    });

    // Rich HTML elements with data-en-html
    document.querySelectorAll('[data-en-html]').forEach(el => {
      if (!el.hasAttribute('data-fr-html')) {
        el.setAttribute('data-fr-html', el.innerHTML);
      }
      el.innerHTML = lang === 'en' ? el.getAttribute('data-en-html') : el.getAttribute('data-fr-html');
    });

    // Input/textarea placeholders with data-en-placeholder
    document.querySelectorAll('[data-en-placeholder]').forEach(el => {
      if (!el.hasAttribute('data-fr-placeholder')) {
        el.setAttribute('data-fr-placeholder', el.getAttribute('placeholder') || '');
      }
      el.setAttribute('placeholder', lang === 'en' ? el.getAttribute('data-en-placeholder') : el.getAttribute('data-fr-placeholder'));
    });

    // Dynamic hrefs (e.g. pre-filled WhatsApp messages)
    document.querySelectorAll('[data-en-href]').forEach(el => {
      if (!el.hasAttribute('data-fr-href')) {
        el.setAttribute('data-fr-href', el.getAttribute('href') || '');
      }
      el.setAttribute('href', lang === 'en' ? el.getAttribute('data-en-href') : el.getAttribute('data-fr-href'));
    });

    // Bilingual block visibility (data-lang-block="fr" / "en") — never touches .lang-btn
    document.querySelectorAll('[data-lang-block]').forEach(el => {
      if (el.getAttribute('data-lang-block') === lang) {
        el.style.display = '';
        el.removeAttribute('aria-hidden');
      } else {
        el.style.display = 'none';
        el.setAttribute('aria-hidden', 'true');
      }
    });
  }

  function getNestedTranslation(obj, path) {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
  }

  /* ==========================================================================
     2. Header & Mobile Navigation
     ========================================================================== */
  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  function initMobileNav() {
    const toggleBtn = document.querySelector('.mobile-menu-toggle');
    const drawer = document.querySelector('.mobile-drawer');
    if (!toggleBtn || !drawer) return;

    toggleBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.contains('open');
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    function openDrawer() {
      drawer.classList.add('open');
      toggleBtn.classList.add('open');
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      drawer.classList.remove('open');
      toggleBtn.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    // Close on navigation click
    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeDrawer);
    });
  }

  /* ==========================================================================
     3. Floating WhatsApp with 6-Department Selector
     ========================================================================== */
  function initFloatingWhatsApp() {
    const wrap = document.querySelector('.floating-whatsapp-wrap');
    if (!wrap) return;

    const btn = wrap.querySelector('.floating-whatsapp-btn');
    const dropdown = wrap.querySelector('.whatsapp-menu-dropdown');
    if (!btn || !dropdown) return;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      if (!wrap.contains(e.target)) {
        dropdown.classList.remove('open');
      }
    });

    // Populate links with formatted greetings
    const deptItems = dropdown.querySelectorAll('.whatsapp-dept-link');
    deptItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const deptCode = item.getAttribute('data-dept') || 'general';
        openDepartmentWhatsApp(deptCode);
        dropdown.classList.remove('open');
      });
    });
  }

  function openDepartmentWhatsApp(deptCode) {
    const phone = window.SITE_CONFIG?.contacts?.whatsapp?.raw || '2290197582037';
    let message = '';

    if (currentLang === 'en') {
      message = `Hello MBC IMMOBILIER & SERVICES, I would like information regarding the ${deptCode.toUpperCase()} department.`;
    } else {
      message = `Bonjour MBC IMMOBILIER & SERVICES, je souhaite des informations concernant le département ${deptCode.toUpperCase()}.`;
    }

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  /* ==========================================================================
     4. Scroll Animations & Reveal
     ========================================================================== */
  function initScrollAnimations() {
    const animElements = document.querySelectorAll('.fade-in-up, .step-item, .dept-card, .pillar-card');
    if (!('IntersectionObserver' in window)) {
      animElements.forEach(el => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    animElements.forEach(el => observer.observe(el));
  }

  /* ==========================================================================
     5. Counter Animation (150,000 FCFA example)
     ========================================================================== */
  function initNumberCounters() {
    const counters = document.querySelectorAll('.animate-counter');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));

    function animateCount(el) {
      const target = parseInt(el.getAttribute('data-target') || '150000', 10);
      const duration = 1600;
      const start = 0;
      const startTime = performance.now();

      function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out quad
        const easeProgress = 1 - (1 - progress) * (1 - progress);
        const currentVal = Math.floor(start + (target - start) * easeProgress);

        el.textContent = currentVal.toLocaleString('fr-FR');

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = target.toLocaleString('fr-FR');
        }
      }
      requestAnimationFrame(update);
    }
  }

  /* ==========================================================================
     6. Dynamic Form Processing (WhatsApp & Mailto)
     ========================================================================== */
  function initForms() {
    const forms = document.querySelectorAll('.mbc-form');
    forms.forEach(form => {
      const waBtn = form.querySelector('.btn-submit-wa');
      const mailBtn = form.querySelector('.btn-submit-email');

      if (waBtn) {
        waBtn.addEventListener('click', (e) => {
          e.preventDefault();
          handleFormSubmission(form, 'whatsapp');
        });
      }

      if (mailBtn) {
        mailBtn.addEventListener('click', (e) => {
          e.preventDefault();
          handleFormSubmission(form, 'email');
        });
      }
    });
  }

  function handleFormSubmission(form, channel) {
    const dept = form.getAttribute('data-dept') || 'immobilier';
    const dict = translations[currentLang] || {};
    const tForms = dict.forms?.common || {};

    // Validate Required Fields
    const requiredInputs = form.querySelectorAll('[required]');
    let isValid = true;
    requiredInputs.forEach(input => {
      if (!input.value.trim() || (input.type === 'checkbox' && !input.checked)) {
        input.style.borderColor = '#D21F2B';
        isValid = false;
      } else {
        input.style.borderColor = '';
      }
    });

    if (!isValid) {
      alert(tForms.errorRequired || (currentLang === 'en' ? 'Please fill in all required fields.' : 'Veuillez remplir les champs obligatoires.'));
      return;
    }

    // Extract Form Fields
    const formData = new FormData(form);
    const data = {};
    for (const [key, val] of formData.entries()) {
      data[key] = val.trim();
    }

    // Build Formatted Message based on Active Template
    const template = dict.whatsappTemplates?.[dept] ||
      (currentLang === 'en'
        ? "Hello MBC, new inquiry — {dept}\n• Name: {nom}\n• Phone: {tel}\n• Country: {pays}\n• Message: {message}"
        : "Bonjour MBC, nouvelle demande — {dept}\n• Nom : {nom}\n• Tél : {tel}\n• Pays : {pays}\n• Message : {message}");

    let msg = template
      .replace('{dept}', dept.toUpperCase())
      .replace('{nom}', data.fullName || '')
      .replace('{tel}', data.phone || '')
      .replace('{pays}', data.country || '')
      .replace('{email}', data.email || '')
      .replace('{message}', data.message || '')
      .replace('{besoin}', data.projectType || '')
      .replace('{type}', data.propertyType || data.workType || data.spaceType || data.category || '')
      .replace('{ville}', data.cityZone || data.neighborhood || data.location || data.pickupCity || '')
      .replace('{budget}', data.budget || '')
      .replace('{formule}', data.formulaChoice || data.formula || '')
      .replace('{pieces}', data.roomsCount || '')
      .replace('{loyer}', data.currentRent || '')
      .replace('{surface}', data.surface || '')
      .replace('{delai}', data.timeline || data.horizon || '')
      .replace('{frequence}', data.frequency || '')
      .replace('{date}', data.preferredDate || '')
      .replace('{depart}', data.origin || '')
      .replace('{destination}', data.destination || '')
      .replace('{dates}', data.dates || data.duration || '')
      .replace('{voyageurs}', data.travelers || '')
      .replace('{classe}', data.cabin || '')
      .replace('{hotel}', data.hotelNeed || '')
      .replace('{categorie}', data.category || '')
      .replace('{chauffeur}', data.chauffeur || '')
      .replace('{entreprise}', data.business || '')
      .replace('{prestation}', data.service || '')
      .replace('{projet}', data.projectNature || '');

    // Cleanup empty placeholder tokens
    msg = msg.replace(/\{[a-z0-9_]+\}/gi, currentLang === 'en' ? 'Not specified' : 'Non spécifié');

    const primaryWa = window.SITE_CONFIG?.contacts?.whatsapp?.raw || '2290197582037';
    const emailTo = window.SITE_CONFIG?.contacts?.email || 'mahalakshmibusinesscenter@gmail.com';

    if (channel === 'whatsapp') {
      const waUrl = `https://wa.me/${primaryWa}?text=${encodeURIComponent(msg)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      showSuccessNotice(tForms.successTitle, tForms.successMessage);
    } else {
      const subject = `[Demande Site Web - ${dept.toUpperCase()}] ${data.fullName || ''}`;
      const mailtoUrl = `mailto:${emailTo}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
      window.location.href = mailtoUrl;
      showSuccessNotice(tForms.successTitle, tForms.successMessage);
    }
  }

  function showSuccessNotice(title, message) {
    const alertBox = document.createElement('div');
    alertBox.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      background: #0A1F4D;
      color: #FFFFFF;
      border: 2px solid #D4A72C;
      border-radius: 12px;
      padding: 20px 24px;
      box-shadow: 0 12px 36px rgba(0,0,0,0.3);
      z-index: 2000;
      max-width: 360px;
      font-family: 'Montserrat', sans-serif;
    `;
    const defaultTitle = currentLang === 'en' ? 'Inquiry sent' : 'Demande transmise';
    const defaultMsg = currentLang === 'en' ? 'Your message has been prepared successfully.' : 'Votre message a été transmis avec succès.';
    alertBox.innerHTML = `
      <div style="font-weight: 800; font-size: 1rem; color: #F2D27A; margin-bottom: 6px;">${title || defaultTitle}</div>
      <div style="font-size: 0.88rem; color: #E2E8F0; line-height: 1.5;">${message || defaultMsg}</div>
    `;
    document.body.appendChild(alertBox);
    setTimeout(() => {
      alertBox.style.opacity = '0';
      alertBox.style.transition = 'opacity 0.5s ease';
      setTimeout(() => alertBox.remove(), 500);
    }, 4500);
  }

  /* ==========================================================================
     7. Apply Centralized SITE_CONFIG & Hide Unconfirmed Elements
     ========================================================================== */
  function applySiteConfig() {
    const cfg = window.SITE_CONFIG;
    if (!cfg) return;

    // Contact Phones
    const primaryPhoneEl = document.querySelectorAll('.config-primary-phone');
    primaryPhoneEl.forEach(el => {
      el.textContent = cfg.contacts.primaryPhone.display;
      if (el.tagName === 'A') el.setAttribute('href', `tel:+${cfg.contacts.primaryPhone.raw}`);
    });

    const primaryWaEl = document.querySelectorAll('.config-primary-wa');
    primaryWaEl.forEach(el => {
      el.setAttribute('href', (cfg.contacts.whatsapp || cfg.contacts.primaryPhone).waUrl);
    });

    // Email
    const emailEls = document.querySelectorAll('.config-email');
    emailEls.forEach(el => {
      el.textContent = cfg.contacts.email;
      if (el.tagName === 'A') el.setAttribute('href', `mailto:${cfg.contacts.email}`);
    });

    // Facebook
    const fbEls = document.querySelectorAll('.config-facebook');
    fbEls.forEach(el => {
      if (!cfg.contacts.facebook.url) {
        // Strict rule: Mask unconfirmed link
        el.style.display = 'none';
      } else {
        el.setAttribute('href', cfg.contacts.facebook.url);
      }
    });

    // Address & Map
    const addressEls = document.querySelectorAll('.config-address');
    addressEls.forEach(el => {
      if (!cfg.contacts.address.street && !cfg.contacts.address.landmark) {
        // Only show confirmed city and country
        el.textContent = `${cfg.contacts.address.city}, ${cfg.contacts.address.country}`;
      } else {
        el.textContent = [cfg.contacts.address.street, cfg.contacts.address.landmark, cfg.contacts.address.city, cfg.contacts.address.country].filter(Boolean).join(', ');
      }
    });

    const mapEls = document.querySelectorAll('.config-map-embed');
    mapEls.forEach(el => {
      if (!cfg.contacts.address.googleMapsEmbedUrl) {
        // Mask map if not provided
        el.style.display = 'none';
      } else {
        el.setAttribute('src', cfg.contacts.address.googleMapsEmbedUrl);
      }
    });

    // Opening Hours
    const hoursEls = document.querySelectorAll('.config-hours');
    hoursEls.forEach(el => {
      const val = cfg.contacts.openingHours[currentLang];
      if (!val) {
        // Mask hours if not provided
        el.style.display = 'none';
      } else {
        el.textContent = val;
      }
    });

    // Legal (RCCM / IFU)
    const rccmEls = document.querySelectorAll('.config-rccm');
    rccmEls.forEach(el => {
      if (!cfg.contacts.legal.rccm) {
        el.style.display = 'none';
      } else {
        el.textContent = `RCCM : ${cfg.contacts.legal.rccm}`;
      }
    });

    const ifuEls = document.querySelectorAll('.config-ifu');
    ifuEls.forEach(el => {
      if (!cfg.contacts.legal.ifu) {
        el.style.display = 'none';
      } else {
        el.textContent = `IFU : ${cfg.contacts.legal.ifu}`;
      }
    });

    // Clean up empty section placeholders (e.g. realisations, fleet)
    checkDynamicSections();
  }

  async function checkDynamicSections() {
    const basePath = getBasePath();
    // Realisations section
    const realisationsSection = document.querySelector('.realisations-section');
    if (realisationsSection) {
      try {
        const list = await fetch(basePath + 'realisations.json').then(r => r.json());
        if (!Array.isArray(list) || list.length === 0) {
          // Strictly mask section if empty
          realisationsSection.style.display = 'none';
        }
      } catch (e) {
        realisationsSection.style.display = 'none';
      }
    }

    // Fleet grid section in /location-vehicules
    const fleetGrid = document.querySelector('.fleet-grid-section');
    if (fleetGrid) {
      try {
        const vehicles = await fetch(basePath + 'vehicules.json').then(r => r.json());
        if (!Array.isArray(vehicles) || vehicles.length === 0) {
          // Strictly mask fleet grid if empty
          fleetGrid.style.display = 'none';
        }
      } catch (e) {
        fleetGrid.style.display = 'none';
      }
    }
  }

  // Export to window for external page triggers
  window.MBC_APP = {
    setLanguage,
    openDepartmentWhatsApp
  };
})();
