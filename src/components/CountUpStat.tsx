import { useEffect, useRef, useState } from 'react';

interface CountUpStatProps {
  target: number;
  decimals?: number;
  suffix?: string;
  fallbackValue: string;
}

export function CountUpStat({
  target,
  decimals = 0,
  suffix = '',
  fallbackValue,
}: CountUpStatProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState<string>(() => {
    if (typeof window === 'undefined') return fallbackValue;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return fallbackValue;
    }
    return `${(0).toFixed(decimals)}${suffix}`;
  });
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (hasStarted) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(fallbackValue);
      setHasStarted(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const startAnimation = () => {
      setHasStarted(true);
      const durationMs = 1100;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        setDisplay(`${current.toFixed(decimals)}${suffix}`);

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setDisplay(fallbackValue);
        }
      };

      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      startAnimation();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [decimals, fallbackValue, hasStarted, suffix, target]);

  return (
    <span ref={ref} className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
      {display}
    </span>
  );
}
