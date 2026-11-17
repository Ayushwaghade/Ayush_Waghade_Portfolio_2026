import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  depth: number;
  alpha: number;
}

export const LivingAuroraCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Mouse tracking with smooth lerp
    const mouse = {
      x: width * 0.5,
      y: height * 0.35,
      targetX: width * 0.5,
      targetY: height * 0.35,
      isActive: false,
    };

    // Detect theme mode dynamically (Light Cream vs Dark Espresso)
    let isDark = document.documentElement.classList.contains('dark');
    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 160-200 Scattered Vector Nodes with Parallax Depth
    const count = Math.floor(Math.min(width, 1920) / 9);
    const particleCount = Math.max(count, 160);

    const particles: Particle[] = Array.from({ length: particleCount }, () => {
      const depth = Math.random() * 0.7 + 0.3; // 0.3 (far) to 1.0 (near)
      const angle = Math.random() * Math.PI * 2;
      const speed = (Math.random() * 0.45 + 0.15) * depth;

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: depth > 0.7 ? Math.random() * 1.2 + 1.6 : Math.random() * 0.8 + 0.9,
        depth,
        alpha: Math.random() * 0.35 + 0.45,
      };
    });

    const updateSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    updateSize();
    window.addEventListener('resize', updateSize);

    const handlePointerMove = (e: MouseEvent | PointerEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.isActive = true;
    };

    const handlePointerLeave = () => {
      mouse.isActive = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      // Reset transform explicitly to avoid DPI compounding
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Smooth cursor lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;

      // Color calibration for theme
      const baseRgb = isDark ? '253, 251, 247' : '75, 52, 38';
      const haloRgb = isDark ? '226, 155, 100' : '168, 98, 55';
      const lineRgb = isDark ? '226, 160, 110' : '156, 88, 48';

      // Update & Render Particles with organic scatter
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          // Seamless wrap around edges
          if (p.x < -10) p.x = width + 10;
          else if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          else if (p.y > height + 10) p.y = -10;

          // Interactive Cursor Scatter Impulse (pushes dots outward like water ripples)
          if (mouse.isActive) {
            const mdx = mouse.x - p.x;
            const mdy = mouse.y - p.y;
            const mDist = Math.sqrt(mdx * mdx + mdy * mdy);

            if (mDist < 170 && mDist > 2) {
              const force = Math.pow(1 - mDist / 170, 1.4) * (3.8 * p.depth);
              p.x -= (mdx / mDist) * force;
              p.y -= (mdy / mDist) * force;
            }
          }
        }

        // Render dot halo for foreground nodes
        if (p.depth > 0.65) {
          ctx.fillStyle = `rgba(${haloRgb}, ${0.18 * p.alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        // Render solid crisp dot
        ctx.fillStyle = `rgba(${baseRgb}, ${p.alpha * (p.depth > 0.6 ? 0.85 : 0.55)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby nodes with visible constellation lines
        const connectMaxDist = 105;
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectMaxDist) {
            // Enhanced visibility: base visibility + depth gradient
            const proximityFactor = 1 - dist / connectMaxDist;
            const depthWeight = (p.depth + p2.depth) * 0.5;
            const lineAlpha = proximityFactor * (0.42 * depthWeight + 0.12);
            ctx.strokeStyle = `rgba(${lineRgb}, ${lineAlpha})`;
            ctx.lineWidth = 1.15;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Connect foreground nodes to mouse cursor dynamically
        if (mouse.isActive && p.depth > 0.45) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mDist < 165) {
            const alpha = (1 - mDist / 165) * 0.65 * p.depth;
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha})`;
            ctx.lineWidth = 1.35;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
      } else {
        lastTime = performance.now();
        animationFrameId = requestAnimationFrame(render);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      themeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 w-full h-full"
      style={{
        transform: 'translateZ(0)',
        willChange: 'transform',
      }}
    />
  );
};
