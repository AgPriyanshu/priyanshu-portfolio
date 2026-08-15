"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

// Cesium is roughly 3MB of JS plus workers. It must never load with the page,
// so it is code-split and only requested once this section scrolls into view.
const InfrastructureGlobe = dynamic(
  () => import("@/components/globe/infrastructure-globe"),
  { ssr: false },
);

export function InfrastructureSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <Section id="infrastructure">
      <SectionHeading
        label="Live demo"
        title="The kind of system I build"
        intro="A distributed geospatial platform: processing clusters, air-gapped enterprise deployments, and edge tile delivery. Click any node to see the services behind it."
      />

      <div ref={ref} className="mt-12">
        {inView ? (
          <InfrastructureGlobe />
        ) : (
          <div className="h-[420px] w-full rounded-xl border border-line bg-surface/40 sm:h-[520px] lg:h-[600px]" />
        )}
      </div>

      <p className="mt-4 font-mono text-[11px] text-muted">
        Rendered with CesiumJS, the geospatial engine I&apos;ve worked in for four years.
        Drag to rotate, scroll to zoom.
      </p>
    </Section>
  );
}
