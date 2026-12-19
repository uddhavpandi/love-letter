/* ==========================================================================
   FOR YOUR EYES ONLY — interactions
   ========================================================================== */

(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ======================================================================
     PHOTOS
     ====================================================================== */
  function photoPath(cat, index) {
    return `assets/photos/${cat}/${cat}-${String(index).padStart(2, '0')}.jpg`;
  }

  function fillPhotoContainers() {
    $$('[data-photos]').forEach((box) => {
      const cat = box.dataset.photos;
      const total = PHOTO_COUNTS[cat] || 0;
      const count = Math.min(parseInt(box.dataset.count || total, 10), total);
      const start = parseInt(box.dataset.start || 0, 10); // 0-based offset
      const eager = box.classList.contains('gate-collage') || box.classList.contains('hero-collage') || box.classList.contains('finale-photo');

      for (let i = 1; i <= count; i++) {
        const idx = start + i;
        if (idx < 1 || idx > total) continue;
        const img = document.createElement('img');
        img.src = photoPath(cat, idx);
        img.alt = `${cat} memory ${idx}`;
        img.loading = eager && i <= 4 ? 'eager' : 'lazy';
        img.decoding = 'async';
        img.addEventListener('click', () => openLightbox(box, box.querySelectorAll('img'), i - 1));
        box.appendChild(img);
      }
    });
  }

  /* ======================================================================
     TOAST + CONFETTI
     ====================================================================== */
  let toastTimer;
  function toast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  function confetti(amount = 70) {
    const box = $('#confetti');
    const colors = ['#ff3e8f', '#ffd76a', '#8b5cf6', '#7ef0c7', '#fff6e9'];
    for (let i = 0; i < amount; i++) {
      const bit = document.createElement('i');
      bit.style.left = Math.random() * 100 + 'vw';
      bit.style.background = colors[i % colors.length];
      bit.style.animationDuration = 2 + Math.random() * 2.4 + 's';
      bit.style.animationDelay = Math.random() * 0.5 + 's';
      bit.style.transform = `rotate(${Math.random() * 360}deg)`;
      box.appendChild(bit);
      setTimeout(() => bit.remove(), 5200);
    }
  }

  /* ======================================================================
     AUDIO — one crossfading player, soundtracked by the chapter
     ====================================================================== */
  const audioEls = [$('#audio-a'), $('#audio-b')];
  let activeEl = 0;
  let currentTrack = null;
  let muted = false;
  let blocked = false;

  function fade(el, from, to, ms, done) {
    const steps = 18;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      el.volume = Math.max(0, Math.min(1, from + (to - from) * (step / steps)));
      if (step >= steps) {
        clearInterval(timer);
        if (done) done();
      }
    }, ms / steps);
  }

  function updateTrackUI(key) {
    const track = TRACKS[key];
    if (!track) return;
    $('#music-title').textContent = track.title;
    $$('.track-list span').forEach((s) => s.classList.toggle('active', s.dataset.track === key));
  }

  function playTrack(key, force = false) {
    if (!TRACKS[key] || (!force && key === currentTrack)) return;
    currentTrack = key;
    updateTrackUI(key);

    const swap = () => {
      const next = 1 - activeEl;
      const incoming = audioEls[next];
      const outgoing = audioEls[activeEl];
      incoming.src = TRACKS[key].file;
      incoming.volume = 0;
      incoming.play().then(() => {
        blocked = false;
        $('#eq').classList.remove('paused');
        fade(incoming, 0, muted ? 0 : 1, 750);
        if (outgoing !== incoming && !outgoing.paused) {
          fade(outgoing, outgoing.volume, 0, 550, () => outgoing.pause());
        }
        activeEl = next;
      }).catch(() => {
        blocked = true;
        $('#eq').classList.add('paused');
        toast('Tap the 🎵 button to turn the music on 👆');
      });
    };

    if (force) swap();
    else fade(audioEls[activeEl], audioEls[activeEl].volume, 0, 420, swap);
  }

  function initMusicControls() {
    const bar = $('#music-bar');
    const toggle = $('#music-toggle');
    const panel = $('#music-panel');

    toggle.addEventListener('click', () => {
      if (blocked) {
        audioEls[activeEl].play().then(() => {
          blocked = false;
          $('#eq').classList.remove('paused');
          toggle.classList.remove('off');
          fade(audioEls[activeEl], audioEls[activeEl].volume, muted ? 0 : 1, 400);
        }).catch(() => toast('Still stuck — try tapping again 🙈'));
        return;
      }
      muted = !muted;
      toggle.classList.toggle('off', muted);
      $('#eq').classList.toggle('paused', muted);
      fade(audioEls[activeEl], audioEls[activeEl].volume, muted ? 0 : 1, 350);
    });

    $('#music-expand').addEventListener('click', () => panel.classList.toggle('show'));
    bar.classList.add('show');
  }

  /* ======================================================================
     THE PASSWORD GATE
     ====================================================================== */
  let code = '';

  function gateUpdate() {
    $$('#lock-dots span').forEach((dot, i) => dot.classList.toggle('filled', i < code.length));
  }

  function gateError() {
    const dots = $('#lock-dots');
    const err = $('#gate-error');
    dots.classList.remove('error');
    void dots.offsetWidth;
    dots.classList.add('error');
    err.textContent = ["That's not it. Try again, detective. 👀", 'Wrong key. She would be disappointed. 😌', 'Nope. Think DD / MM. 💡'][Math.floor(Math.random() * 3)];
    err.classList.add('show');
    code = '';
    gateUpdate();
    setTimeout(() => err.classList.remove('show'), 2600);
  }

  async function unlock() {
    if (code !== PASSCODE) { gateError(); return; }

    // The password tap counts as a user gesture — music can start right here.
    playTrack('fantastic-baby', true);
    toast('Welcome in. Try not to swoon. 😌');

    $('#gate').classList.add('unlocking');
    await sleep(780);
    $('#gate').classList.add('hidden');

    const story = $('#story');
    story.classList.remove('hidden');
    story.setAttribute('aria-hidden', 'false');
    window.scrollTo(0, 0);

    $('#chapter-rail').classList.add('show');
    initMusicControls();
    startObservers();
    await sleep(180);
    $$('#top .reveal').forEach((el) => el.classList.add('in'));
  }

  function initGate() {
    $('#keypad').addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const key = btn.dataset.key;
      if (key === 'clear') { code = ''; }
      else if (key === 'back') { code = code.slice(0, -1); }
      else if (/^\d$/.test(key) && code.length < 4) { code += key; }
      gateUpdate();
      if (code.length === 4) unlock();
    });

    document.addEventListener('keydown', (e) => {
      if ($('#gate').classList.contains('hidden')) return;
      if (/^\d$/.test(e.key) && code.length < 4) {
        code += e.key;
        gateUpdate();
        if (code.length === 4) unlock();
      } else if (e.key === 'Backspace') {
        code = code.slice(0, -1);
        gateUpdate();
      } else if (e.key === 'Enter') {
        unlock();
      }
    });
  }

  /* ======================================================================
     GAMES
     ====================================================================== */
  function gameHeader(cfg) {
    return `<p class="mono-label">MINI GAME · UNLOCK THE CHAPTER</p>
            <h3 class="game-title">${cfg.title}</h3>
            <p class="game-sub">${cfg.sub}</p>`;
  }

  function finishGame(game, cfg, slot, buttonLabel = 'Read my heart ↓') {
    const chapter = slot.closest('.chapter');
    game.innerHTML = `<div class="game-done">
        <span class="big-emoji">${cfg.emoji || '💖'}</span>
        <h4>UNLOCKED!</h4>
        <p>${cfg.success || 'You did it. Now read what I could never say out loud.'}</p>
        <button class="btn-primary">${buttonLabel}</button>
      </div>`;

    $('.btn-primary', game).addEventListener('click', () => {
      const body = chapter.querySelector('.chapter-body');
      if (body) {
        body.classList.remove('locked');
        body.classList.add('unlocked');
        $$('.reveal', body).forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 90));
        confetti(55);
        setTimeout(() => body.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
      } else {
        game.scrollIntoView({ behavior: 'smooth', block: 'center' });
        confetti(55);
      }
    });
  }

  function buildQuiz(game, cfg, slot) {
    const solved = new Set();
    const total = cfg.questions.length;
    game.innerHTML = gameHeader(cfg) + cfg.questions.map((item, qi) => `
      <div class="question" data-q="${qi}">
        <span class="question-no">QUESTION ${qi + 1} / ${total}</span>
        <h4>${item.q}</h4>
        <div class="options">
          ${item.options.map((opt, oi) => `<button class="option" data-o="${oi}">${String.fromCharCode(65 + oi)}. ${opt}</button>`).join('')}
        </div>
      </div>`).join('') + `<p class="game-feedback"></p>`;

    const feedback = $('.game-feedback', game);
    const praise = ['Yes! 😌', 'Correct. Obviously.', 'You remember! 💗', 'Nailed it. ✨'];

    $$('.option', game).forEach((btn) => {
      btn.addEventListener('click', () => {
        const wrap = btn.closest('.question');
        const qi = parseInt(wrap.dataset.q, 10);
        const oi = parseInt(btn.dataset.o, 10);
        if (solved.has(qi)) return;

        if (oi === cfg.questions[qi].answer) {
          solved.add(qi);
          $$('.option', wrap).forEach((b) => {
            b.disabled = true;
            if (parseInt(b.dataset.o, 10) === oi) b.classList.add('correct');
          });
          feedback.textContent = solved.size === total ? 'All correct! 🎉' : praise[solved.size % praise.length];
          if (solved.size === total) setTimeout(() => finishGame(game, cfg, slot), 620);
        } else {
          btn.classList.add('wrong');
          feedback.textContent = 'Nope. Try again, diva. 😌';
          setTimeout(() => btn.classList.remove('wrong'), 520);
        }
      });
    });
  }

  function buildTimeline(game, cfg, slot) {
    let picked = [];
    game.innerHTML = gameHeader(cfg) + `
      <p class="timeline-prompt">${cfg.sub}</p>
      <div class="timeline-slots">${cfg.items.map((_, i) => `<div class="timeline-slot" data-slot="${i}">${i + 1}</div>`).join('')}</div>
      <div class="timeline-choices">${cfg.items.map((it, i) => `<button class="timeline-choice" data-i="${i}">${it.label}</button>`).join('')}</div>
      <p class="game-feedback"></p>`;

    const feedback = $('.game-feedback', game);
    const expected = cfg.items.map((it) => it.label);

    $$('.timeline-choice', game).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('used')) return;
        btn.classList.add('used');
        const i = picked.length;
        picked.push(btn.textContent.trim());
        const slotEl = $(`.timeline-slot[data-slot="${i}"]`, game);
        slotEl.textContent = picked[i];
        slotEl.classList.add('filled');

        if (picked.length === expected.length) {
          if (picked.every((v, k) => v === expected[k])) {
            feedback.textContent = 'Perfect memory. 🥹';
            setTimeout(() => finishGame(game, cfg, slot), 500);
          } else {
            feedback.textContent = 'Not quite — one moment out of order. Resetting… ↺';
            setTimeout(() => {
              picked = [];
              $$('.timeline-choice', game).forEach((b) => b.classList.remove('used'));
              $$('.timeline-slot', game).forEach((s) => { s.textContent = s.dataset.slot * 1 + 1; s.classList.remove('filled'); });
              feedback.textContent = 'Try again. You know this. 👀';
            }, 1100);
          }
        }
      });
    });
  }

  function buildForgive(game, cfg, slot) {
    game.innerHTML = gameHeader(cfg) + `
      <div class="forgive-stage">
        <p class="forgive-question">Do you forgive me?<small>be honest… or try to be 😈</small></p>
        <button class="btn-yes">YES</button>
        <button class="btn-no">NO</button>
      </div>
      <p class="forgive-counter"></p>`;

    const stage = $('.forgive-stage', game);
    const no = $('.btn-no', game);
    const yes = $('.btn-yes', game);
    const counter = $('.forgive-counter', game);
    let escapes = 0;
    let lastFlee = 0;

    const lines = [
      'The No button just ran away. 👀',
      'It is getting nervous.',
      'No is officially a myth in this relationship.',
      'Stop hunting it. Just click Yes. 😌',
      'That button has trust issues.'
    ];

    function flee() {
      const now = Date.now();
      if (now - lastFlee < 140) return;
      lastFlee = now;
      const box = stage.getBoundingClientRect();
      const w = no.offsetWidth;
      const h = no.offsetHeight;
      const x = 8 + Math.random() * Math.max(10, box.width - w - 20);
      const y = 34 + Math.random() * Math.max(10, box.height - h - 58);
      no.style.left = x + 'px';
      no.style.top = y + 'px';
      no.style.right = 'auto';
      no.style.bottom = 'auto';
      escapes++;
      counter.textContent = lines[Math.min(escapes - 1, lines.length - 1)];
    }

    ['mouseenter', 'mouseover', 'pointerenter', 'focus', 'touchstart'].forEach((evt) => {
      no.addEventListener(evt, (e) => { if (evt === 'touchstart') e.preventDefault(); flee(); });
    });
    no.addEventListener('pointerdown', (e) => { e.preventDefault(); flee(); });
    no.addEventListener('click', (e) => { e.preventDefault(); flee(); });

    stage.addEventListener('mousemove', (e) => {
      const r = no.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      if (Math.hypot(e.clientX - cx, e.clientY - cy) < 95) flee();
    });

    yes.addEventListener('click', () => {
      finishGame(game, { emoji: '🥹💖', success: 'She said yes. I am going to be annoying about this forever.' }, slot, 'Read my letter ↓');
      confetti(100);
    });
  }

  function buildCling(game, cfg, slot) {
    game.innerHTML = gameHeader(cfg) + `
      <div class="cling-meter">
        <span class="cling-emoji">🧷</span>
        <div class="cling-track"><div class="cling-fill" style="width:8%"></div></div>
        <p class="cling-label">${cfg.messages[0]}</p>
        <button class="btn-primary">Annoy me more 😈</button>
      </div>`;

    const fill = $('.cling-fill', game);
    const label = $('.cling-label', game);
    const emoji = $('.cling-emoji', game);
    const btn = $('.btn-primary', game);
    const faces = ['🧷', '🫣', '😈', '💅', '🥵', '🫠', '💖'];
    let step = 0;

    btn.addEventListener('click', () => {
      step = Math.min(step + 1, cfg.messages.length - 1);
      const widths = [8, 24, 41, 58, 74, 91, 100];
      fill.style.width = widths[step] + '%';
      label.textContent = cfg.messages[step];
      emoji.textContent = faces[step];
      btn.textContent = step === cfg.messages.length - 1 ? 'Fine. I am yours. 💖' : 'Annoy me more 😈';
      if (step === cfg.messages.length - 1) {
        btn.disabled = true;
        setTimeout(() => finishGame(game, { emoji: '💖🧷', success: 'Attachment level: permanent. Annoyance level: forever.' }, slot, 'Read the letter ↓'), 500);
        confetti(90);
      }
    });
  }

  function initGames() {
    $$('.game-slot').forEach((slot) => {
      const cfg = GAMES[slot.dataset.game];
      if (!cfg) return;
      const game = document.createElement('div');
      game.className = 'game';
      slot.appendChild(game);

      if (cfg.type === 'quiz') buildQuiz(game, cfg, slot);
      else if (cfg.type === 'timeline') buildTimeline(game, cfg, slot);
      else if (cfg.type === 'forgive') buildForgive(game, cfg, slot);
      else if (cfg.type === 'cling') buildCling(game, cfg, slot);
    });
  }

  /* ======================================================================
     REVEALS, PROGRESS, CHAPTER TRACKING
     ====================================================================== */
  const RAIL_LABELS = {
    prologue: 'the lie', ch1: '16 sep', ch2: 'fire', ch3: 'chaos',
    ch4: 'the dates', ch5: 'sorry', ch6: 'dessert', ch7: 'forever', finale: 'fin'
  };

  function buildRail() {
    const rail = $('#chapter-rail');
    $$('.chapter').forEach((ch) => {
      const a = document.createElement('a');
      a.href = '#' + ch.id;
      a.dataset.label = RAIL_LABELS[ch.id] || 'chapter';
      a.textContent = ch.dataset.chapter || '✦';
      rail.appendChild(a);
    });
  }

  let observersStarted = false;
  function startObservers() {
    if (observersStarted) return;
    observersStarted = true;

    // fade-in reveals
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    $$('.reveal').forEach((el) => revealObs.observe(el));

    // chapter → soundtrack + rail highlight
    const chapterObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const ch = entry.target;
        const track = ch.id === 'top' ? 'fantastic-baby' : ch.dataset.track;
        if (track) playTrack(track);
        $$('#chapter-rail a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + ch.id));
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    $$('.chapter, #top').forEach((ch) => chapterObs.observe(ch));

    // progress bar
    window.addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      $('#progress-bar').style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
    }, { passive: true });
  }

  /* ======================================================================
     PHOTO VAULT + LIGHTBOX
     ====================================================================== */
  let lbList = [];
  let lbIndex = 0;

  function openLightbox(container, imgs, index) {
    lbList = Array.from(imgs);
    lbIndex = index;
    const lb = $('#lightbox');
    lb.classList.remove('hidden');
    lb.setAttribute('aria-hidden', 'false');
    showLightbox();
  }

  function showLightbox() {
    const img = lbList[lbIndex];
    if (!img) return;
    $('#lb-img').src = img.src;
    $('#lb-img').alt = img.alt;
    $('#lb-count').textContent = `${lbIndex + 1} / ${lbList.length} · ${img.alt.replace(' memory', '')}`;
  }

  function closeLightbox() {
    $('#lightbox').classList.add('hidden');
    $('#lightbox').setAttribute('aria-hidden', 'true');
  }

  function stepLightbox(delta) {
    lbIndex = (lbIndex + delta + lbList.length) % lbList.length;
    showLightbox();
  }

  function renderVault(cat) {
    const grid = $('#vault-grid');
    grid.innerHTML = '';
    const total = PHOTO_COUNTS[cat] || 0;
    for (let i = 1; i <= total; i++) {
      const img = document.createElement('img');
      img.src = photoPath(cat, i);
      img.alt = `${CAT_LABELS[cat]} ${i}`;
      img.loading = 'lazy';
      img.addEventListener('click', () => openLightbox(grid, grid.querySelectorAll('img'), i - 1));
      grid.appendChild(img);
    }
  }

  function initVault() {
    renderVault('cute');
    $$('#vault-tabs button').forEach((tab) => {
      tab.addEventListener('click', () => {
        $$('#vault-tabs button').forEach((b) => b.classList.remove('active'));
        tab.classList.add('active');
        renderVault(tab.dataset.cat);
      });
    });

    $('#lb-close').addEventListener('click', closeLightbox);
    $('#lb-prev').addEventListener('click', () => stepLightbox(-1));
    $('#lb-next').addEventListener('click', () => stepLightbox(1));
    $('#lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') closeLightbox(); });
    document.addEventListener('keydown', (e) => {
      if ($('#lightbox').classList.contains('hidden')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  /* ======================================================================
     BOOT
     ====================================================================== */
  fillPhotoContainers();
  initGate();
  initGames();
  initVault();
  buildRail();
})();
