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
  let isExiting = false;
  let rafId = null;
  let exitRafId = null;
  let timers = [];
  let startTime = 0;
  let width = 0;
  let height = 0;
  let dpr = 1;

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

  function isLightTheme() {
    return document.documentElement.dataset.theme !== 'dark';
  }

  function getIntroPalette() {
    if (isLightTheme()) {
      return {
        bg: '#eff2f8',
        bgStops: ['#ffffff', '#eff2f8', '#d8dfe9'],
        bgTransparent: 'rgba(239, 242, 248, 0)',
        glows: ['rgba(37, 99, 235, 0.11)', 'rgba(217, 119, 6, 0.08)', 'rgba(15, 118, 110, 0.10)'],
        ellipses: ['rgba(37, 99, 235, 0.10)', 'rgba(15, 118, 110, 0.11)'],
        ribbons: ['rgba(37, 99, 235, 0.18)', 'rgba(15, 118, 110, 0.15)', 'rgba(180, 83, 9, 0.13)'],
        jewelRgb: ['37, 99, 235', '15, 118, 110', '180, 83, 9', '15, 23, 42'],
        shardRgb: ['37, 99, 235', '15, 118, 110', '180, 83, 9', '15, 23, 42', '71, 85, 105'],
        tileShadow: 'rgba(15, 23, 42, 0.12)',
        strokeRgb: '37, 99, 235',
        shardStroke: 'rgba(255, 255, 255, 0.72)',
      };
    }

    return {
      bg: '#2a2d35',
      bgStops: ['#3c404a', '#2a2d35', '#17191e'],
      bgTransparent: 'rgba(42, 45, 53, 0)',
      glows: ['rgba(147, 197, 253, 0.10)', 'rgba(251, 191, 36, 0.07)', 'rgba(94, 234, 212, 0.09)'],
      ellipses: ['rgba(147, 197, 253, 0.12)', 'rgba(94, 234, 212, 0.12)'],
      ribbons: ['rgba(147, 197, 253, 0.22)', 'rgba(94, 234, 212, 0.18)', 'rgba(251, 191, 36, 0.14)'],
      jewelRgb: ['147, 197, 253', '94, 234, 212', '251, 191, 36', '186, 190, 198'],
      shardRgb: ['147, 197, 253', '94, 234, 212', '251, 191, 36', '244, 245, 248', '172, 176, 186'],
      tileShadow: 'rgba(0, 0, 0, 0.32)',
      strokeRgb: '147, 197, 253',
      shardStroke: 'rgba(255, 255, 255, 0.5)',
    };
  }

  function clearTimers() {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (exitRafId !== null) {
      window.cancelAnimationFrame(exitRafId);
      exitRafId = null;
    }
  }

  function setupCanvas() {
    if (!canvas || !ctx) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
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
    const palette = getIntroPalette();

    ctx.clearRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;
    const maxR = Math.min(width, height) * 0.44;
    for (let i = 0; i < 3; i += 1) {
      const r = maxR * (0.48 + i * 0.22);
      ctx.strokeStyle = i === 1 ? palette.ellipses[1] : palette.ellipses[0];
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
      { color: palette.ribbons[0], amp: 34, freq: 0.0038, speed: 1.1, yOff: -height * 0.22 },
      { color: palette.ribbons[1], amp: 42, freq: 0.0032, speed: 0.85, yOff: height * 0.24 },
      { color: palette.ribbons[2], amp: 26, freq: 0.0046, speed: 1.35, yOff: height * 0.18 },
    ];

    ribbons.forEach((rb) => {
      ctx.strokeStyle = rb.color;
      ctx.lineWidth = 1.5;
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

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function easeInCubic(t) {
    return t * t * t;
  }

  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function drawRoundedRectPath(c, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    c.beginPath();
    if (rad <= 0.1) {
      c.rect(x, y, w, h);
      return;
    }
    c.moveTo(x + rad, y);
    c.lineTo(x + w - rad, y);
    c.quadraticCurveTo(x + w, y, x + w, y + rad);
    c.lineTo(x + w, y + h - rad);
    c.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    c.lineTo(x + rad, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rad);
    c.lineTo(x, y + rad);
    c.quadraticCurveTo(x, y, x + rad, y);
    c.closePath();
  }

  function getExitTarget() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let x = 84;
    let y = vh - 36;

    if (replayBtn) {
      const rect = replayBtn.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }
    }

    return {
      x: Math.max(20, Math.min(vw - 20, x)),
      y: Math.max(20, Math.min(vh - 20, y)),
    };
  }

  function captureBackdropSnapshot(palette) {
    const off = document.createElement('canvas');
    off.width = Math.max(1, Math.floor(width * dpr));
    off.height = Math.max(1, Math.floor(height * dpr));
    const bCtx = off.getContext('2d');
    if (!bCtx) return null;

    bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const sweepGrad = bCtx.createLinearGradient(0, 0, width, height * 0.14);
    sweepGrad.addColorStop(0, palette.bgStops[0]);
    sweepGrad.addColorStop(0.47, palette.bgStops[1]);
    sweepGrad.addColorStop(1, palette.bgStops[2]);
    bCtx.fillStyle = sweepGrad;
    bCtx.fillRect(0, 0, width, height);

    const maxDim = Math.max(width, height);
    const glows = [
      { x: width * 0.22, y: height * 0.28, r: maxDim * 0.48, color: palette.glows[0] },
      { x: width * 0.78, y: height * 0.26, r: maxDim * 0.45, color: palette.glows[1] },
      { x: width * 0.52, y: height * 0.80, r: maxDim * 0.50, color: palette.glows[2] },
    ];
    glows.forEach((g) => {
      const grad = bCtx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r);
      grad.addColorStop(0, g.color);
      grad.addColorStop(1, palette.bgTransparent);
      bCtx.fillStyle = grad;
      bCtx.fillRect(0, 0, width, height);
    });

    if (canvas && canvas.width > 0 && canvas.height > 0) {
      bCtx.drawImage(canvas, 0, 0, width, height);
    }

    return off;
  }

  function buildExitTiles(target, palette) {
    const tileSize = Math.max(84, Math.min(112, Math.round(Math.hypot(width, height) / 13.5)));
    const cols = Math.max(1, Math.ceil(width / tileSize));
    const rows = Math.max(1, Math.ceil(height / tileSize));
    const maxDist = Math.hypot(width, height) || 1;
    const tiles = [];

    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const x = c * tileSize;
        const y = r * tileSize;
        const w = Math.min(tileSize, width - x);
        const h = Math.min(tileSize, height - y);
        const cx = x + w / 2;
        const cy = y + h / 2;
        const dist = Math.hypot(cx - target.x, cy - target.y);
        const distRatio = Math.min(1, dist / maxDist);
        const seed = Math.random();

        const isNearButton = dist < tileSize * 1.65;
        const delay = isNearButton
          ? 20 + (dist / (tileSize * 1.65)) * 80
          : 110 + (1 - distRatio) * 280 + seed * 42;
        const dur = 460 + Math.random() * 140;

        const dx = target.x - cx;
        const dy = target.y - cy;
        const segLen = Math.hypot(dx, dy) || 1;
        const perpX = -dy / segLen;
        const perpY = dx / segLen;
        const swirlSign = (r + c) % 2 === 0 ? 1 : -1;
        const swirlAmp = 42 + Math.min(170, dist * 0.16) * (0.65 + Math.random() * 0.6);

        tiles.push({
          x,
          y,
          w,
          h,
          cx,
          cy,
          sx: x * dpr,
          sy: y * dpr,
          sw: w * dpr,
          sh: h * dpr,
          delay,
          dur,
          ctrlX: (cx + target.x) * 0.5 + perpX * swirlSign * swirlAmp,
          ctrlY: (cy + target.y) * 0.5 + perpY * swirlSign * swirlAmp,
          rotTarget: (Math.random() > 0.5 ? 1 : -1) * (0.55 + Math.random() * 1.35),
          flipSpeed: 1.4 + Math.random() * 2.1,
          rgb: palette.jewelRgb[(r * 3 + c * 5) % palette.jewelRgb.length],
        });
      }
    }

    tiles.sort((a, b) => b.delay - a.delay);
    return tiles;
  }

  function buildSloganShards(target, palette) {
    if (!overlay) return [];
    const anchors = Array.from(
      overlay.querySelectorAll('.intro-slogan, .intro-kicker, .intro-beacons')
    )
      .map((el) => el.getBoundingClientRect())
      .filter((rect) => rect.width > 0 && rect.height > 0);

    const fallback = {
      left: width * 0.22,
      top: height * 0.34,
      width: width * 0.56,
      height: height * 0.32,
    };

    const shards = [];
    const count = 26;
    for (let i = 0; i < count; i += 1) {
      const box = anchors.length ? anchors[i % anchors.length] : fallback;
      const sx = box.left + Math.random() * box.width;
      const sy = box.top + Math.random() * box.height;
      const dist = Math.hypot(target.x - sx, target.y - sy) || 1;
      const dx = target.x - sx;
      const dy = target.y - sy;
      const perpX = -dy / dist;
      const perpY = dx / dist;
      const side = i % 2 === 0 ? 1 : -1;
      const amp = 32 + Math.random() * 95;

      shards.push({
        cx: sx,
        cy: sy,
        size: 10 + Math.random() * 12,
        delay: 40 + Math.random() * 200,
        dur: 470 + Math.random() * 150,
        ctrlX: (sx + target.x) * 0.5 + perpX * side * amp,
        ctrlY: (sy + target.y) * 0.5 + perpY * side * amp,
        rotTarget: side * (1.4 + Math.random() * 2.4),
        rgb: palette.shardRgb[i % palette.shardRgb.length],
      });
    }
    return shards;
  }

  function drawSquareExitFrame(elapsed, snapshot, tiles, shards, target, palette) {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, width, height);

    const splitP = easeOutCubic(Math.min(1, elapsed / 200));

    for (let i = 0; i < tiles.length; i += 1) {
      const tile = tiles[i];
      if (elapsed < tile.delay) {
        const scale = 1 - 0.15 * splitP;
        const bleed = splitP < 0.02 ? 0.65 : 0;
        const dw = tile.w * scale + bleed;
        const dh = tile.h * scale + bleed;
        const radius = 10 * splitP;

        ctx.save();
        ctx.translate(tile.cx, tile.cy);
        if (splitP > 0.04) {
          ctx.shadowColor = palette.tileShadow;
          ctx.shadowBlur = 10 * splitP;
          ctx.shadowOffsetY = 3 * splitP;
        }
        drawRoundedRectPath(ctx, -dw / 2, -dh / 2, dw, dh, radius);
        if (snapshot) {
          ctx.save();
          ctx.clip();
          ctx.shadowColor = 'transparent';
          ctx.drawImage(snapshot, tile.sx, tile.sy, tile.sw, tile.sh, -dw / 2, -dh / 2, dw, dh);
          ctx.restore();
        } else {
          ctx.fillStyle = palette.bg;
          ctx.fill();
        }
        if (splitP > 0.05) {
          ctx.shadowColor = 'transparent';
          ctx.strokeStyle = `rgba(${palette.strokeRgb}, ${(0.24 * splitP).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.restore();
        continue;
      }

      const rawU = (elapsed - tile.delay) / tile.dur;
      if (rawU >= 1) continue;

      const u = Math.max(0, rawU);
      const posT = easeInOutQuad(u) * 0.62 + easeInCubic(u) * 0.38;
      const inv = 1 - posT;
      const px = inv * inv * tile.cx + 2 * inv * posT * tile.ctrlX + posT * posT * target.x;
      const py = inv * inv * tile.cy + 2 * inv * posT * tile.ctrlY + posT * posT * target.y;

      const baseSquare = Math.min(tile.w, tile.h);
      const curW = tile.w + (baseSquare - tile.w) * u;
      const curH = tile.h + (baseSquare - tile.h) * u;
      const scale = 0.85 + (0.08 - 0.85) * easeInCubic(u);
      const flipCos = Math.cos(u * Math.PI * tile.flipSpeed);
      const flipX = Math.max(0.22, Math.abs(flipCos));
      const dw = curW * scale;
      const dh = curH * scale;
      const radius = Math.min(14, 10 + u * 4) * scale;
      const alpha = u > 0.82 ? Math.max(0, (1 - u) / 0.18) : 1;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(px, py);
      ctx.rotate(tile.rotTarget * easeInOutQuad(u));
      ctx.scale(flipX, 1);

      drawRoundedRectPath(ctx, -dw / 2, -dh / 2, dw, dh, radius);
      if (snapshot) {
        ctx.save();
        ctx.clip();
        ctx.drawImage(snapshot, tile.sx, tile.sy, tile.sw, tile.sh, -dw / 2, -dh / 2, dw, dh);
        ctx.fillStyle = `rgba(${tile.rgb}, ${(0.12 + u * 0.72).toFixed(3)})`;
        ctx.fillRect(-dw / 2, -dh / 2, dw, dh);
        ctx.restore();
      } else {
        ctx.fillStyle = `rgba(${tile.rgb}, ${(0.28 + u * 0.62).toFixed(3)})`;
        ctx.fill();
      }

      ctx.strokeStyle = `rgba(${tile.rgb}, ${(0.34 + (1 - u) * 0.36).toFixed(3)})`;
      ctx.lineWidth = Math.max(1, 1.4 - u * 0.4);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = 0; i < shards.length; i += 1) {
      const sh = shards[i];
      if (elapsed < sh.delay) continue;
      const u = (elapsed - sh.delay) / sh.dur;
      if (u >= 1) continue;

      const posT = easeInOutQuad(u) * 0.55 + easeInCubic(u) * 0.45;
      const inv = 1 - posT;
      const px = inv * inv * sh.cx + 2 * inv * posT * sh.ctrlX + posT * posT * target.x;
      const py = inv * inv * sh.cy + 2 * inv * posT * sh.ctrlY + posT * posT * target.y;
      const size = sh.size * (1 - 0.65 * u);
      const alpha = u < 0.14 ? u / 0.14 : u > 0.8 ? Math.max(0, (1 - u) / 0.2) : 0.94;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(px, py);
      ctx.rotate(sh.rotTarget * u);
      drawRoundedRectPath(ctx, -size / 2, -size / 2, size, size, Math.max(2, size * 0.22));
      ctx.fillStyle = `rgba(${sh.rgb}, 0.9)`;
      ctx.fill();
      ctx.strokeStyle = palette.shardStroke;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    if (elapsed >= 580 && elapsed <= 960) {
      const ringP = (elapsed - 580) / 380;
      const r = 10 + easeOutCubic(ringP) * 44;
      ctx.save();
      ctx.beginPath();
      ctx.arc(target.x, target.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${palette.strokeRgb}, ${(0.45 * (1 - ringP)).toFixed(3)})`;
      ctx.lineWidth = 2.5 * (1 - ringP * 0.6);
      ctx.stroke();
      ctx.restore();
    }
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

  function completeExitCleanup() {
    isExiting = false;
    if (ctx && canvas) ctx.clearRect(0, 0, width, height);
    overlay.classList.remove('is-exiting', 'phase-1', 'phase-2', 'phase-3');
    overlay.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('intro-locked');
    if (progressFill) progressFill.style.width = '0%';
    notifyIntroDone();
  }

  function runSquareExitAnimation(snapshot, tiles, shards, target, palette) {
    const exitStart = performance.now();
    let maxEnd = 960;
    tiles.forEach((tile) => {
      if (tile.delay + tile.dur > maxEnd) maxEnd = tile.delay + tile.dur;
    });
    shards.forEach((sh) => {
      if (sh.delay + sh.dur > maxEnd) maxEnd = sh.delay + sh.dur;
    });
    const totalMs = Math.min(1120, Math.ceil(maxEnd + 40));

    function tick(now) {
      if (!isExiting) return;
      const elapsed = now - exitStart;
      drawSquareExitFrame(elapsed, snapshot, tiles, shards, target, palette);
      if (elapsed >= totalMs) {
        exitRafId = null;
        completeExitCleanup();
        return;
      }
      exitRafId = window.requestAnimationFrame(tick);
    }

    exitRafId = window.requestAnimationFrame(tick);
  }

  function finishIntro() {
    if (!overlay || isExiting) return;
    isRunning = false;
    isExiting = true;
    clearTimers();
    writeLastSeen(Date.now());
    updateReplayTooltip();

    if (prefersReducedMotion || !canvas || !ctx) {
      document.documentElement.classList.remove('intro-pending');
      overlay.classList.remove('is-active');
      overlay.classList.add('is-exiting');
      timers.push(window.setTimeout(completeExitCleanup, prefersReducedMotion ? 260 : 40));
      return;
    }

    if (width <= 0 || height <= 0) setupCanvas();
    const palette = getIntroPalette();
    const target = getExitTarget();
    const snapshot = captureBackdropSnapshot(palette);
    const tiles = buildExitTiles(target, palette);
    const shards = buildSloganShards(target, palette);

    drawSquareExitFrame(0, snapshot, tiles, shards, target, palette);

    document.documentElement.classList.remove('intro-pending');
    overlay.classList.remove('is-active');
    overlay.classList.add('is-exiting');

    timers.push(window.setTimeout(triggerReplayCatch, 660));
    runSquareExitAnimation(snapshot, tiles, shards, target, palette);
  }

  function playIntro() {
    if (!overlay) return;
    clearTimers();
    isExiting = false;
    isRunning = true;
    window.Portfolio.introFinished = false;

    if (replayBtn) replayBtn.classList.remove('is-catching');
    document.documentElement.classList.add('intro-locked');
    overlay.setAttribute('aria-hidden', 'false');
    overlay.classList.remove('is-exiting', 'phase-1', 'phase-2', 'phase-3');
    overlay.classList.add('is-active');

    setupCanvas();
    if (ctx) ctx.clearRect(0, 0, width, height);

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
