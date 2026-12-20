import { useEffect, useRef } from 'react';

interface Particle {
  hx: number; hy: number; // home normalized coords inside eagle box
  x: number; y: number;
  vx: number; vy: number;
  size: number;
  alpha: number;
  color: string;
  phase: number;
  zone: 'head' | 'beak' | 'eye' | 'body' | 'wingTop' | 'wingMain' | 'tail' | 'dust';
  wingFactor: number;
}

interface Filament {
  pts: [number, number][]; // normalized control points
  color: string;
  alpha: number;
  width: number;
  speed: number;
  offset: number;
  zone: 'wingTop' | 'wingMain' | 'tail';
}

const bez = (t: number, p0: number, p1: number, p2: number, p3?: number) => {
  const u = 1 - t;
  if (p3 === undefined) return u * u * p0 + 2 * u * t * p1 + t * t * p2;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
};

const pickColor = (zone: Particle['zone'], r: number) => {
  if (zone === 'beak') return r < 0.25 ? '#fde68a' : r < 0.65 ? '#e0f2fe' : '#93c5fd';
  if (zone === 'head') return r < 0.68 ? '#ffffff' : r < 0.92 ? '#bae6fd' : '#7dd3fc';
  if (zone === 'eye') return '#f0f9ff';
  if (zone === 'dust') return r < 0.38 ? '#fcd34d' : r < 0.72 ? '#bae6fd' : '#ffffff';
  if (zone === 'body') return r < 0.3 ? '#ffffff' : r < 0.72 ? '#bae6fd' : r < 0.94 ? '#60a5fa' : '#fcd34d';
  return r < 0.22 ? '#f0f9ff' : r < 0.62 ? '#93c5fd' : r < 0.9 ? '#3b82f6' : '#f59e0b';
};

// Procedural eagle anatomy in normalized space (facing left: head near x=0.16, y=0.39)
function buildEagle(isMobile: boolean) {
  const scale = isMobile ? 0.52 : 1;
  const particles: Particle[] = [];
  const filaments: Filament[] = [];
  const rnd = Math.random;

  const push = (
    hx: number, hy: number, zone: Particle['zone'],
    size = 1.2, alpha = 0.8, wingFactor = 0, scatter = 0.35
  ) => {
    const a = rnd() * Math.PI * 2;
    const d = (0.12 + rnd() * scatter);
    particles.push({
      hx, hy,
      x: hx + Math.cos(a) * d,
      y: hy + Math.sin(a) * d * 0.7,
      vx: 0, vy: 0,
      size, alpha,
      color: pickColor(zone, rnd()),
      phase: rnd() * Math.PI * 2,
      zone, wingFactor,
    });
  };

  // Sample filled/banded strip between two quadratic curves
  const band = (
    count: number,
    c1: [number, number, number, number, number, number],
    c2: [number, number, number, number, number, number],
    zone: Particle['zone'],
    bias = 1,
    wfStart = 0,
    wfEnd = 0,
    alphaBase = 0.78
  ) => {
    const n = Math.max(8, Math.round(count * scale));
    for (let i = 0; i < n; i++) {
      const t = Math.pow(rnd(), bias);
      const s = rnd();
      const x1 = bez(t, c1[0], c1[2], c1[4]), y1 = bez(t, c1[1], c1[3], c1[5]);
      const x2 = bez(t, c2[0], c2[2], c2[4]), y2 = bez(t, c2[1], c2[3], c2[5]);
      const edgeFade = 1 - Math.abs(s - 0.5) * 0.6;
      const tipFade = zone === 'head' || zone === 'body' ? 1 : 1 - t * 0.65;
      push(
        x1 + (x2 - x1) * s + (rnd() - 0.5) * 0.008,
        y1 + (y2 - y1) * s + (rnd() - 0.5) * 0.008,
        zone,
        (zone === 'head' ? 0.9 + rnd() * 1.45 : 0.75 + rnd() * 1.35) * (0.65 + edgeFade * 0.35),
        Math.min(1, alphaBase * edgeFade * tipFade * (0.65 + rnd() * 0.5)),
        wfStart + (wfEnd - wfStart) * t,
        zone === 'head' ? 0.25 : 0.48
      );
    }
  };

  // 1. Hooked beak (pointing left)
  band(170, [0.145, 0.348, 0.088, 0.342, 0.078, 0.398], [0.148, 0.376, 0.112, 0.372, 0.084, 0.398], 'beak', 0.85, 0, 0, 0.95);
  band(70, [0.148, 0.378, 0.122, 0.388, 0.104, 0.389], [0.148, 0.392, 0.128, 0.395, 0.108, 0.391], 'beak', 0.9, 0, 0, 0.85);

  // 2. Eagle head & glowing crown (densest brightest focal point)
  band(440, [0.142, 0.345, 0.175, 0.292, 0.265, 0.325], [0.145, 0.392, 0.185, 0.432, 0.285, 0.445], 'head', 0.95, 0, 0.05, 0.96);
  // Crisp outer head ridge highlight
  for (let i = 0; i < Math.round(130 * scale); i++) {
    const t = rnd();
    const x = bez(t, 0.08, 0.13, 0.24);
    const y = bez(t, 0.39, 0.29, 0.322);
    push(x + (rnd() - 0.5) * 0.005, y + (rnd() - 0.5) * 0.005, 'head', 1.1 + rnd() * 1.1, 0.95, 0.02);
  }
  // Eye socket void & bright glint iris
  for (let i = 0; i < Math.round(28 * scale); i++) {
    const a = rnd() * Math.PI * 2;
    const rad = 0.009 + rnd() * 0.003;
    push(0.165 + Math.cos(a) * rad, 0.355 + Math.sin(a) * rad * 0.72, 'eye', 1.1, 0.95, 0);
  }
  push(0.166, 0.354, 'eye', 2.4, 1, 0);

  // 3. Proud neck, chest & torso tapering to tail
  band(480, [0.24, 0.325, 0.34, 0.35, 0.49, 0.49], [0.195, 0.425, 0.245, 0.555, 0.425, 0.61], 'body', 0.95, 0.04, 0.18, 0.86);
  band(260, [0.35, 0.44, 0.48, 0.52, 0.64, 0.69], [0.31, 0.56, 0.44, 0.65, 0.61, 0.76], 'tail', 1.0, 0.16, 0.45, 0.62);

  // 4. Far/upper wing (sweeping gracefully straight up & slightly right behind navbar)
  band(430, [0.26, 0.33, 0.34, 0.11, 0.54, 0.015], [0.33, 0.39, 0.43, 0.22, 0.61, 0.12], 'wingTop', 1.1, 0.12, 1.0, 0.78);
  // Primary upper wing feather tips
  for (let f = 0; f < 6; f++) {
    const k = f / 5;
    const tx = 0.51 + k * 0.17;
    const ty = 0.012 + k * 0.125;
    const bx = 0.31 + k * 0.11;
    const by = 0.32 - k * 0.07;
    filaments.push({
      pts: [[bx, by], [bx + 0.1, by - 0.13], [tx + 0.03, ty - 0.01], [tx + 0.09, ty + 0.02]],
      color: f % 2 === 0 ? '#bae6fd' : '#60a5fa',
      alpha: 0.32 - k * 0.03,
      width: 1.05 - k * 0.08,
      speed: 0.28 + rnd() * 0.22,
      offset: rnd(),
      zone: 'wingTop',
    });
  }

  // 5. Main near wing (wide sweeping arc across top-right into delicate filaments)
  band(720, [0.295, 0.38, 0.47, 0.08, 0.92, 0.05], [0.38, 0.495, 0.58, 0.31, 0.87, 0.29], 'wingMain', 1.08, 0.1, 1.0, 0.82);
  // Secondary inner wing feather volume
  band(300, [0.35, 0.44, 0.54, 0.28, 0.82, 0.34], [0.41, 0.54, 0.57, 0.43, 0.76, 0.46], 'wingMain', 1.12, 0.14, 0.88, 0.58);

  // Flowing filaments extending from main wing feathers
  for (let f = 0; f < 18; f++) {
    const k = f / 17;
    const sx = 0.35 + k * 0.16;
    const sy = 0.38 + k * 0.13;
    const cx1 = 0.52 + k * 0.16;
    const cy1 = 0.16 + k * 0.24;
    const cx2 = 0.72 + (rnd() - 0.3) * 0.14;
    const cy2 = 0.06 + k * 0.39;
    const ex = 0.93 + rnd() * 0.16;
    const ey = 0.02 + k * 0.49 + (rnd() - 0.5) * 0.04;
    filaments.push({
      pts: [[sx, sy], [cx1, cy1], [cx2, cy2], [ex, ey]],
      color: f % 5 === 0 ? '#f0f9ff' : f % 4 === 0 ? '#fcd34d' : f % 2 === 0 ? '#7dd3fc' : '#3b82f6',
      alpha: f % 4 === 0 ? 0.24 : 0.34 - k * 0.08,
      width: 0.75 + (1 - k) * 0.75,
      speed: 0.22 + rnd() * 0.25,
      offset: rnd(),
      zone: 'wingMain',
    });
  }

  // 6. Tail & long sweeping energy ribbons curving down & across bottom-right
  for (let f = 0; f < 22; f++) {
    const k = f / 21;
    const sx = 0.28 + k * 0.18;
    const sy = 0.48 + k * 0.1;
    const cx1 = 0.45 + k * 0.1;
    const cy1 = 0.62 + k * 0.16;
    const cx2 = 0.63 + k * 0.14;
    const cy2 = 0.8 + k * 0.14 + (rnd() - 0.5) * 0.06;
    const ex = 0.78 + rnd() * 0.3;
    const ey = 0.72 + k * 0.36;
    filaments.push({
      pts: [[sx, sy], [cx1, cy1], [cx2, cy2], [ex, ey]],
      color: f % 6 === 0 ? '#fcd34d' : f % 3 === 0 ? '#e0f2fe' : f % 2 === 0 ? '#60a5fa' : '#2563eb',
      alpha: f % 6 === 0 ? 0.28 : 0.32 - k * 0.07,
      width: 0.7 + rnd() * 0.8,
      speed: 0.18 + rnd() * 0.2,
      offset: rnd(),
      zone: 'tail',
    });
    // Scatter beads along each filament so dots and lines blend naturally
    const dots = Math.round(9 * scale);
    for (let d = 0; d < dots; d++) {
      const t = 0.12 + rnd() * 0.86;
      const x = bez(t, sx, cx1, cx2, ex);
      const y = bez(t, sy, cy1, cy2, ey);
      push(x + (rnd() - 0.5) * 0.012, y + (rnd() - 0.5) * 0.012, 'tail', 0.7 + rnd() * 1.15, (1 - t * 0.5) * 0.7, 0.2 + t * 0.45);
    }
  }

  // 7. Fine gold, white & blue bokeh sparkles around lower left & body
  for (let i = 0; i < Math.round(145 * scale); i++) {
    const lowerLeft = i < Math.round(55 * scale);
    const x = lowerLeft ? -0.25 + rnd() * 0.65 : rnd() * 1.05;
    const y = lowerLeft ? 0.5 + rnd() * 0.52 : rnd() * 1.0;
    push(x, y, 'dust', 0.7 + rnd() * 2.1, 0.2 + rnd() * 0.62, 0.08, 0.18);
  }

  return { particles, filaments };
}

export default function ParticleEagle({
  reducedMotion = false,
  className = '',
}: {
  reducedMotion?: boolean;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const { particles, filaments } = buildEagle(isMobile);

    let raf = 0;
    let w = 0, h = 0, dpr = 1;
    let start = performance.now();
    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMove = (x: number, y: number) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = x - r.left;
      pointer.y = y - r.top;
      pointer.active = true;
    };
    const handleMouse = (e: MouseEvent) => onMove(e.clientX, e.clientY);
    const handleTouch = (e: TouchEvent) => {
      if (e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY);
    };
    const handleLeave = () => { pointer.active = false; pointer.x = -9999; pointer.y = -9999; };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouse, { passive: true });
    window.addEventListener('touchmove', handleTouch, { passive: true });
    window.addEventListener('mouseout', handleLeave);
    window.addEventListener('touchend', handleLeave);

    // Map normalized eagle box onto viewport (desktop right ~60%, mobile centered upper)
    const box = () => {
      if (w < 768) {
        const size = Math.min(w * 1.15, h * 0.62);
        return { ox: (w - size) * 0.42, oy: h * 0.04, bw: size, bh: size * 0.9 };
      }
      const bw = Math.min(w * 0.66, h * 1.18);
      const bh = Math.min(h * 1.02, bw * 0.92);
      return { ox: w * 0.37, oy: h * 0.02, bw, bh };
    };

    const drawFrame = (now: number) => {
      const t = (now - start) * 0.001;
      const gather = prefersReduced ? 1 : Math.min(1, t / 1.9);
      const { ox, oy, bw, bh } = box();

      ctx.clearRect(0, 0, w, h);

      // Subtle atmospheric glow behind eagle head & wings
      const gx = ox + bw * 0.28;
      const gy = oy + bh * 0.34;
      const glow = ctx.createRadialGradient(gx, gy, bw * 0.02, gx, gy, bw * 0.56);
      glow.addColorStop(0, 'rgba(96, 165, 250, 0.20)');
      glow.addColorStop(0.45, 'rgba(37, 99, 235, 0.09)');
      glow.addColorStop(1, 'rgba(2, 4, 10, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const flap = prefersReduced ? 0 : Math.sin(t * 0.95) * 0.018;
      const breathe = prefersReduced ? 0 : Math.sin(t * 0.6) * 0.006;

      // Flowing curved filaments (wing & tail streams)
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < filaments.length; i++) {
        const f = filaments[i];
        const [p0, p1, p2, p3] = f.pts;
        const drift = prefersReduced ? 0 : Math.sin(t * 0.8 + i * 0.7) * 0.012;
        const fy = f.zone === 'tail' ? breathe * 2 : flap;
        const x0 = ox + p0[0] * bw, y0 = oy + (p0[1] + breathe) * bh;
        const x1 = ox + p1[0] * bw, y1 = oy + (p1[1] + fy * 0.6 + drift * 0.5) * bh;
        const x2 = ox + p2[0] * bw, y2 = oy + (p2[1] + fy * 1.1 + drift) * bh;
        const x3 = ox + p3[0] * bw, y3 = oy + (p3[1] + fy * 1.5 - drift * 0.8) * bh;

        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.bezierCurveTo(x1, y1, x2, y2, x3, y3);
        ctx.strokeStyle = f.color;
        ctx.globalAlpha = f.alpha * gather;
        ctx.lineWidth = f.width;
        ctx.stroke();

        // Luminous pulse sliding along each filament
        if (!prefersReduced) {
          const u = (t * f.speed + f.offset) % 1;
          const px = bez(u, x0, x1, x2, x3);
          const py = bez(u, y0, y1, y2, y3);
          ctx.beginPath();
          ctx.arc(px, py, 1.2 + f.width * 0.6, 0, Math.PI * 2);
          ctx.fillStyle = '#f0f9ff';
          ctx.globalAlpha = Math.sin(u * Math.PI) * 0.75 * gather;
          ctx.fill();
        }
      }

      // Particles with smooth spring return & gentle pointer ripple
      const radius = w < 768 ? 85 : 125;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const lift = p.zone === 'wingTop' || p.zone === 'wingMain' ? flap * p.wingFactor : breathe * p.wingFactor;
        const swayX = prefersReduced ? 0 : Math.sin(t * 0.7 + p.phase) * (p.zone === 'dust' ? 0.012 : 0.0025);
        const swayY = prefersReduced ? 0 : Math.cos(t * 0.55 + p.phase) * (p.zone === 'dust' ? 0.014 : 0.0025);

        const tx = p.hx + swayX;
        const ty = p.hy + swayY + lift;

        if (prefersReduced) {
          p.x = tx; p.y = ty;
        } else {
          // Gentle gather spring
          const k = 0.045 + gather * 0.055;
          p.vx = (p.vx + (tx - p.x) * k) * 0.82;
          p.vy = (p.vy + (ty - p.y) * k) * 0.82;

          // Subtle pointer ripple (pushes aside softly, never explodes)
          if (pointer.active) {
            const sx = ox + p.x * bw;
            const sy = oy + p.y * bh;
            const dx = sx - pointer.x;
            const dy = sy - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0.1 && dist < radius) {
              const force = ((radius - dist) / radius) * 0.0042;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }
          p.x += p.vx;
          p.y += p.vy;
        }

        const sx = ox + p.x * bw;
        const sy = oy + p.y * bh;
        const twinkle = prefersReduced ? 1 : 0.78 + Math.sin(t * 2.1 + p.phase) * 0.22;

        ctx.globalAlpha = p.alpha * twinkle;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(sx, sy, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Crisp bokeh halo on largest gold/white sparkles
        if (p.size > 1.85 && (p.zone === 'dust' || p.zone === 'eye')) {
          ctx.globalAlpha = p.alpha * 0.18 * twinkle;
          ctx.beginPath();
          ctx.arc(sx, sy, p.size * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      if (!prefersReduced) raf = requestAnimationFrame(drawFrame);
    };

    if (prefersReduced) {
      drawFrame(start);
    } else {
      raf = requestAnimationFrame(drawFrame);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('touchmove', handleTouch);
      window.removeEventListener('mouseout', handleLeave);
      window.removeEventListener('touchend', handleLeave);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive animated particle eagle"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
