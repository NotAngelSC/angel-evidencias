(() => {
  'use strict';

  const nav = document.getElementById('primary-nav');
  const menu = document.querySelector('.menu-toggle');
  const progress = document.querySelector('.reading-progress');
  const cards = [...document.querySelectorAll('.record')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  const tools = document.querySelector('.filter-tools');
  const count = document.getElementById('record-count');

  document.documentElement.classList.add('enhanced');

  function closeMenu() {
    nav.classList.remove('is-open');
    menu.setAttribute('aria-expanded', 'false');
  }

  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      menu.focus();
    }
  });

  let frame = 0;
  function updateProgress() {
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    const fraction = distance > 0 ? Math.max(0, Math.min(1, window.scrollY / distance)) : 0;
    progress.style.width = (fraction * 100) + '%';
    frame = 0;
  }
  function scheduleProgress() {
    if (!frame) frame = requestAnimationFrame(updateProgress);
  }
  window.addEventListener('scroll', scheduleProgress, {passive: true});
  window.addEventListener('resize', scheduleProgress);
  document.querySelector('.extra-archive').addEventListener('toggle', scheduleProgress);

  function setFilter(category) {
    let shown = 0;
    cards.forEach(card => {
      card.hidden = category !== 'todos' && card.dataset.category !== category;
      if (!card.hidden) shown++;
    });
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    count.textContent = shown + ' de ' + cards.length + ' constancias';
    scheduleProgress();
  }
  filters.forEach(button => button.addEventListener('click', () => setFilter(button.dataset.filter)));
  tools.hidden = false;
  setFilter('todos');

  if ('IntersectionObserver' in window) {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const appear = new IntersectionObserver(entries => {
        entries.forEach(({target, isIntersecting}) => {
          if (!isIntersecting) return;
          target.classList.add('is-visible');
          // The SVGs have a static first frame. Start their short animation on entry.
          const illustration = target.querySelector('img[data-animate]');
          if (illustration) illustration.src += '#play';
          appear.unobserve(target);
        });
      }, {threshold: 0.08});
      document.querySelectorAll('.reveal, .record, .chapter-ornament, .flight-ornament, .city-ornament, .closing-landscape')
        .forEach(element => appear.observe(element));
    }
    const anchors = [...nav.querySelectorAll('a[href^="#"]')];
    const activeSection = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        anchors.forEach(link => {
          if (link.hash === '#' + target.id) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    }, {rootMargin: '-12% 0px -60% 0px'});
    document.querySelectorAll('main > section[id]').forEach(section => activeSection.observe(section));
  }

  const viewer = document.querySelector('.viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  document.documentElement.classList.add('has-viewer');
  const image = document.getElementById('viewer-image');
  const title = document.getElementById('viewer-title');
  const detail = document.getElementById('viewer-detail');
  const meta = document.getElementById('viewer-meta');
  const full = document.getElementById('viewer-full');
  const controls = viewer.querySelector('.viewer-nav');
  const position = document.getElementById('viewer-position');
  const close = viewer.querySelector('.viewer-close');
  let opener = null;
  let gallery = [];
  let current = 0;

  function show(link) {
    const record = link.dataset.record && document.getElementById('ficha-' + link.dataset.record);
    const name = record ? record.querySelector('h3').textContent : link.dataset.caption;
    const description = record ? record.querySelector('.record-note').textContent : link.dataset.detail;
    title.textContent = name || 'Fotografía';
    detail.textContent = description || '';
    meta.textContent = record
      ? record.querySelector('.record-type').textContent + ' · ' + record.querySelector('.record-info p').textContent
      : 'Álbum';
    image.alt = record ? 'Constancia de ' + title.textContent : title.textContent;
    image.src = link.href;
    full.href = link.href;
    controls.hidden = gallery.length < 2;
    position.textContent = gallery.length > 1 ? (current + 1) + ' de ' + gallery.length : '';
    viewer.scrollTop = 0;
  }
  function step(by) {
    current = (current + by + gallery.length) % gallery.length;
    show(gallery[current]);
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a.evidence-link');
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    gallery = [];
    if (link.dataset.record) {
      const group = link.closest('.records') ? cards.filter(card => !card.hidden) : cards;
      gallery = group.map(card => card.querySelector('.record-link'));
      current = gallery.findIndex(anchor => anchor.dataset.record === link.dataset.record);
    }
    if (current < 0 || !gallery.length) {
      gallery = [link];
      current = 0;
    }
    show(gallery[current]);
    viewer.showModal();
    close.focus({preventScroll: true});
  });
  close.addEventListener('click', () => viewer.close());
  document.getElementById('viewer-prev').addEventListener('click', () => step(-1));
  document.getElementById('viewer-next').addEventListener('click', () => step(1));
  viewer.addEventListener('keydown', event => {
    if (gallery.length < 2 || (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft')) return;
    event.preventDefault();
    step(event.key === 'ArrowRight' ? 1 : -1);
  });
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  });
  viewer.addEventListener('close', () => {
    if (viewer.open) return;
    image.removeAttribute('src');
    full.removeAttribute('href');
    if (opener) opener.focus({preventScroll: true});
    opener = null;
    gallery = [];
  });
})();
