"use client";

import { useEffect, useRef } from "react";

// A thin scroll-position readout under the nav. Reads the page top to bottom
// like a running process, not a decorative loading bar — updates via
// requestAnimationFrame directly on the DOM node, no re-renders per scroll tick.
export function ScrollProgress() {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    function update() {
      ticking = false;
      const node = fillRef.current;
      if (!node) return;

      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
      node.style.transform = `scaleX(${progress})`;
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div aria-hidden className="scroll-progress-track w-full">
      <div ref={fillRef} className="scroll-progress-fill w-full origin-left scale-x-0" />
    </div>
  );
}
