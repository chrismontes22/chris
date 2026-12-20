(() => {
  'use strict';

  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COLORS = ['157, 38, 69', '166, 110, 20', '22, 94, 99', '119, 107, 122'];

  let width = 0;
  let height = 0;
  let dpr = 1;
  let nodes = [];
  let rafId = null;
  const pointer = { x: -9999, y: -9999, active: false };

  function buildNodes() {
    const isSmall = width < 768;
    const count = isSmall ? 18 : 34;
    nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      radius: 1.5 + Math.random() * 1.8,
      rgb: COLORS[idx % COLORS.length],
      alpha: 0.14 + Math.random() * 0.18,
    }));
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildNodes();
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);
    const linkDist = width < 768 ? 120 : 160;

    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];

      if (!prefersReducedMotion) {
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        if (pointer.active) {
          const dx = pointer.x - a.x;
          const dy = pointer.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 14 && dist < 190) {
            a.x += (dx / dist) * 0.14;
            a.y += (dy / dist) * 0.14;
          }
        }
      }

      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < linkDist) {
          const opacity = (1 - d / linkDist) * 0.065;
          ctx.strokeStyle = `rgba(157, 38, 69, ${opacity.toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      if (pointer.active) {
        const pd = Math.hypot(pointer.x - a.x, pointer.y - a.y);
        if (pd < 180) {
          const po = (1 - pd / 180) * 0.14;
          ctx.strokeStyle = `rgba(166, 110, 20, ${po.toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = `rgba(${a.rgb}, ${a.alpha})`;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function tick() {
    if (!document.hidden) drawFrame();
    rafId = window.requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener('resize', resize);

  if (prefersReducedMotion) {
    drawFrame();
    return;
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    },
    { passive: true }
  );

  window.addEventListener('pointerleave', () => {
    pointer.active = false;
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && rafId === null) {
      rafId = window.requestAnimationFrame(tick);
    }
  });

  rafId = window.requestAnimationFrame(tick);
})();
