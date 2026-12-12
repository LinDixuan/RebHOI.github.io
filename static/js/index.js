'use strict';

const videos = [...document.querySelectorAll('.video-card video')];
const carousels = [];
const manuallyPaused = new WeakSet();
const autoplayBlocked = new WeakSet();
const pendingPlayback = new WeakSet();
const expectedPauses = new WeakMap();
let playbackTarget = null;
let playbackFrame = 0;

const pauseVideo = (video) => {
  if (video.paused) return;
  expectedPauses.set(video, (expectedPauses.get(video) || 0) + 1);
  video.pause();
};

const updatePlayback = () => {
  playbackFrame = 0;
  const fullscreen = document.fullscreenElement;
  const fullscreenVideo = fullscreen?.matches('video') ? fullscreen : fullscreen?.querySelector('video');
  let target = null;

  if (!document.hidden) {
    if (fullscreenVideo && videos.includes(fullscreenVideo)) {
      target = fullscreenVideo;
    } else {
      let nearest = Infinity;
      carousels.forEach(({ track, currentVideo }) => {
        const rect = track.getBoundingClientRect();
        const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
        if (visible < Math.min(rect.height * 0.45, window.innerHeight * 0.35)) return;
        const distance = Math.abs((rect.top + rect.bottom) / 2 - window.innerHeight / 2);
        if (distance < nearest) {
          nearest = distance;
          target = currentVideo();
        }
      });
    }
  }

  playbackTarget = target;
  videos.forEach((video) => {
    if (video !== target) pauseVideo(video);
  });
  if (!target || !target.paused || manuallyPaused.has(target) || autoplayBlocked.has(target) || pendingPlayback.has(target)) return;

  // Muted inline playback is allowed by browsers without a prior click.
  const video = target;
  video.muted = true;
  video.preload = 'auto';
  pendingPlayback.add(video);
  let retry = false;
  video.play().catch((error) => {
    if (error.name === 'AbortError') retry = true;
    else autoplayBlocked.add(video);
  }).finally(() => {
    pendingPlayback.delete(video);
    if (retry && video === playbackTarget) schedulePlayback();
  });
};

const schedulePlayback = () => {
  if (!playbackFrame) playbackFrame = requestAnimationFrame(updatePlayback);
};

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

  let active = -1;
  const wrap = (index) => (index + cards.length) % cards.length;
  const goTo = (index) => {
    const nextIndex = wrap(index);
    if (nextIndex === active) return;
    active = nextIndex;
    cards.forEach((card, i) => {
      card.hidden = i !== active;
      card.inert = i !== active;
      card.classList.toggle('is-active', i === active);
      card.setAttribute('aria-hidden', String(i !== active));
      const dot = dots.children[i];
      if (i === active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    const video = cards[active].querySelector('video');
    counter.textContent = `${active + 1} / ${cards.length}`;
    manuallyPaused.delete(video);
    autoplayBlocked.delete(video);
    updatePlayback();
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

  previous.addEventListener('click', () => goTo(active - 1));
  next.addEventListener('click', () => goTo(active + 1));
  track.addEventListener('keydown', (event) => {
    // Leave the video player's native keyboard controls intact.
    if (event.target !== track) return;
    const targets = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: cards.length - 1 };
    if (!(event.key in targets)) return;
    event.preventDefault();
    goTo(targets[event.key]);
  });

  let gesture = null;
  let suppressClickUntil = 0;
  track.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' || event.target.closest('button')) return;
    const video = event.target.closest('video');
    // Keep seeking and the rest of the native video control bar untouched.
    if (video && event.clientY > video.getBoundingClientRect().bottom - 48) return;
    gesture = { x: event.clientX, y: event.clientY };
  }, { passive: true });
  track.addEventListener('pointerup', (event) => {
    if (!gesture) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    gesture = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
    suppressClickUntil = performance.now() + 400;
    goTo(active + (dx < 0 ? 1 : -1));
  });
  track.addEventListener('pointercancel', () => { gesture = null; });
  track.addEventListener('click', (event) => {
    if (performance.now() >= suppressClickUntil) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);

  track.classList.add('is-single');
  carousels.push({ track, currentVideo: () => cards[active].querySelector('video') });
  goTo(0);
});

videos.forEach((video) => {
  video.addEventListener('play', () => {
    // Ignore late autoplay events from slides that have already been left.
    if (document.hidden || video.closest('.video-card').hidden || (video !== playbackTarget && pendingPlayback.has(video))) {
      pauseVideo(video);
      return;
    }
    playbackTarget = video;
    manuallyPaused.delete(video);
    autoplayBlocked.delete(video);
    videos.forEach((other) => {
      if (other !== video) pauseVideo(other);
    });
  });
  video.addEventListener('pause', () => {
    const expected = expectedPauses.get(video) || 0;
    if (expected) {
      expectedPauses.set(video, expected - 1);
      return;
    }
    if (video === playbackTarget && !video.ended) manuallyPaused.add(video);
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

window.addEventListener('scroll', schedulePlayback, { passive: true });
window.addEventListener('resize', schedulePlayback);
document.addEventListener('visibilitychange', updatePlayback);
document.addEventListener('fullscreenchange', schedulePlayback);
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(schedulePlayback, { threshold: [0, 0.25, 0.5, 0.75, 1] });
  carousels.forEach(({ track }) => observer.observe(track));
}
schedulePlayback();
