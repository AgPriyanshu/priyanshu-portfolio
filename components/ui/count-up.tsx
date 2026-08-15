"use client";

import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  value: string;
  className?: string;
};

const LEADING_NUMBER = /^(\d+)(.*)$/;

// Counts up the leading number in a metric string ("90%" -> 0..90 + "%") on
// scroll into view. Values with no clean leading number ("0→1") render as-is;
// counting a single-digit range isn't worth the motion.
export function CountUp({ value, className = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<string>(value);
  const match = value.match(LEADING_NUMBER);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";

  useEffect(() => {
    if (target === null || target <= 1) return;

    const node = ref.current;
    if (!node) return;

    setDisplay(`0${suffix}`);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const duration = 900;
        const start = performance.now();

        function tick(now: number) {
          const elapsed = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - elapsed, 3);
          const current = Math.round(eased * (target as number));
          setDisplay(`${current}${suffix}`);
          if (elapsed < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, suffix]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
