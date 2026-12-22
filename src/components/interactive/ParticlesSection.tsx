import { useEffect, useRef } from 'react';

interface ParticlesSectionProps {
  theme: 'light' | 'dark';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  indigo: boolean;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

export default function ParticlesSection({ theme }: ParticlesSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  const renderRef = useRef<(() => void) | null>(null);
  themeRef.current = theme;

  useEffect(() => {
    renderRef.current?.();
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    let rafId = 0;
    let particles: Particle[] = [];
    const ripples: Ripple[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const initParticles = () => {
      const count = Math.max(26, Math.min(62, Math.floor((width * height) / 9500)));
      particles = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        radius: 1.4 + Math.random() * 1.8,
        indigo: index % 3 === 0,
      }));
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const renderFrame = () => {
      const isDark = themeRef.current === 'dark';
      const blueRgb = isDark ? '96, 165, 250' : '59, 130, 246';
      const indigoRgb = isDark ? '129, 140, 248' : '79, 70, 229';

      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          190
        );
        glow.addColorStop(0, `rgba(${blueRgb}, ${isDark ? 0.14 : 0.1})`);
        glow.addColorStop(0.55, `rgba(${indigoRgb}, ${isDark ? 0.05 : 0.03})`);
        glow.addColorStop(1, `rgba(${indigoRgb}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 190, 0, Math.PI * 2);
        ctx.fill();
      }

      const maxLinkDist = 128;
      const pointerLinkDist = 165;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 16 && dist < 190) {
              const force = (1 - dist / 190) * 0.012;
              p.vx += dx * force;
              p.vy += dy * force;
            }
          }

          p.vx *= 0.985;
          p.vy *= 0.985;

          const speed = Math.hypot(p.vx, p.vy);
          if (speed < 0.12) {
            p.vx += (Math.random() - 0.5) * 0.025;
            p.vy += (Math.random() - 0.5) * 0.025;
          } else if (speed > 1.1) {
            p.vx = (p.vx / speed) * 1.1;
            p.vy = (p.vy / speed) * 1.1;
          }
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < maxLinkDist) {
            const opacity = (1 - dist / maxLinkDist) * (isDark ? 0.24 : 0.18);
            ctx.strokeStyle = `rgba(${p.indigo || q.indigo ? indigoRgb : blueRgb}, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const pDist = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (pDist < pointerLinkDist) {
            const opacity = (1 - pDist / pointerLinkDist) * (isDark ? 0.42 : 0.34);
            ctx.strokeStyle = `rgba(${indigoRgb}, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(${p.indigo ? indigoRgb : blueRgb}, ${isDark ? 0.65 : 0.56})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 2.6;
        r.alpha *= 0.945;
        ctx.strokeStyle = `rgba(${blueRgb}, ${r.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
        if (r.alpha < 0.015) ripples.splice(i, 1);
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
      if (prefersReducedMotion) renderFrame();
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      if (prefersReducedMotion) renderFrame();
    };

    const handleClick = (event: MouseEvent) => {
      if (prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      const rx = event.clientX - rect.left;
      const ry = event.clientY - rect.top;
      ripples.push({ x: rx, y: ry, radius: 10, alpha: 0.42 });

      for (const p of particles) {
        const dx = p.x - rx;
        const dy = p.y - ry;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 170) {
          const push = (1 - dist / 170) * 1.4;
          p.vx += (dx / dist) * push;
          p.vy += (dy / dist) * push;
        }
      }
    };

    resize();
    renderRef.current = () => {
      if (prefersReducedMotion) {
        renderFrame();
      }
    };
    renderFrame();

    const observer = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion) renderFrame();
    });
    observer.observe(container);

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);
    container.addEventListener('click', handleClick);

    return () => {
      renderRef.current = null;
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      container.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <section aria-labelledby="particles-heading">
      <div className="mb-4">
        <h2
          id="particles-heading"
          className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          Interactive particle field
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Move your cursor to attract nearby nodes or click anywhere to send a gentle ripple.
        </p>
      </div>

      <div
        ref={containerRef}
        className="relative flex h-[340px] w-full cursor-crosshair items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0d1526] sm:h-[400px]"
      >
        <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" aria-hidden="true" />
        <div className="pointer-events-none relative z-10 max-w-md px-6 text-center">
          <p className="text-2xl font-semibold tracking-tight text-slate-900 [text-wrap:balance] dark:text-slate-100 sm:text-3xl">
            Quiet motion that follows intent
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Lightweight vector particles respond softly to pointer proximity while keeping copy clear and legible.
          </p>
        </div>
      </div>
    </section>
  );
}
