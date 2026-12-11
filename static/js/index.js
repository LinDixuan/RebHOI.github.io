'use strict';

document.querySelectorAll('.video-carousel').forEach((track) => {
  const section = track.closest('.video-section');
  const cards = [...track.querySelectorAll('.video-card')];
  const shell = document.createElement('div');
  shell.className = 'carousel-shell';
  shell.setAttribute('role', 'group');
  shell.setAttribute('aria-roledescription', 'carousel');
  shell.setAttribute('aria-labelledby', section.querySelector('h2').id);
  track.before(shell);
  shell.append(track);
  track.id = `${section.id}-carousel`;
  track.tabIndex = 0;
  track.setAttribute('aria-label', `${section.querySelector('h2').textContent} videos`);

  const controls = document.createElement('div');
  controls.className = 'carousel-controls';
  const makeButton = (label, path) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'carousel-button';
    button.setAttribute('aria-label', label);
    button.setAttribute('aria-controls', track.id);
    button.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
    return button;
  };
  const previous = makeButton('Previous video', 'm15 18-6-6 6-6');
  const next = makeButton('Next video', 'm9 6 6 6-6 6');
  const pagination = document.createElement('div');
  pagination.className = 'carousel-pagination';
  const dots = document.createElement('div');
  dots.className = 'carousel-dots';
  const counter = document.createElement('p');
  counter.className = 'carousel-counter';
  counter.setAttribute('role', 'status');
  counter.setAttribute('aria-atomic', 'true');
  pagination.append(dots, counter);
  controls.append(previous, pagination, next);
  shell.append(controls);

  let active = 0;
  let destination = 0;
  let scrollTimer;
  let inView = !('IntersectionObserver' in window);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const inFullscreen = () => Boolean(document.fullscreenElement);
  const offset = (index) => cards[index].getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
  const pauseVideos = () => cards.forEach((card) => card.querySelector('video').pause());
  const prepareActiveVideo = () => {
    if (!inView) return;
    const video = cards[active].querySelector('video');
    if (video.preload === 'none') {
      video.preload = 'metadata';
      video.load();
    }
  };
  const select = (index) => {
    active = index;
    destination = index;
    cards.forEach((card, i) => {
      card.inert = i !== active;
      card.setAttribute('aria-hidden', String(i !== active));
      const dot = dots.children[i];
      if (i === active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    counter.textContent = `${active + 1} / ${cards.length}`;
    prepareActiveVideo();
  };
  const goTo = (index) => {
    destination = (index + cards.length) % cards.length;
    pauseVideos();
    track.scrollTo({ left: offset(destination), behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  };
  const sync = () => {
    if (inFullscreen()) return;
    const left = track.getBoundingClientRect().left;
    let closest = 0;
    cards.forEach((card, i) => {
      if (Math.abs(card.getBoundingClientRect().left - left) < Math.abs(cards[closest].getBoundingClientRect().left - left)) closest = i;
    });
    select(closest);
  };

  cards.forEach((card, i) => {
    const title = card.querySelector('video').getAttribute('aria-label');
    card.setAttribute('role', 'group');
    card.setAttribute('aria-roledescription', 'slide');
    card.setAttribute('aria-label', `${i + 1} of ${cards.length}: ${title}`);
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-dot';
    dot.setAttribute('aria-label', `Show video ${i + 1}: ${title}`);
    dot.setAttribute('aria-controls', track.id);
    dot.addEventListener('click', () => goTo(i));
    dots.append(dot);
  });
  previous.addEventListener('click', () => goTo(destination - 1));
  next.addEventListener('click', () => goTo(destination + 1));
  track.addEventListener('keydown', (event) => {
    // Leave the video player's native keyboard controls intact.
    if (event.target !== track) return;
    const targets = { ArrowLeft: destination - 1, ArrowRight: destination + 1, Home: 0, End: cards.length - 1 };
    if (!(event.key in targets)) return;
    event.preventDefault();
    goTo(targets[event.key]);
  });
  track.addEventListener('scroll', () => {
    if (inFullscreen()) return;
    pauseVideos();
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(sync, 140);
  }, { passive: true });
  track.addEventListener('scrollend', () => {
    clearTimeout(scrollTimer);
    sync();
  });
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      if (inFullscreen()) return;
      track.scrollTo({ left: offset(destination), behavior: 'instant' });
    }).observe(track);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      inView = entries.some((entry) => entry.isIntersecting);
      if (!inFullscreen()) prepareActiveVideo();
    }, { rootMargin: '200px' }).observe(track);
  }
  document.addEventListener('fullscreenchange', () => {
    clearTimeout(scrollTimer);
    if (!inFullscreen()) {
      track.scrollTo({ left: offset(active), behavior: 'instant' });
    }
  });
  select(0);
});

// Native controls remain usable without JavaScript. Only a selected video loads.
document.querySelectorAll('.video-card video').forEach((video) => {
  video.addEventListener('play', () => {
    document.querySelectorAll('.video-card video').forEach((other) => {
      if (other !== video && !other.paused) other.pause();
    });
  });

  const showError = () => {
    const card = video.closest('.video-card');
    if (card.querySelector('.video-error')) return;
    const message = document.createElement('p');
    message.className = 'video-error';
    message.setAttribute('role', 'status');
    message.append('This video could not be loaded. ');
    const link = document.createElement('a');
    link.href = video.querySelector('source').src;
    link.textContent = 'Open the video directly';
    message.append(link);
    card.append(message);
  };

  video.addEventListener('error', showError);
  video.querySelector('source').addEventListener('error', showError);
});
