import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

export function useCountUp(target: number, decimals = 0, durationMs = 1100) {
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState<number>(prefersReduced ? target : 0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReduced, target]);

  useEffect(() => {
    if (!hasStarted || prefersReduced) return;

    let frameId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setValue(Number(current.toFixed(decimals)));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [hasStarted, target, decimals, durationMs, prefersReduced]);

  return { ref, value };
}
