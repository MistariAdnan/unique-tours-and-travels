import { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  swayPhase: number;
  swaySpeed: number;
}

const MAX_FLAKES = 120;

/**
 * Balanced Kashmir snowfall overlay: clearly visible on the Home hero while keeping
 * text crisp and readable, gradually thinning out as the user scrolls down.
 */
export function SnowfallOverlay() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const createFlake = (): Snowflake => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1.0 + Math.random() * 2.0,
      speedY: 0.45 + Math.random() * 0.75,
      speedX: -0.25 + Math.random() * 0.5,
      opacity: 0.35 + Math.random() * 0.35,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.008 + Math.random() * 0.014,
    });

    const flakes: Snowflake[] = Array.from({ length: MAX_FLAKES }, createFlake);

    let scrollFactor = 1;
    let targetScrollFactor = 1;
    let loadFade = 0.35;
    let rafId = 0;

    const updateScrollTarget = () => {
      const fadeDistance = Math.max(window.innerHeight * 1.05, 520);
      targetScrollFactor = Math.max(0, Math.min(1, 1 - window.scrollY / fadeDistance));
    };

    updateScrollTarget();

    const render = () => {
      loadFade = Math.min(1, loadFade + 0.035);
      scrollFactor += (targetScrollFactor - scrollFactor) * 0.1;

      ctx.clearRect(0, 0, width, height);

      const intensity = loadFade * scrollFactor;
      if (intensity > 0.01) {
        const activeCount = Math.max(0, Math.round(flakes.length * intensity));

        for (let i = 0; i < activeCount; i++) {
          const f = flakes[i];
          f.swayPhase += f.swaySpeed;
          f.y += f.speedY;
          f.x += f.speedX + Math.sin(f.swayPhase) * 0.55;

          if (f.y > height + 12) {
            f.y = -12;
            f.x = Math.random() * width;
          }
          if (f.x > width + 12) f.x = -12;
          if (f.x < -12) f.x = width + 12;

          const alpha = f.opacity * intensity;
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 1.9);
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
          grad.addColorStop(0.55, `rgba(253, 252, 249, ${alpha * 0.65})`);
          grad.addColorStop(1, 'rgba(253, 252, 249, 0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius * 1.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', updateScrollTarget);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20"
    />
  );
}
