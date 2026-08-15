"use client";

import { NODE_KIND_LABEL, type SiteNode } from "@/content/infrastructure";

type NodePanelProps = {
  node: SiteNode | null;
  onClose: () => void;
};

export function NodePanel({ node, onClose }: NodePanelProps) {
  if (!node) {
    return (
      <p className="node-panel-hint pointer-events-none absolute bottom-4 left-4 font-mono text-[11px] text-muted">
        Click a node to see what runs there
      </p>
    );
  }

  // Anchored left: the eastern half of the frame holds Kolkata and the Bay of
  // Bengal links, so a right-hand panel would cover them.
  return (
    <aside className="node-panel absolute inset-x-3 bottom-3 max-h-[70%] overflow-y-auto rounded-lg border border-line-hi bg-ink/95 p-5 backdrop-blur sm:inset-x-auto sm:left-4 sm:top-4 sm:bottom-4 sm:w-[320px]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            {NODE_KIND_LABEL[node.kind]}
          </p>
          <h3 className="mt-1.5 text-lg font-semibold text-text">{node.name}</h3>
          <p className="font-mono text-[11px] text-muted">{node.region}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="shrink-0 rounded border border-line px-2 py-1 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent"
        >
          ✕
        </button>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted">{node.summary}</p>

      <ol className="mt-5 space-y-0">
        {node.pipeline.map((stage, index) => (
          <li key={stage.key} className="relative pl-6">
            <span
              aria-hidden
              className="absolute left-[3px] top-1.5 h-1.5 w-1.5 rounded-full bg-accent"
            />
            {index < node.pipeline.length - 1 ? (
              <span
                aria-hidden
                className="absolute left-[6px] top-3.5 h-full w-px bg-line-hi"
              />
            ) : null}

            <div className="pb-4">
              <p className="font-mono text-xs font-medium text-text">{stage.service}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">{stage.role}</p>
            </div>
          </li>
        ))}
      </ol>
    </aside>
  );
}
