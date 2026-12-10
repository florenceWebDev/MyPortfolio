/* Buildless portfolio interactions. No animation dependency is required. */
(function () {
  'use strict';
  var header = document.getElementById('header');
  function updateHeader() { if (header) header.classList.toggle('scroll-header', window.scrollY > 30); }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  var filters = document.querySelectorAll('.work__filter');
  var cards = document.querySelectorAll('.work__card.mix');
  function filterWork(value) {
    cards.forEach(function (card) { card.hidden = value !== 'all' && !card.matches(value); });
    filters.forEach(function (filter) {
      var active = filter.getAttribute('data-filter') === value;
      filter.classList.toggle('active-work', active);
      filter.setAttribute('aria-pressed', String(active));
    });
    scheduleActiveSection();
  }
  if (cards.length) filterWork('.featured');
  filters.forEach(function (filter) { filter.addEventListener('click', function () { filterWork(filter.dataset.filter); }); });
  document.querySelectorAll('[data-filter-target]').forEach(function (link) {
    link.addEventListener('click', function () { filterWork(link.dataset.filterTarget); });
  });

  var menu = document.getElementById('nav-menu');
  var toggle = document.getElementById('nav-toggle');
  function setMenu(open) {
    if (!menu || !toggle) return;
    menu.classList.toggle('nav--open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }
  if (menu && toggle) {
    toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
    menu.querySelectorAll('a').forEach(function (link) { link.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
    });
    document.addEventListener('click', function (event) { if (!menu.contains(event.target) && !toggle.contains(event.target)) setMenu(false); });
    window.matchMedia('(max-width: 1000px)').addEventListener('change', function () { setMenu(false); });
  }
  var navLinks = Array.from(document.querySelectorAll('.nav__link'));
  var navSections = Array.from(document.querySelectorAll('main section[id]')).filter(function (section) {
    return section.id === 'home' || navLinks.some(function (link) { return link.getAttribute('href') === '#' + section.id; });
  });
  var sectionFrame = null;
  function updateActiveSection() {
    sectionFrame = null;
    if (!navSections.length) return;
    var offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 90;
    var current = navSections[0];
    navSections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= offset + 1) current = section;
    });
    if (window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 1) {
      current = navSections[navSections.length - 1];
    }
    navLinks.forEach(function (link) {
      var active = link.getAttribute('href') === '#' + current.id;
      link.classList.toggle('active-link', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function scheduleActiveSection() {
    if (!navSections || !navSections.length) return;
    if (sectionFrame == null) sectionFrame = window.requestAnimationFrame(updateActiveSection);
  }
  if (navSections.length) {
    window.addEventListener('scroll', scheduleActiveSection, { passive: true });
    window.addEventListener('resize', scheduleActiveSection);
    window.addEventListener('pageshow', scheduleActiveSection);
    window.addEventListener('hashchange', scheduleActiveSection);
    window.addEventListener('popstate', scheduleActiveSection);
    window.addEventListener('load', scheduleActiveSection);
    document.addEventListener('load', scheduleActiveSection, true);
    if ('ResizeObserver' in window) {
      var sectionResizeObserver = new ResizeObserver(scheduleActiveSection);
      navSections.forEach(function (section) { sectionResizeObserver.observe(section); });
    }
    updateActiveSection();
  }

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var entranceObserver;
  function observeEntrances() {
    if (entranceObserver) entranceObserver.disconnect();
    if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
    entranceObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('reveal-enter');
        entranceObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    var targets = '.section__title, .about__trait, .services__card, .stack__group, .experience__item, .work__card, ' +
      '.contact__headline, .contact__email-panel, .project-detail__narrative > div, .project-detail__capability-grid, ' +
      '.project-detail__feature-grid > article, .project-detail__gallery-item, .project-detail__cta h2';
    document.querySelectorAll(targets).forEach(function (element) {
      if (!element.classList.contains('reveal-enter')) entranceObserver.observe(element);
    });
  }
  observeEntrances();
  reducedMotion.addEventListener('change', observeEntrances);

  var routes = {
    'Haven Operations Studio': 'haven-operations-studio',
    'Yvander’s Nature Hills': 'yvanders-nature-hills',
    'Automatically Process Client Attachments': 'client-attachments',
    'Automatically Qualify and Follow Up With Leads': 'lead-follow-up',
    'Turn One Piece of Content Into Multiple Posts': 'content-repurposing',
    'AI Customer Support Assistant': 'ai-support-assistant',
    'Domain Ichiba': 'domain-ichiba', 'Bentahero.com': 'bentahero',
    'CraftShack Website': 'craftshack', 'Prime Dasma Med': 'prime-dasma-med',
    'Salt Lake Med': 'salt-lake-med', 'DMC Sta. Ana': 'dmc-sta-ana',
    'Golden Pencil': 'golden-pencil', 'BCR Therapie': 'bcr-therapie',
    'The Home Of Kufis': 'home-of-kufis', 'Queueing System': 'queueing-system',
    'Budget Request System': 'budget-request-system', 'Inventory Management': 'inventory-management'
  };
  cards.forEach(function (card) {
    var title = card.querySelector('.work__card-title');
    var slug = title && routes[title.textContent.trim()];
    if (!slug) return;
    var route = 'projects/' + slug + '.html';
    var titleLink = document.createElement('a');
    titleLink.href = route;
    titleLink.textContent = title.textContent;
    title.replaceChildren(titleLink);
    if (!card.classList.contains('work__card--flagship')) {
      var discover = document.createElement('a');
      discover.className = 'work__card-discover';
      discover.href = route;
      discover.textContent = 'Explore project';
      discover.setAttribute('aria-label', 'Explore ' + title.textContent);
      card.appendChild(discover);
    }
  });

  var lightbox = document.getElementById('lightbox');
  if (!lightbox) return;
  var img = document.getElementById('lightbox-img');
  var close = document.getElementById('lightbox-close');
  var prev = document.getElementById('lightbox-prev');
  var next = document.getElementById('lightbox-next');
  var caption = document.getElementById('lightbox-caption');
  var counter = document.getElementById('lightbox-counter');
  var active = [], index = 0, opener = null, previousOverflow = '';
  function renderImage() {
    if (!active[index]) return;
    img.src = active[index].src;
    img.alt = active[index].alt;
    caption.textContent = active[index].alt;
    counter.textContent = (index + 1) + ' / ' + active.length;
    prev.hidden = next.hidden = active.length < 2;
  }
  var inertTargets = Array.from(document.body.children).filter(function (el) { return el !== lightbox && el.tagName !== 'SCRIPT'; });
  var priorInert = [];
  function closeLightbox() {
    if (!lightbox.classList.contains('is-open')) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = previousOverflow;
    inertTargets.forEach(function (el, i) { el.inert = priorInert[i]; });
    if (opener && opener.isConnected) opener.focus();
  }
  var galleryImages = document.querySelectorAll('.project-detail__gallery-item img');
  document.querySelectorAll('.project-detail__gallery-item').forEach(function (item, i) {
    item.addEventListener('click', function () {
      active = Array.from(galleryImages);
      index = i;
      opener = item;
      previousOverflow = document.body.style.overflow;
      renderImage();
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      priorInert = inertTargets.map(function (el) { return el.inert; });
      inertTargets.forEach(function (el) { el.inert = true; });
      document.body.style.overflow = 'hidden';
      close.focus();
    });
  });
  function move(direction) { index = (index + direction + active.length) % active.length; renderImage(); }
  close.addEventListener('click', closeLightbox);
  prev.addEventListener('click', function () { move(-1); });
  next.addEventListener('click', function () { move(1); });
  document.getElementById('lightbox-backdrop').addEventListener('click', closeLightbox);
  document.addEventListener('keydown', function (event) {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
    if (event.key === 'Tab') {
      var controls = Array.from(lightbox.querySelectorAll('button')).filter(function (el) { return !el.hidden; });
      var first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
}());
