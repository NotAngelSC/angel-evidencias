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
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const appear = new IntersectionObserver(entries => {
      entries.forEach(({target, isIntersecting}) => {
        if (!isIntersecting) return;
        target.classList.add('is-visible');
        if (!reduced.matches && target.matches('.flight-ornament')) {
          target.querySelector('img[data-animate]').src += '#play';
        }
        appear.unobserve(target);
      });
    }, {threshold: 0.08});
    document.querySelectorAll('.reveal, .record, .flight-ornament, .city-ornament')
      .forEach(element => appear.observe(element));

    // Only loop the ambient details in view. The flight and train run once.
    const scenes = document.querySelectorAll('.chapter-ornament, .closing-landscape, .city-ornament, .section-heading, #contacto h2');
    const ambient = new IntersectionObserver(entries => {
      entries.forEach(({target, isIntersecting}) => {
        target.classList.toggle('resting', !isIntersecting);
        const art = target.querySelector('img[data-animate]');
        if (!art) return;
        const source = art.src.split('#')[0];
        const next = isIntersecting && !reduced.matches ? source + '#play' : source;
        if (art.src !== next) art.src = next;
      });
    });
    function observeScenes() {
      ambient.disconnect();
      scenes.forEach(scene => ambient.observe(scene));
    }
    reduced.addEventListener('change', observeScenes);
    observeScenes();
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

  const albums = new Map();
  document.querySelectorAll('[data-album]').forEach(album => {
    const track = album.querySelector('.photo-track');
    const links = [...track.querySelectorAll('.evidence-link')];
    const caption = album.querySelector('.album-caption');
    const switcher = album.querySelector('.photo-switch');
    const thumbs = [];
    let selected = 0;

    function select(index) {
      selected = (index + links.length) % links.length;
      const active = links[selected];
      links.forEach(link => { link.hidden = link !== active; });
      thumbs.forEach((thumb, i) => thumb.setAttribute('aria-pressed', String(i === selected)));
      caption.textContent = active.dataset.caption;
      if (switcher) {
        const location = document.createElement('span');
        location.textContent = active.dataset.detail;
        caption.append(location);
        switcher.querySelector('.album-count').textContent = (selected + 1) + '/' + links.length;
        switcher.setAttribute('aria-label', 'Mostrar foto de portada · ' + links[(selected + 1) % links.length].dataset.caption);
      }
    }

    if (switcher) {
      switcher.hidden = false;
    } else {
      const controls = document.createElement('div');
      controls.className = 'album-controls';
      controls.innerHTML = `
        <button type="button" data-step="-1" aria-label="Foto anterior">‹</button>
        <button type="button" data-step="1" aria-label="Foto siguiente">›</button>`;
      links.forEach((link, index) => {
        const thumb = document.createElement('button');
        thumb.type = 'button';
        thumb.className = 'album-thumb';
        thumb.setAttribute('aria-label', 'Foto ' + (index + 1) + ' de ' + links.length + ' · ' + link.dataset.caption);
        const preview = link.querySelector('img').cloneNode();
        preview.alt = '';
        thumb.append(preview);
        thumb.addEventListener('click', () => select(index));
        controls.insertBefore(thumb, controls.lastElementChild);
        thumbs.push(thumb);
      });
      album.querySelector('.album-bar').append(controls);
    }
    album.querySelectorAll('[data-step]').forEach(button => {
      button.addEventListener('click', () => select(selected + Number(button.dataset.step)));
    });
    album.addEventListener('keydown', event => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      select(selected + (event.key === 'ArrowRight' ? 1 : -1));
      if (track.contains(event.target)) links[selected].focus({preventScroll: true});
      if (thumbs.includes(event.target)) thumbs[selected].focus({preventScroll: true});
    });

    let start;
    track.addEventListener('touchstart', event => {
      start = event.touches.length === 1 ? event.touches[0] : null;
    }, {passive: true});
    track.addEventListener('touchcancel', () => { start = null; });
    track.addEventListener('touchend', event => {
      if (!start) return;
      const end = event.changedTouches[0];
      const distance = end.clientX - start.clientX;
      const vertical = Math.abs(end.clientY - start.clientY);
      start = null;
      if (Math.abs(distance) < 38 || Math.abs(distance) < vertical * 1.5) return;
      if (event.cancelable) event.preventDefault();
      select(selected + (distance < 0 ? 1 : -1));
    }, {passive: false});
    album.classList.add('album-ready');
    album.setAttribute('aria-roledescription', 'carrusel');
    select(0);
    albums.set(album, {links, select});
  });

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
    image.alt = record ? 'Constancia de ' + title.textContent : link.querySelector('img')?.alt || title.textContent;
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
    const album = albums.get(link.closest('[data-album]'));
    if (album) {
      gallery = album.links;
      current = gallery.indexOf(link);
    } else if (link.dataset.record) {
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
    if (opener) {
      const album = albums.get(opener.closest('[data-album]'));
      if (album) {
        album.select(current);
        opener = gallery[current];
      }
      opener.focus({preventScroll: true});
    }
    opener = null;
    gallery = [];
  });
})();
