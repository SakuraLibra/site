/* Songqi — site behaviour (2026 redesign). Plain JS, no dependencies. */
(() => {
  'use strict';

  /* ---------------- content ---------------- */
  // Add a new track: drop a square-ish cover (.webp) and an .mp3 into media/works/ and add a row here.
  // `peaks` draws the waveform (96 values, 0–1); leave it out and a flat line is drawn.
  const TRACKS = [
    { slug: 'spring', title: 'Spring', year: '2025', role: 'Composer · Producer', mood: 'Fresh blossoms, light steps, and a season waking up.',
      peaks: [0.4,0.43,0.59,0.65,0.8,0.6,0.5,0.59,0.64,0.67,0.36,0.27,0.34,0.23,0.2,0.18,0.49,0.55,0.74,0.77,0.91,0.72,0.44,0.4,0.6,0.63,0.49,0.47,0.26,0.27,0.36,0.25,0.86,0.7,0.82,0.78,0.95,0.85,0.77,0.62,0.93,0.82,0.73,0.75,0.52,0.34,0.26,0.24,0.28,0.58,0.46,0.91,0.59,0.61,0.5,0.76,0.49,0.69,0.64,0.37,0.3,0.3,0.2,0.22,0.26,0.56,0.48,0.62,0.85,0.63,0.6,0.69,0.75,1.0,0.68,0.32,0.3,0.31,0.32,0.43,0.51,0.96,0.65,0.61,0.81,0.67,0.82,0.56,0.57,0.93,0.72,0.47,0.34,0.18,0.12,0.07] },
    { slug: 'crash', title: 'Crash', year: '2025', role: 'Composer · Producer', mood: 'Campus afternoons, warm memories, and a familiar silhouette.',
      peaks: [0.21,0.09,0.07,0.05,0.03,0.02,0.04,0.03,0.06,0.05,0.04,0.76,0.41,0.14,0.09,0.17,0.16,0.05,0.22,0.15,0.06,0.3,0.3,0.27,0.85,0.73,0.46,1.0,0.64,0.89,0.21,0.78,0.82,0.21,0.47,0.93,0.21,0.95,0.97,0.38,0.81,0.9,0.17,0.13,0.13,0.11,0.08,0.07,0.07,0.83,0.62,0.42,0.48,0.49,0.34,0.3,0.37,0.36,0.32,0.34,0.34,0.38,0.97,0.81,0.51,0.51,0.55,0.34,0.37,0.41,0.18,0.35,0.51,0.29,1.0,0.87,0.52,0.57,0.76,0.51,0.51,0.46,0.4,0.27,0.36,0.34,0.8,0.82,0.66,0.54,0.55,0.63,0.28,0.36,0.25,0.04] },
    { slug: 'dream', title: 'Dream', year: '2025', role: 'Composer · Producer', mood: 'Half-lit thoughts drifting somewhere between night and morning.',
      peaks: [0.26,0.17,0.16,0.15,0.17,0.14,0.35,0.23,0.19,0.23,0.2,0.19,0.34,0.2,0.16,0.19,0.24,0.2,0.23,0.28,0.2,0.2,0.23,0.24,0.22,0.38,0.23,0.2,0.3,0.26,0.22,0.18,0.33,0.13,0.13,0.18,0.17,0.15,0.36,0.21,0.19,0.24,0.18,0.16,0.28,0.25,0.2,0.22,0.24,0.29,0.26,0.51,0.47,0.51,0.57,0.68,0.83,0.69,0.59,0.54,0.39,0.48,0.4,0.4,0.59,0.45,0.69,0.65,0.71,0.48,0.76,0.42,0.37,0.42,0.42,0.46,0.72,0.63,0.51,0.62,0.59,0.81,0.57,1.0,0.59,0.45,0.37,0.36,0.31,0.63,0.44,0.43,0.67,0.47,0.41,0.12] },
    { slug: 'sky', title: 'Sky', year: '2025', role: 'Composer · Producer', mood: 'Wide open air, slow clouds, and room to breathe.',
      peaks: [0.06,0.08,0.1,0.12,0.16,0.22,0.28,0.37,0.49,0.58,0.67,0.76,0.76,0.73,0.71,0.72,0.23,0.27,0.33,0.36,0.36,0.4,0.41,0.37,0.27,0.19,0.23,0.26,0.29,0.31,0.32,0.31,0.23,0.13,0.16,0.2,0.22,0.24,0.25,0.25,0.21,0.06,0.09,0.12,0.14,0.17,0.19,0.19,0.18,0.12,0.15,0.18,0.21,0.24,0.25,0.24,0.41,0.41,0.54,0.61,0.71,0.73,0.77,0.78,1.0,0.74,0.46,0.46,0.63,0.45,0.51,0.04,0.04,0.04,0.02,0.07,0.1,0.14,0.11,0.1,0.08,0.08,0.05,0.22,0.28,0.33,0.34,0.36,0.28,0.28,0.23,0.16,0.25,0.29,0.23,0.1] },
    { slug: 'golden-sunset', title: 'Golden Sunset', year: '2025', role: 'Composer · Producer', mood: 'A young dream held tight, chasing light with both hands.',
      peaks: [0.35,0.26,0.18,0.15,0.17,0.12,0.12,0.25,0.18,0.15,0.33,0.34,0.33,0.15,0.4,0.35,0.23,0.19,0.17,0.13,0.29,0.34,0.34,0.39,0.39,0.35,0.29,0.26,0.39,0.3,0.22,0.32,0.35,0.24,0.35,0.34,0.27,0.25,0.25,0.31,0.33,0.32,0.29,0.24,0.29,0.29,0.22,0.87,0.32,0.3,0.26,0.36,0.32,0.39,0.74,0.27,0.34,0.42,0.36,0.96,0.36,0.28,0.42,0.26,0.21,0.45,0.78,0.22,0.35,0.42,0.62,0.79,0.26,0.32,0.29,0.33,0.47,0.48,1.0,0.34,0.33,0.43,0.84,0.38,0.21,0.37,0.28,0.19,0.18,0.14,0.17,0.12,0.1,0.08,0.26,0.16] },
  ];

  const PET_GREETING = 'Hi! I’m Songqi’s studio buddy. Ask me anything.';
  const PET_QA = [
    ['Who is Songqi?', 'A composer and producer from Shanghai, studying at Edinburgh and on exchange in Toronto. Originals, mixing, and a lot of late-night arranging.'],
    ['What is she doing in Toronto?', 'A full-year exchange at U of T’s Faculty of Music (2026–27): game audio in Unity, Max/MSP instruments, film scoring, and a new original song.'],
    ['What can she do for me?', 'Writing, recording, mixing and mastering, plus arrangement and release-ready files.'],
    ['Where can I hear the music?', 'Scroll to Selected works and press play on any row.'],
    ['What gear does she use?', 'Logic, Reaper and Pro Tools, ORTF/XY stereo pairs, and a very patient pair of headphones.'],
    ['How do I get in touch?', 'Leave a note in the Contact section, and she’ll write back.'],
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clock = (t) => { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- theme ---------------- */
  const root = document.documentElement;
  const toggleTheme = () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('sq-theme', root.dataset.theme); } catch (e) {}
  };
  document.querySelectorAll('[data-theme-toggle]').forEach((t) => t.addEventListener('click', toggleTheme));

  /* ---------------- mobile menu ---------------- */
  const menuBtn = $('[data-menu-btn]'), topEl = $('[data-top]');
  const setMenu = (open) => {
    topEl.dataset.menu = open ? 'open' : '';
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuBtn.addEventListener('click', () => setMenu(topEl.dataset.menu !== 'open'));
  $('[data-dock]').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', (e) => { if (topEl.dataset.menu === 'open' && !topEl.contains(e.target)) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------------- header + nav state ---------------- */
  const top = $('[data-top]');
  const onScroll = () => { top.dataset.scrolled = scrollY > 8 ? 'true' : 'false'; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------------- dock: active key + magnification (from the original site) ---------------- */
  const dock = $('[data-dock]');
  const keys = $$('.hp-key', dock);
  const setOn = (id) => keys.forEach((k) => k.dataset.on = k.dataset.key === id ? 'true' : 'false');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) setOn(en.target.id); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main > section[id]').forEach((s) => spy.observe(s));
  const heroSpy = new IntersectionObserver(([en]) => { if (en.isIntersecting) setOn('top'); }, { rootMargin: '-45% 0px -50% 0px' });
  heroSpy.observe($('.hero'));

  if (matchMedia('(hover: hover)').matches && !reduced) {
    const SIGMA = 56, GROW = 16, base = keys[0].getBoundingClientRect().width || 40;
    const set = (k, f) => { k.style.width = (base + GROW * f) + 'px'; k.style.setProperty('--k', String(1 + 0.5 * f)); };
    let lifted = false;
    const reset = () => { if (!lifted) return; lifted = false; keys.forEach((k) => set(k, 0)); };
    addEventListener('pointermove', (e) => {
      const box = dock.getBoundingClientRect();
      const near = e.clientX > box.left - 40 && e.clientX < box.right + 40 && e.clientY > box.top - 30 && e.clientY < box.bottom + 30;
      if (!near) { reset(); return; }
      lifted = true;
      keys.forEach((k) => {
        const r = k.getBoundingClientRect();
        const d = (e.clientX - (r.left + r.width / 2)) / SIGMA;
        set(k, Math.exp(-d * d));
      });
    }, { passive: true });
    addEventListener('blur', reset);
    dock.addEventListener('pointerleave', reset);
  }

  /* ---------------- audio ---------------- */
  const audio = new Audio();
  audio.preload = 'none';
  let current = null; // { kind: 'track'|'reel', i }

  const player = $('[data-player]');
  const plFill = $('[data-pl-fill]');
  const plBar = $('[data-pl-bar]');
  const reelBtn = $('[data-reel]');

  const list = $('[data-tracks]');
  TRACKS.forEach((t, i) => {
    const peaks = t.peaks || [];
    const li = document.createElement('li');
    li.className = 'track reveal';
    li.innerHTML =
      '<span class="tr-num">' + String(i + 1).padStart(2, '0') + '</span>' +
      '<img class="tr-cover" src="media/works/' + t.slug + '.webp" alt="" loading="lazy" width="64" height="64">' +
      '<div><h3 class="tr-title">' + t.title + '</h3><span class="tr-mood">' + t.mood + '</span></div>' +
      '<div class="tr-wave" aria-hidden="true">' + (peaks.length ? peaks : Array(96).fill(0.15)).map((p) => '<i style="height:' + Math.max(8, p * 100) + '%"></i>').join('') + '</div>' +
      '<span class="tr-dur">' + t.year + '</span>' +
      '<button class="tr-play" type="button" aria-label="Play ' + t.title + '">' +
      '<svg viewBox="0 0 24 24" class="ic-play" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>' +
      '<svg viewBox="0 0 24 24" class="ic-pause" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg></button>';
    li.addEventListener('click', (e) => {
      const wave = e.target.closest('.tr-wave');
      if (wave && current && current.kind === 'track' && current.i === i && audio.duration) {
        const r = wave.getBoundingClientRect();
        audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
        if (audio.paused) audio.play();
        return;
      }
      play({ kind: 'track', i });
    });
    list.appendChild(li);
  });
  const rows = $$('.track', list);

  function play(next) {
    const same = current && current.kind === next.kind && current.i === next.i;
    if (same) { audio.paused ? audio.play() : audio.pause(); return; }
    current = next;
    if (next.kind === 'reel') {
      audio.src = 'media/reel.mp3';
      $('[data-pl-cover]').src = 'media/img/doodle.svg';
      $('[data-pl-title]').textContent = 'Showreel';
      $('[data-pl-sub]').textContent = 'Songqi · background theme';
    } else {
      const t = TRACKS[next.i];
      audio.src = 'media/works/' + t.slug + '.mp3';
      $('[data-pl-cover]').src = 'media/works/' + t.slug + '.webp';
      $('[data-pl-title]').textContent = t.title;
      $('[data-pl-sub]').textContent = t.role + ' · ' + t.year;
    }
    player.hidden = false;
    audio.play().catch(() => {});
    sync();
  }

  function sync() {
    const playing = !audio.paused;
    rows.forEach((r, n) => {
      const on = current && current.kind === 'track' && current.i === n;
      r.dataset.active = on ? 'true' : 'false';
      r.dataset.playing = on && playing ? 'true' : 'false';
      if (!on) $$('.tr-wave i.on', r).forEach((b) => b.classList.remove('on'));
    });
    reelBtn.dataset.playing = current && current.kind === 'reel' && playing ? 'true' : 'false';
    $('[data-reel-label]').textContent = reelBtn.dataset.playing === 'true' ? 'Pause the reel' : 'Play the reel';
    player.dataset.playing = playing ? 'true' : 'false';
    $('[data-pl-toggle]').setAttribute('aria-label', playing ? 'Pause' : 'Play');
  }

  function progress() {
    const d = audio.duration || 0, p = d ? audio.currentTime / d : 0;
    plFill.style.width = (p * 100) + '%';
    plBar.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    $('[data-pl-time]').textContent = clock(audio.currentTime) + ' / ' + clock(d);
    if (current && current.kind === 'track') {
      const bars = $$('.tr-wave i', rows[current.i]);
      const k = Math.floor(p * bars.length);
      bars.forEach((b, n) => b.classList.toggle('on', n < k));
    }
  }

  ['play', 'pause'].forEach((ev) => audio.addEventListener(ev, sync));
  audio.addEventListener('timeupdate', progress);
  audio.addEventListener('loadedmetadata', progress);
  audio.addEventListener('ended', () => {
    if (current && current.kind === 'track' && current.i < TRACKS.length - 1) play({ kind: 'track', i: current.i + 1 });
    else sync();
  });

  reelBtn.addEventListener('click', () => play({ kind: 'reel', i: 0 }));
  $('[data-pl-toggle]').addEventListener('click', () => { audio.paused ? audio.play() : audio.pause(); });
  $('[data-pl-close]').addEventListener('click', () => { audio.pause(); player.hidden = true; current = null; sync(); });
  const seek = (x) => { const r = plBar.getBoundingClientRect(); if (audio.duration) audio.currentTime = Math.min(1, Math.max(0, (x - r.left) / r.width)) * audio.duration; };
  plBar.addEventListener('click', (e) => seek(e.clientX));
  plBar.addEventListener('keydown', (e) => {
    if (!audio.duration) return;
    if (e.key === 'ArrowRight') audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);
    if (e.key === 'ArrowLeft') audio.currentTime = Math.max(0, audio.currentTime - 5);
  });
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && current && !e.target.closest('input, textarea, button, a, [role="slider"]')) {
      e.preventDefault(); audio.paused ? audio.play() : audio.pause();
    }
  });

  /* ---------------- guestbook (original contact) ---------------- */
  const gbSheet = $('[data-gb-sheet]');
  const gbScrim = $('[data-gb-scrim]');
  const gbBook = $('[data-gb-open]');
  const gbOpen = (v) => {
    gbSheet.dataset.open = gbScrim.dataset.open = v ? 'true' : 'false';
    if (v) { $('[data-gb-thanks]').dataset.on = 'false'; setTimeout(() => gbSheet.querySelector('textarea').focus(), 350); }
  };
  $('[data-gb-date]').textContent = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  gbBook.addEventListener('click', () => gbOpen(true));
  gbScrim.addEventListener('click', () => gbOpen(false));
  $('[data-gb-cancel]').addEventListener('click', () => gbOpen(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && gbSheet.dataset.open === 'true') gbOpen(false); });
  gbSheet.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(gbSheet);
    const name = String(f.get('name') || '').trim() || 'a visitor';
    const email = String(f.get('email') || '').trim();
    const body = String(f.get('msg') || '').trim() + '\n\nFrom: ' + name + (email ? ' <' + email + '>' : '');
    location.href = 'mailto:hello@songqi.studio?subject=' + encodeURIComponent('Guestbook entry from ' + name) + '&body=' + encodeURIComponent(body);
    gbSheet.reset();
    gbOpen(false);
    $('[data-gb-thanks]').dataset.on = 'true';
    gbBook.dataset.flip = 'true';
    setTimeout(() => { gbBook.dataset.flip = 'false'; }, 1000);
  });

  /* ---------------- skills: tap to flip (hover flips on desktop via CSS) ---------------- */
  $$('.flip').forEach((f) => f.querySelector('.flip-in').addEventListener('click', () => {
    const on = f.dataset.flipped !== 'true';
    f.dataset.flipped = on ? 'true' : 'false';
    f.querySelector('.flip-in').setAttribute('aria-label', f.querySelector('.flip-front b').textContent + (on ? ': show front' : ': show details'));
  }));

  /* ---------------- experience list (original behaviour) ---------------- */
  const exItems = $$('[data-ex] .ex-item');
  const exSelect = (i) => exItems.forEach((it, n) => it.dataset.sel = n === i ? 'true' : 'false');
  exItems.forEach((it, i) => {
    it.style.transitionDelay = (i * 55) + 'ms';
    it.addEventListener('pointerenter', () => exSelect(i));
  });
  $('[data-ex]').addEventListener('pointerleave', () => exSelect(-1));
  if (reduced || !('IntersectionObserver' in window)) exItems.forEach((it) => it.dataset.in = 'true');
  else {
    const exIO = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) en.target.dataset.in = 'true'; }), { threshold: 0.3 });
    exItems.forEach((it) => exIO.observe(it));
  }

  /* ---------------- about: draw the coloured marks once the paper is in view ---------------- */
  const marks = $('[data-marks]');
  $$('.mk path', marks).forEach((p, i) => { p.style.transitionDelay = (0.4 + i * 0.45) + 's'; });
  if (reduced || !('IntersectionObserver' in window)) marks.classList.add('drawn');
  else {
    const mIO = new IntersectionObserver(([en]) => { if (en.isIntersecting) { marks.classList.add('drawn'); mIO.disconnect(); } }, { threshold: 0.35 });
    mIO.observe(marks);
  }

  /* ---------------- studio buddy ---------------- */
  const pet = $('[data-pet]');
  const say = $('[data-pet-say]');
  const qs = $('[data-pet-qs]');
  PET_QA.forEach(([q, a]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = q;
    b.addEventListener('click', () => { say.textContent = a; });
    qs.appendChild(b);
  });
  const setOpen = (v) => { pet.dataset.open = v ? 'true' : 'false'; if (!v) say.textContent = PET_GREETING; };
  setOpen(false);
  $('[data-pet-btn]').addEventListener('click', () => setOpen(pet.dataset.open !== 'true'));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  document.addEventListener('pointerdown', (e) => { if (!pet.contains(e.target)) setOpen(false); });

  /* ---------------- reveal on scroll ---------------- */
  $$('.sec-head, .ex-head, .learn-item, .proj, .paper, .flip, .gb > :not(.gb-thanks), .hero-facts li').forEach((el) => el.classList.add('reveal'));
  if (reduced || !('IntersectionObserver' in window)) {
    $$('.reveal').forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach((el) => io.observe(el));
  }

  /* ---------------- liquid aura: the colour blobs flow with the scroll ---------------- */
  (() => {
    const blobs = Array.from(document.querySelectorAll('.aura i'));
    if (!blobs.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // each blob follows its own slow, looping path through the page as you scroll
    const paths = [
      { ax: 22, ay: 18, fx: 1.0, fy: 1.3, p: 0.0 },
      { ax: 26, ay: 16, fx: 0.8, fy: 1.1, p: 1.9 },
      { ax: 20, ay: 22, fx: 1.2, fy: 0.9, p: 3.6 },
      { ax: 18, ay: 20, fx: 1.4, fy: 1.2, p: 5.1 },
    ];
    let cur = scrollY, vel = 0, raf = 0;
    const frame = () => {
      const target = scrollY;
      const prev = cur;
      cur += (target - cur) * 0.06;              // lag behind the page, like water catching up
      vel += ((cur - prev) - vel) * 0.12;        // smoothed speed
      const t = cur / innerHeight;               // one unit per screen scrolled
      const stretch = Math.min(Math.abs(vel) / 40, 0.35);
      blobs.forEach((b, i) => {
        const q = paths[i % paths.length];
        const x = Math.sin(t * q.fx + q.p) * q.ax;
        const y = Math.cos(t * q.fy + q.p) * q.ay - Math.max(-30, Math.min(30, vel)) * 0.2;
        b.style.translate = `${x.toFixed(2)}vw ${y.toFixed(2)}vh`;
        b.style.scale = `${(1 - stretch * 0.4).toFixed(3)} ${(1 + stretch).toFixed(3)}`;
        b.style.rotate = `${(Math.sin(t * 0.7 + q.p) * 25).toFixed(1)}deg`;
      });
      raf = (Math.abs(target - cur) > 0.5 || Math.abs(vel) > 0.05) ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', kick);
    frame();
  })();

  /* ---------------- lake: the pointer leaves ripples on the colour field ---------------- */
  (() => {
    const cv = document.querySelector('[data-lake]');
    if (!cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = cv.getContext('2d');
    const CELL = 7;                     // one simulation cell per 7 screen pixels
    let w = 0, h = 0, a, b, img, raf = 0, idle = 0;
    const size = () => {
      w = Math.ceil(innerWidth / CELL) + 2; h = Math.ceil(innerHeight / CELL) + 2;
      cv.width = w; cv.height = h;
      a = new Float32Array(w * h); b = new Float32Array(w * h);
      img = ctx.createImageData(w, h);
    };
    const cssVar = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim().split(',').map(Number);
    let hi = cssVar('--ripple-hi'), lo = cssVar('--ripple-lo');
    const drop = (px, py, r, force) => {
      const cx = px / CELL | 0, cy = py / CELL | 0;
      for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
        const d = x * x + y * y; if (d > r * r) continue;
        const X = cx + x, Y = cy + y; if (X < 1 || Y < 1 || X >= w - 1 || Y >= h - 1) continue;
        a[Y * w + X] += force * (1 - d / (r * r + 1));
      }
      idle = 0; if (!raf) raf = requestAnimationFrame(step);
    };
    const step = () => {
      let energy = 0;
      for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        let v = (a[i - 1] + a[i + 1] + a[i - w] + a[i + w]) / 2 - b[i];
        v *= 0.975;                     // damping: rings fade out like on still water
        b[i] = v; energy += v < 0 ? -v : v;
      }
      const t = a; a = b; b = t;
      const d = img.data;
      for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
        const i = y * w + x, o = i * 4;
        const s = (a[i - 1] - a[i + 1]) + (a[i - w] - a[i + w]);  // slope facing the light
        const c = s > 0 ? hi : lo, k = Math.min(Math.abs(s) * (s > 0 ? 20 : 12), 200);
        d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = k;
      }
      ctx.putImageData(img, 0, 0);
      idle = energy < 0.5 ? idle + 1 : 0;
      raf = idle > 30 ? (ctx.clearRect(0, 0, w, h), 0) : requestAnimationFrame(step);
    };
    size();
    addEventListener('resize', size);
    let lx = -1, ly = -1;
    addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const dist = Math.hypot(e.clientX - lx, e.clientY - ly);
      if (dist < 6) return;             // only stir the water when the hand actually moves
      lx = e.clientX; ly = e.clientY;
      drop(e.clientX, e.clientY, 2, Math.min(dist / 6, 6));
    }, { passive: true });
    addEventListener('pointerdown', (e) => drop(e.clientX, e.clientY, 4, 14), { passive: true });
    new MutationObserver(() => { hi = cssVar('--ripple-hi'); lo = cssVar('--ripple-lo'); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  })();

  $('[data-year]').textContent = new Date().getFullYear();
})();
