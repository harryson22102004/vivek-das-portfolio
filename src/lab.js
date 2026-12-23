/* Interactive dot field for the Lab section.
   A pointer bends the nearest dots; clicks send out a decaying ring. */

export function initSignalField({ canvas, readout, resetButton, getAccent }) {
  if (!canvas) return { setAccent() {}, destroy() {} };

  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 1;
  let height = 1;
  let dpr = 1;
  let accent = getAccent();
  let visible = true;
  let rafId = 0;
  let lastTime = performance.now();

  const pointer = { x: -9999, y: -9999, active: false };
  const waves = [];

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function localPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function onMove(event) {
    const p = localPoint(event);
    pointer.x = p.x;
    pointer.y = p.y;
    pointer.active = true;
    if (readout) {
      readout.textContent = `x ${(p.x / width).toFixed(2)} / y ${(p.y / height).toFixed(2)}`;
    }
  }

  function onLeave() {
    pointer.active = false;
    pointer.x = -9999;
    pointer.y = -9999;
  }

  function onDown(event) {
    const p = localPoint(event);
    pointer.x = p.x;
    pointer.y = p.y;
    pointer.active = true;
    if (!reduceMotion) waves.push({ x: p.x, y: p.y, start: performance.now() });
    if (waves.length > 5) waves.shift();
  }

  function draw(now) {
    ctx.clearRect(0, 0, width, height);

    // Field ground
    const ground = ctx.createRadialGradient(width * 0.5, height * 0.5, 10, width * 0.5, height * 0.5, Math.max(width, height) * 0.7);
    ground.addColorStop(0, '#151518');
    ground.addColorStop(1, '#0c0c0e');
    ctx.fillStyle = ground;
    ctx.fillRect(0, 0, width, height);

    const step = width < 560 ? 19 : 22;
    const cols = Math.ceil(width / step);
    const rows = Math.ceil(height / step);
    const startX = (width - (cols - 1) * step) / 2;
    const startY = (height - (rows - 1) * step) / 2;

    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        const x = startX + col * step;
        const y = startY + row * step;

        let offset = 0;
        let angle = 0;

        if (pointer.active) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distance = Math.hypot(dx, dy);
          const reach = Math.min(170, Math.max(110, width * 0.16));
          if (distance < reach && distance > 0.01) {
            const force = Math.pow(1 - distance / reach, 2) * 26;
            offset += force;
            angle = Math.atan2(dy, dx);
          }
        }

        if (!reduceMotion) {
          for (let w = 0; w < waves.length; w += 1) {
            const wave = waves[w];
            const age = (now - wave.start) / 1000;
            if (age > 1.8) continue;
            const dx = x - wave.x;
            const dy = y - wave.y;
            const distance = Math.hypot(dx, dy) || 0.01;
            const radius = age * 360;
            const delta = Math.abs(distance - radius);
            if (delta < 54) {
              const strength = (1 - delta / 54) * Math.pow(1 - age / 1.8, 1.4) * 30;
              offset += strength;
              angle = Math.atan2(dy, dx);
            }
          }
        }

        const magnitude = Math.min(1, offset / 20);
        const px = x + (offset ? Math.cos(angle) * offset : 0);
        const py = y + (offset ? Math.sin(angle) * offset : 0);

        ctx.beginPath();
        ctx.arc(px, py, 1.05 + magnitude * 2.5, 0, Math.PI * 2);
        if (magnitude > 0.06) {
          ctx.fillStyle = accent;
          ctx.globalAlpha = 0.45 + magnitude * 0.55;
        } else {
          ctx.fillStyle = '#f4f1ea';
          ctx.globalAlpha = 0.26 + magnitude * 0.3;
        }
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;

    // Sweep line across the field
    if (!reduceMotion) {
      const sweepY = ((now * 0.045) % (height + 120)) - 60;
      const sweep = ctx.createLinearGradient(0, sweepY - 40, 0, sweepY + 40);
      sweep.addColorStop(0, 'rgba(255,255,255,0)');
      sweep.addColorStop(0.5, 'rgba(255,255,255,0.045)');
      sweep.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sweep;
      ctx.fillRect(0, sweepY - 40, width, 80);
    }

    // Remove dead waves
    for (let i = waves.length - 1; i >= 0; i -= 1) {
      if (now - waves[i].start > 1900) waves.splice(i, 1);
    }
  }

  function loop(now) {
    rafId = requestAnimationFrame(loop);
    if (!visible) {
      lastTime = now;
      return;
    }
    // Reduced-motion users get a calm, static field until they move the pointer.
    if (reduceMotion && !pointer.active && waves.length === 0 && lastTime > 0) {
      return;
    }
    draw(now);
    lastTime = now;
  }

  function onReset() {
    waves.length = 0;
    pointer.active = false;
    pointer.x = -9999;
    pointer.y = -9999;
    if (readout) readout.textContent = 'x 0.50 / y 0.50';
    draw(performance.now());
  }

  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointercancel', onLeave);
  if (resetButton) resetButton.addEventListener('click', onReset);

  const resizeObserver = new ResizeObserver(() => {
    resize();
    draw(performance.now());
  });
  resizeObserver.observe(canvas);
  resize();

  if ('IntersectionObserver' in window) {
    const visibilityObserver = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    }, { rootMargin: '80px' });
    visibilityObserver.observe(canvas);
  }

  rafId = requestAnimationFrame(loop);
  draw(performance.now());

  return {
    setAccent(color) {
      accent = color;
      if (reduceMotion) draw(performance.now());
    },
    destroy() {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointercancel', onLeave);
    },
  };
}
