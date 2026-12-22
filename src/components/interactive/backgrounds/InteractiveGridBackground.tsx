import { useEffect, useRef } from 'react';

interface BackgroundProps {
  theme: 'light' | 'dark';
}

export default function InteractiveGridBackground({ theme }: BackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  const staticRedrawRef = useRef<(() => void) | null>(null);
  themeRef.current = theme;

  useEffect(() => {
    staticRedrawRef.current?.();
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cellSize = 44;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let intensities: Float32Array = new Float32Array(0);
    let rafId = 0;
    let activeCell = -1;
    let hovering = false;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / cellSize);
      rows = Math.ceil(height / cellSize);
      intensities = new Float32Array(cols * rows);
    };

    const draw = () => {
      const isDark = themeRef.current === 'dark';
      const lineStroke = isDark ? 'rgba(148, 163, 184, 0.08)' : 'rgba(15, 23, 42, 0.055)';
      const blueRgb = isDark ? '96, 165, 250' : '59, 130, 246';
      const indigoRgb = isDark ? '129, 140, 248' : '79, 70, 229';

      ctx.clearRect(0, 0, width, height);

      let anyLit = false;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const x = c * cellSize;
          const y = r * cellSize;
          const val = intensities[idx];

          if (val > 0.01) {
            const isIndigo = (r + c) % 3 === 0;
            ctx.fillStyle = `rgba(${isIndigo ? indigoRgb : blueRgb}, ${(val * (isDark ? 0.2 : 0.14)).toFixed(3)})`;
            ctx.beginPath();
            ctx.roundRect(x + 2, y + 2, cellSize - 4, cellSize - 4, 8);
            ctx.fill();

            ctx.strokeStyle = `rgba(${isIndigo ? indigoRgb : blueRgb}, ${(val * (isDark ? 0.42 : 0.3)).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();

            if (!prefersReducedMotion) {
              intensities[idx] *= 0.94;
              if (intensities[idx] < 0.01) intensities[idx] = 0;
              else anyLit = true;
            }
          } else {
            ctx.strokeStyle = lineStroke;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(x + 2, y + 2, cellSize - 4, cellSize - 4, 8);
            ctx.stroke();
          }
        }
      }

      if (anyLit || hovering) {
        rafId = window.requestAnimationFrame(draw);
      } else {
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (!rafId && !prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const handleMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const c = Math.floor((event.clientX - rect.left) / cellSize);
      const r = Math.floor((event.clientY - rect.top) / cellSize);
      if (c < 0 || r < 0 || c >= cols || r >= rows) return;

      const idx = r * cols + c;
      if (idx !== activeCell) {
        activeCell = idx;
        if (prefersReducedMotion) {
          intensities.fill(0);
          intensities[idx] = 0.85;
          draw();
          return;
        }
        intensities[idx] = 1;

        const neighbors: [number, number, number][] = [
          [r - 1, c, 0.42],
          [r + 1, c, 0.42],
          [r, c - 1, 0.42],
          [r, c + 1, 0.42],
        ];
        for (const [nr, nc, strength] of neighbors) {
          if (nr >= 0 && nc >= 0 && nr < rows && nc < cols) {
            const nIdx = nr * cols + nc;
            intensities[nIdx] = Math.max(intensities[nIdx], strength);
          }
        }
      }
      hovering = true;
      ensureLoop();
    };

    const handleLeave = () => {
      hovering = false;
      activeCell = -1;
      if (prefersReducedMotion) {
        intensities.fill(0);
        draw();
      }
    };

    resize();
    draw();
    staticRedrawRef.current = () => {
      if (!rafId) draw();
    };

    const observer = new ResizeObserver(() => {
      resize();
      draw();
    });
    observer.observe(container);

    container.addEventListener('pointermove', handleMove);
    container.addEventListener('pointerleave', handleLeave);

    return () => {
      staticRedrawRef.current = null;
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      container.removeEventListener('pointermove', handleMove);
      container.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <article aria-labelledby="bg-grid-heading">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <h3
          id="bg-grid-heading"
          className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          Interactive rounded tile grid
        </h3>
        <span className="text-xs text-slate-500 dark:text-slate-400">Cursor</span>
      </div>

      <div
        ref={containerRef}
        className="relative flex min-h-[260px] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white px-6 py-12 dark:border-slate-800 dark:bg-[#0d1526] sm:min-h-[300px]"
      >
        <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" aria-hidden="true" />
        <div className="pointer-events-none relative z-10 max-w-md text-center">
          <p className="text-xl font-semibold tracking-tight text-slate-900 [text-wrap:balance] dark:text-slate-100">
            Subtle fading trail across rounded cells
          </p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Sweeps smoothly across the grid on hover with zero lingering visual noise.
          </p>
        </div>
      </div>
    </article>
  );
}
