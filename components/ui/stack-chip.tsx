type StackChipProps = {
  children: React.ReactNode;
};

export function StackChip({ children }: StackChipProps) {
  return (
    <span className="stack-chip inline-flex items-center rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-muted">
      {children}
    </span>
  );
}
