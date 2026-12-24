/**
 * Subtle ambient ember & soulfire particle canvas for the hero backdrop.
 * Automatically honors prefers-reduced-motion and pauses when scrolled offscreen.
 */
export function initEmbers(canvas) {
  if (!canvas) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    canvas.remove();
    return;
  }

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = null;
  let running = true;
  let lastTime = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const particles = [];

  function spawnParticle(randomY = false) {
    const isSoulfire = Math.random() < 0.22;
    const isGold = !isSoulfire && Math.random() < 0.35;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 10 + Math.random() * 40,
      vx: (Math.random() - 0.5) * 14,
      vy: -(16 + Math.random() * 34),
      size: isSoulfire ? 1.6 + Math.random() * 2.2 : 1.0 + Math.random() * 2.1,
      alpha: 0.25 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
      swayAmp: 8 + Math.random() * 18,
      swayFreq: 0.5 + Math.random() * 1.1,
      life: 0,
      maxLife: 5 + Math.random() * 7,
      color: isSoulfire
        ? '53, 224, 184' // teal soulfire
        : isGold
          ? '240, 204, 120' // gold spark
          : '234, 114, 42' // ember orange
    };
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = width < 640 ? 28 : 54;
    while (particles.length < targetCount) {
      particles.push(spawnParticle(true));
    }
    if (particles.length > targetCount) {
      particles.length = targetCount;
    }
  }

  function frame(now) {
    if (!running) return;
    const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
    lastTime = now;

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.life += dt;
      p.y += p.vy * dt;
      p.x += (p.vx + Math.sin(p.life * p.swayFreq + p.phase) * p.swayAmp) * dt;

      if (p.y < -20 || p.life > p.maxLife || p.x < -30 || p.x > width + 30) {
        particles[i] = spawnParticle(false);
        continue;
      }

      const progress = p.life / p.maxLife;
      const fadeIn = Math.min(1, progress / 0.16);
      const fadeOut = Math.max(0, 1 - Math.max(0, progress - 0.65) / 0.35);
      const flicker = 0.78 + 0.22 * Math.sin(p.life * 6 + p.phase);
      const a = p.alpha * fadeIn * fadeOut * flicker;

      const glowRadius = p.size * 3.4;
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius);
      grad.addColorStop(0, `rgba(${p.color}, ${a.toFixed(3)})`);
      grad.addColorStop(0.45, `rgba(${p.color}, ${(a * 0.4).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${p.color}, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = window.requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.some((entry) => entry.isIntersecting);
      if (visible && !running) {
        running = true;
        lastTime = 0;
        rafId = window.requestAnimationFrame(frame);
      } else if (!visible && running) {
        running = false;
        if (rafId) window.cancelAnimationFrame(rafId);
      }
    },
    { threshold: 0.01 }
  );
  observer.observe(canvas);

  rafId = window.requestAnimationFrame(frame);
}
