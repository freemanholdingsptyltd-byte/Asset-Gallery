import { useEffect, useRef } from 'react';

interface TiltPreviewSectionProps {
  theme: 'light' | 'dark';
}

export default function TiltPreviewSection({ theme }: TiltPreviewSectionProps) {
  const zoneRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const backPlaneRef = useRef<HTMLDivElement | null>(null);
  const frontPlaneRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const zone = zoneRef.current;
    const stage = stageRef.current;
    if (!zone || !stage) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const target = { rx: 0, ry: 0, gx: 50, gy: 50 };
    const current = { rx: 0, ry: 0, gx: 50, gy: 50 };
    let rafId = 0;
    let active = false;

    const animate = () => {
      current.rx += (target.rx - current.rx) * 0.1;
      current.ry += (target.ry - current.ry) * 0.1;
      current.gx += (target.gx - current.gx) * 0.1;
      current.gy += (target.gy - current.gy) * 0.1;

      stage.style.transform = `perspective(1100px) rotateX(${current.rx.toFixed(2)}deg) rotateY(${current.ry.toFixed(2)}deg)`;

      if (backPlaneRef.current) {
        backPlaneRef.current.style.transform = `translate3d(${(-current.ry * 1.4).toFixed(1)}px, ${(current.rx * 1.4).toFixed(1)}px, 0)`;
      }
      if (frontPlaneRef.current) {
        frontPlaneRef.current.style.transform = `translate3d(${(current.ry * 1.2).toFixed(1)}px, ${(-current.rx * 1.2).toFixed(1)}px, 0)`;
      }
      if (sheenRef.current) {
        sheenRef.current.style.background = `radial-gradient(420px circle at ${current.gx.toFixed(1)}% ${current.gy.toFixed(1)}%, ${
          theme === 'dark' ? 'rgba(147, 197, 253, 0.13)' : 'rgba(59, 130, 246, 0.11)'
        }, transparent 60%)`;
        sheenRef.current.style.opacity = active ? '1' : '0';
      }

      const settled =
        !active &&
        Math.abs(target.rx - current.rx) < 0.02 &&
        Math.abs(target.ry - current.ry) < 0.02;

      if (!settled) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) rafId = window.requestAnimationFrame(animate);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = zone.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      target.ry = (px - 0.5) * 14;
      target.rx = (0.5 - py) * 10;
      target.gx = px * 100;
      target.gy = py * 100;
      active = true;
      startLoop();
    };

    const handlePointerLeave = () => {
      target.rx = 0;
      target.ry = 0;
      active = false;
      startLoop();
    };

    zone.addEventListener('pointermove', handlePointerMove);
    zone.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      zone.removeEventListener('pointermove', handlePointerMove);
      zone.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [theme]);

  return (
    <section aria-labelledby="tilt-heading">
      <div className="mb-4">
        <h2
          id="tilt-heading"
          className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          Smooth layered tilt stage
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Gliding cursor-tracked perspective with opposing parallax depth planes and a soft specular sheen.
        </p>
      </div>

      <div
        ref={zoneRef}
        className="flex min-h-[360px] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white px-6 py-12 dark:border-slate-800 dark:bg-[#0d1526] sm:min-h-[420px]"
      >
        <div ref={stageRef} className="relative w-full max-w-2xl will-change-transform">
          <div
            ref={backPlaneRef}
            aria-hidden="true"
            className="absolute -inset-4 rounded-[28px] border border-blue-200/80 bg-gradient-to-br from-blue-500/[0.06] to-indigo-500/[0.09] will-change-transform dark:border-blue-500/20 dark:from-blue-400/[0.08] dark:to-indigo-400/[0.12] sm:-inset-6"
          />

          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/95 p-8 dark:border-slate-700/80 dark:bg-slate-900/95 sm:p-10">
            <div
              ref={sheenRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
            />
            <img
              src={`/assets/svgs/${theme}/geo-faded-dot-grid.svg`}
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-70"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                  Built for layered product showcases
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Frame screenshots, case studies, or photography without harsh shadows or distracting chrome.
                </p>
              </div>

              <div
                ref={frontPlaneRef}
                className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-indigo-200/80 bg-white/90 p-5 will-change-transform dark:border-indigo-400/25 dark:bg-[#0b1120]/90"
              >
                <img
                  src={`/assets/svgs/${theme}/twin-portal-pedestal.svg`}
                  alt="Desktop and mobile stage preview"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
