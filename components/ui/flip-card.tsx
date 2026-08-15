"use client";

import { useState } from "react";
import { StackChip } from "@/components/ui/stack-chip";

type FlipCardProps = {
  index: number;
  title: string;
  body: string;
  tags: readonly string[];
};

// Front shows only the headline; hover or keyboard focus flips the card to
// reveal the details. Both faces stay in the DOM regardless of visual
// state, so the content is still linearly readable without the flip.
export function FlipCard({ index, title, body, tags }: FlipCardProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const flipped = hovered || focused;
  const label = String(index + 1).padStart(2, "0");

  return (
    <div
      className="flip-card relative h-64 sm:h-72 lg:h-80"
      style={{ perspective: "1200px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      tabIndex={0}
    >
      <div
        className="relative h-full w-full transition-transform duration-500 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front: headline only. The index is the visual weight here — same
            big-numeral convention as the proof bar and work cards — rather
            than empty space above the title. */}
        <div
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-lg border border-line bg-surface p-6"
          style={{ backfaceVisibility: "hidden" }}
        >
          <span className="font-mono text-7xl font-semibold leading-none text-line-hi transition-colors sm:text-8xl">
            {label}
          </span>
          <div>
            <h3 className="text-lg font-semibold text-text sm:text-xl">{title}</h3>
            <span className="mt-2 inline-block font-mono text-[11px] text-muted">
              See details →
            </span>
          </div>
        </div>

        {/* Back: the details. */}
        <div
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-lg border border-accent/50 bg-ink p-5 sm:p-6"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div>
            <span className="font-mono text-xs text-line-hi">{label}</span>
            <h3 className="mt-1.5 text-base font-semibold text-accent">{title}</h3>
            <p className="mt-2 text-[13px] leading-snug text-muted sm:text-sm sm:leading-relaxed">
              {body}
            </p>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <StackChip key={tag}>{tag}</StackChip>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
