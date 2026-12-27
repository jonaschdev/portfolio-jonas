import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
} from 'react';
import './BorderGlow.css';

export interface BorderGlowProps {
  children: ReactNode;
  className?: string;
  edgeSensitivity?: number;
  glowColor?: string;
  backgroundColor?: string;
  borderRadius?: number;
  glowRadius?: number;
  glowIntensity?: number;
  coneSpread?: number;
  animated?: boolean;
  colors?: [string, string, string] | string[];
  fillOpacity?: number;
}

function parseHSL(hslStr: string) {
  const match = hslStr.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  if (!match) return {h: 97, s: 38, l: 48};
  return {
    h: parseFloat(match[1]),
    s: parseFloat(match[2]),
    l: parseFloat(match[3]),
  };
}

function isLightColor(color: string): boolean {
  const value = color.trim().replace('#', '');
  if (!/^[\da-f]{3}([\da-f]{3})?$/i.test(value)) return false;
  const hex =
    value.length === 3
      ? value
          .split('')
          .map((char) => char + char)
          .join('')
      : value;
  const red = parseInt(hex.slice(0, 2), 16);
  const green = parseInt(hex.slice(2, 4), 16);
  const blue = parseInt(hex.slice(4, 6), 16);
  return red * 0.2126 + green * 0.7152 + blue * 0.0722 > 180;
}

function easeOutCubic(x: number) {
  return 1 - Math.pow(1 - x, 3);
}

function easeInCubic(x: number) {
  return x * x * x;
}

function animateValue({
  start = 0,
  end = 100,
  duration = 1000,
  delay = 0,
  ease = easeOutCubic,
  onUpdate,
  onEnd,
}: {
  start?: number;
  end?: number;
  duration?: number;
  delay?: number;
  ease?: (t: number) => number;
  onUpdate: (value: number) => void;
  onEnd?: () => void;
}) {
  const t0 = performance.now() + delay;
  let frame = 0;
  function tick() {
    const elapsed = performance.now() - t0;
    const t = Math.min(Math.max(elapsed / duration, 0), 1);
    onUpdate(start + (end - start) * ease(t));
    if (t < 1) frame = requestAnimationFrame(tick);
    else if (onEnd) onEnd();
  }
  const timer = window.setTimeout(() => {
    frame = requestAnimationFrame(tick);
  }, delay);
  return () => {
    window.clearTimeout(timer);
    cancelAnimationFrame(frame);
  };
}

export function BorderGlow({
  children,
  className = '',
  edgeSensitivity = 22,
  glowColor = '97 38 48',
  backgroundColor = '#151715',
  borderRadius = 16,
  glowRadius = 28,
  glowIntensity = 0.9,
  coneSpread = 25,
  animated = false,
  colors = ['#639644', '#8cc268', '#3f6b29'],
  fillOpacity = 0.24,
}: BorderGlowProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number>(0);
  const pointRef = useRef<{x: number; y: number}>({x: 0, y: 0});

  const flushPointer = useCallback(() => {
    rafRef.current = 0;
    const card = cardRef.current;
    const rect = rectRef.current;
    if (!card || !rect) return;

    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = pointRef.current.x - cx;
    const dy = pointRef.current.y - cy;

    let kx = Infinity;
    let ky = Infinity;
    if (dx !== 0) kx = cx / Math.abs(dx);
    if (dy !== 0) ky = cy / Math.abs(dy);
    const edge = Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);

    let degrees = 0;
    if (dx !== 0 || dy !== 0) {
      degrees = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
      if (degrees < 0) degrees += 360;
    }

    card.style.setProperty('--edge-proximity', (edge * 100).toFixed(1));
    card.style.setProperty('--cursor-angle', `${degrees.toFixed(1)}deg`);
  }, []);

  const handlePointerEnter = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const card = cardRef.current;
      if (!card) return;
      rectRef.current = card.getBoundingClientRect();
      const rect = rectRef.current;
      pointRef.current.x = e.clientX - rect.left;
      pointRef.current.y = e.clientY - rect.top;
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(flushPointer);
      }
    },
    [flushPointer],
  );

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const card = cardRef.current;
      if (!card) return;
      if (!rectRef.current) {
        rectRef.current = card.getBoundingClientRect();
      }
      const rect = rectRef.current;
      pointRef.current.x = e.clientX - rect.left;
      pointRef.current.y = e.clientY - rect.top;
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(flushPointer);
      }
    },
    [flushPointer],
  );

  const handlePointerLeave = useCallback(() => {
    rectRef.current = null;
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (!animated || !cardRef.current) return undefined;
    const card = cardRef.current;
    const angleStart = 110;
    const angleEnd = 465;
    card.classList.add('sweep-active');
    card.style.setProperty('--cursor-angle', `${angleStart}deg`);

    const animations = [
      animateValue({
        duration: 500,
        onUpdate: (v) =>
          card.style.setProperty('--edge-proximity', String(v)),
      }),
      animateValue({
        ease: easeInCubic,
        duration: 1500,
        end: 50,
        onUpdate: (v) => {
          card.style.setProperty(
            '--cursor-angle',
            `${(angleEnd - angleStart) * (v / 100) + angleStart}deg`,
          );
        },
      }),
      animateValue({
        ease: easeOutCubic,
        delay: 1500,
        duration: 2250,
        start: 50,
        end: 100,
        onUpdate: (v) => {
          card.style.setProperty(
            '--cursor-angle',
            `${(angleEnd - angleStart) * (v / 100) + angleStart}deg`,
          );
        },
      }),
      animateValue({
        ease: easeInCubic,
        delay: 2500,
        duration: 1500,
        start: 100,
        end: 0,
        onUpdate: (v) =>
          card.style.setProperty('--edge-proximity', String(v)),
        onEnd: () => card.classList.remove('sweep-active'),
      }),
    ];

    return () => {
      animations.forEach((cancel) => cancel());
      card.classList.remove('sweep-active');
    };
  }, [animated]);

  const cardStyle = useMemo(() => {
    const {h, s, l} = parseHSL(glowColor);
    const base = `${h}deg ${s}% ${l}%`;
    const c0 = colors[0] ?? '#639644';
    const c1 = colors[1] ?? c0;
    const c2 = colors[2] ?? c1;
    const mesh = [
      `radial-gradient(at 80% 25%, ${c1} 0px, transparent 58%)`,
      `radial-gradient(at 18% 12%, ${c0} 0px, transparent 58%)`,
      `radial-gradient(at 82% 88%, ${c2} 0px, transparent 60%)`,
      `linear-gradient(135deg, ${c0}, ${c1}, ${c2})`,
    ].join(', ');

    return {
      '--card-bg': backgroundColor,
      '--edge-sensitivity': edgeSensitivity,
      '--border-radius': `${borderRadius}px`,
      '--glow-padding': `${glowRadius}px`,
      '--cone-spread': coneSpread,
      '--fill-opacity': fillOpacity,
      '--bg-mesh': mesh,
      '--glow-color': `hsl(${base} / ${Math.min(100 * glowIntensity, 100)}%)`,
      '--glow-color-40': `hsl(${base} / ${Math.min(40 * glowIntensity, 100)}%)`,
      '--glow-color-30': `hsl(${base} / ${Math.min(30 * glowIntensity, 100)}%)`,
      '--glow-color-20': `hsl(${base} / ${Math.min(20 * glowIntensity, 100)}%)`,
    } as CSSProperties;
  }, [
    backgroundColor,
    borderRadius,
    colors,
    coneSpread,
    edgeSensitivity,
    fillOpacity,
    glowColor,
    glowIntensity,
    glowRadius,
  ]);

  const lightSurface = isLightColor(backgroundColor);

  return (
    <div
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`border-glow-card${lightSurface ? ' border-glow-card--light' : ''} ${className}`.trim()}
      style={cardStyle}
    >
      <span className="edge-light" aria-hidden="true" />
      <div className="border-glow-inner">{children}</div>
    </div>
  );
}

export default BorderGlow;
