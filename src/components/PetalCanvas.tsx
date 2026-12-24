import {useEffect, useRef} from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  driftPhase: number;
  driftSpeed: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  hueShift: number;
}

/**
 * Low-density, calm falling cherry-blossom petals canvas overlay for the hero.
 * Automatically disables motion when the user prefers reduced motion.
 */
export function PetalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    const petalCount = 16;

    const createPetal = (randomY: boolean): Petal => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -16 - Math.random() * 40,
      size: 4 + Math.random() * 4.5,
      speedY: 0.28 + Math.random() * 0.42,
      speedX: -0.15 + Math.random() * 0.35,
      driftPhase: Math.random() * Math.PI * 2,
      driftSpeed: 0.006 + Math.random() * 0.01,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.016,
      opacity: 0.38 + Math.random() * 0.36,
      hueShift: Math.random(),
    });

    let petals: Petal[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) {
        return;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (petals.length === 0) {
        petals = Array.from({length: petalCount}, () => createPetal(true));
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;

      // Soft sakura pink gradient
      const fill = p.hueShift > 0.45 ? '#fbd5e3' : '#fff0f5';
      ctx.fillStyle = fill;

      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.65, p.size * 0.9, p.size * 0.55, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.9, p.size * 0.55, -p.size * 0.85, -p.size * 0.65, 0, -p.size);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < petals.length; i += 1) {
        const p = petals[i];
        p.driftPhase += p.driftSpeed;
        p.x += p.speedX + Math.sin(p.driftPhase) * 0.35;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        if (p.y > height + 20 || p.x < -30 || p.x > width + 30) {
          petals[i] = createPetal(false);
        }

        drawPetal(petals[i]);
      }

      animationFrameId = window.requestAnimationFrame(tick);
    };

    animationFrameId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    />
  );
}
