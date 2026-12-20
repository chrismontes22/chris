(() => {
  'use strict';

  window.Portfolio = window.Portfolio || {};

  const STORAGE_KEY = 'cm_portfolio_intro_seen_at';
  const TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
  const DURATION_MS = 3400;

  const overlay = document.getElementById('intro-overlay');
  const canvas = document.getElementById('intro-canvas');
  const skipBtn = document.getElementById('intro-skip-btn');
  const replayBtn = document.getElementById('replay-intro-btn');
  const replayTooltip = document.getElementById('replay-tooltip');
  const progressFill = document.getElementById('intro-progress-fill');
  const statusSub = document.getElementById('intro-status-sub');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas ? canvas.getContext('2d') : null;

  let isRunning = false;
  let rafId = null;
  let timers = [];
  let startTime = 0;
  let width = 0;
  let height = 0;

  function readLastSeen() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const num = Number(raw);
      return Number.isFinite(num) && num > 0 ? num : null;
    } catch {
      return null;
    }
  }

  function writeLastSeen(ts) {
    try {
      window.localStorage.setItem(STORAGE_KEY, String(ts));
    } catch {
      // Ignore storage errors cleanly
    }
  }

  function shouldAutoPlay() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('intro') === '1') return true;
    const lastSeen = readLastSeen();
    if (!lastSeen) return true;
    return Date.now() - lastSeen >= TTL_MS;
  }

  function updateReplayTooltip() {
    if (!replayTooltip) return;
    const lastSeen = readLastSeen();
    if (!lastSeen) {
      replayTooltip.textContent = '24h intro gated · Click to replay';
      return;
    }
    const elapsed = Date.now() - lastSeen;
    const remainingMs = Math.max(0, TTL_MS - elapsed);
    const remainingHours = Math.ceil(remainingMs / (60 * 60 * 1000));
    replayTooltip.textContent =
      remainingHours > 0
        ? `Auto-plays again in ~${remainingHours}h · Click to replay`
        : 'Ready for 24h auto-play · Click to replay';
  }

  function clearTimers() {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function setupCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function renderSilkCanvas(elapsed) {
    if (!canvas || !ctx) return;
    const t = Math.min(1, elapsed / DURATION_MS);
    const phase = elapsed * 0.0014;

    ctx.clearRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;
    const maxR = Math.min(width, height) * 0.44;
    for (let i = 0; i < 3; i += 1) {
      const r = maxR * (0.48 + i * 0.22);
      ctx.strokeStyle =
        i === 1 ? 'rgba(166, 110, 20, 0.11)' : 'rgba(157, 38, 69, 0.10)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(
        cx,
        cy,
        r,
        r * 0.56,
        (i - 1) * 0.22 + phase * 0.08,
        0,
        Math.PI * 2
      );
      ctx.stroke();
    }

    const ribbons = [
      { color: 'rgba(157, 38, 69, 0.19)', amp: 34, freq: 0.0038, speed: 1.1, yOff: -height * 0.22 },
      { color: 'rgba(166, 110, 20, 0.16)', amp: 42, freq: 0.0032, speed: 0.85, yOff: height * 0.24 },
      { color: 'rgba(22, 94, 99, 0.15)', amp: 26, freq: 0.0046, speed: 1.35, yOff: height * 0.18 },
    ];

    ribbons.forEach((rb) => {
      ctx.strokeStyle = rb.color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 18) {
        const y =
          cy +
          rb.yOff +
          Math.sin(x * rb.freq + phase * rb.speed) * rb.amp +
          Math.cos(x * rb.freq * 0.5 - phase * 0.7) * (rb.amp * 0.45);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });

    if (progressFill) {
      progressFill.style.width = `${Math.round(t * 100)}%`;
    }
  }

  function notifyIntroDone() {
    window.Portfolio.introFinished = true;
    window.dispatchEvent(new CustomEvent('portfolio:intro-done'));
  }

  function applyExitTargetCoords() {
    if (!overlay) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let targetX = 84;
    let targetY = vh - 36;

    if (replayBtn) {
      const rect = replayBtn.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        targetX = rect.left + rect.width / 2;
        targetY = rect.top + rect.height / 2;
      }
    }

    const dx = targetX - vw / 2;
    const dy = targetY - vh / 2;
    const startR = Math.ceil(
      Math.hypot(Math.max(targetX, vw - targetX), Math.max(targetY, vh - targetY)) + 16
    );

    overlay.style.setProperty('--intro-exit-x', `${targetX.toFixed(1)}px`);
    overlay.style.setProperty('--intro-exit-y', `${targetY.toFixed(1)}px`);
    overlay.style.setProperty('--intro-dx', `${dx.toFixed(1)}px`);
    overlay.style.setProperty('--intro-dy', `${dy.toFixed(1)}px`);
    overlay.style.setProperty('--intro-start-r', `${startR}px`);
  }

  function triggerReplayCatch() {
    if (!replayBtn || prefersReducedMotion) return;
    replayBtn.classList.remove('is-catching');
    void replayBtn.offsetWidth;
    replayBtn.classList.add('is-catching');
    const clearTimer = window.setTimeout(() => {
      replayBtn.classList.remove('is-catching');
    }, 680);
    timers.push(clearTimer);
  }

  function finishIntro() {
    if (!overlay) return;
    isRunning = false;
    clearTimers();
    writeLastSeen(Date.now());
    updateReplayTooltip();
    applyExitTargetCoords();

    document.documentElement.classList.remove('intro-pending');
    overlay.classList.remove('is-active');
    overlay.classList.add('is-exiting');

    if (!prefersReducedMotion) {
      timers.push(window.setTimeout(triggerReplayCatch, 700));
    }

    const exitTimer = window.setTimeout(() => {
      overlay.classList.remove('is-exiting', 'phase-1', 'phase-2', 'phase-3');
      overlay.setAttribute('aria-hidden', 'true');
      document.documentElement.classList.remove('intro-locked');
      if (progressFill) progressFill.style.width = '0%';
      notifyIntroDone();
    }, prefersReducedMotion ? 40 : 880);
    timers.push(exitTimer);
  }

  function playIntro() {
    if (!overlay) return;
    clearTimers();
    isRunning = true;
    window.Portfolio.introFinished = false;

    if (replayBtn) replayBtn.classList.remove('is-catching');
    document.documentElement.classList.add('intro-locked');
    overlay.setAttribute('aria-hidden', 'false');
    overlay.classList.remove('is-exiting', 'phase-1', 'phase-2', 'phase-3');
    overlay.classList.add('is-active');

    setupCanvas();

    if (prefersReducedMotion) {
      overlay.classList.add('phase-1', 'phase-2', 'phase-3');
      if (statusSub) statusSub.textContent = 'SYSTEMS READY';
      if (progressFill) progressFill.style.width = '100%';
      renderSilkCanvas(DURATION_MS);
      timers.push(window.setTimeout(finishIntro, 900));
      return;
    }

    startTime = performance.now();

    overlay.classList.add('phase-1');
    if (statusSub) statusSub.textContent = 'INITIALIZING AI PORTFOLIO';

    timers.push(
      window.setTimeout(() => {
        if (!isRunning) return;
        overlay.classList.add('phase-2');
        if (statusSub) statusSub.textContent = '6 LIVE PRODUCTION DEPLOYMENTS';
      }, 480)
    );

    timers.push(
      window.setTimeout(() => {
        if (!isRunning) return;
        overlay.classList.add('phase-3');
        if (statusSub) statusSub.textContent = 'ENTERING WORKSPACE';
      }, 1350)
    );

    timers.push(
      window.setTimeout(() => {
        if (isRunning) finishIntro();
      }, DURATION_MS)
    );

    function loop(now) {
      if (!isRunning) return;
      renderSilkCanvas(now - startTime);
      rafId = window.requestAnimationFrame(loop);
    }
    rafId = window.requestAnimationFrame(loop);
  }

  function skipIntro() {
    if (!isRunning) return;
    finishIntro();
  }

  if (skipBtn) skipBtn.addEventListener('click', skipIntro);
  if (replayBtn) replayBtn.addEventListener('click', () => playIntro());

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isRunning) {
      e.preventDefault();
      skipIntro();
    }
  });

  window.addEventListener('resize', () => {
    if (isRunning) setupCanvas();
  });

  updateReplayTooltip();
  if (shouldAutoPlay()) {
    playIntro();
  } else {
    document.documentElement.classList.remove('intro-pending', 'intro-locked');
    if (overlay) overlay.setAttribute('aria-hidden', 'true');
    window.Portfolio.introFinished = true;
    window.setTimeout(notifyIntroDone, 0);
  }

  window.Portfolio.Intro = {
    play: playIntro,
    skip: skipIntro,
  };
})();
