import { metrics } from "@/content/site";
import { CountUp } from "@/components/ui/count-up";

export function ProofBar() {
  return (
    <div className="proof-bar border-b border-line bg-surface/40">
      <dl className="mx-auto grid w-full max-w-[1100px] grid-cols-2 gap-px overflow-hidden px-6 py-10 sm:grid-cols-3 lg:grid-cols-5">
        {metrics.map((metric) => (
          <div key={metric.label} className="px-2 py-3">
            <dt className="font-mono text-3xl font-semibold text-accent sm:text-4xl">
              <CountUp value={metric.value} />
            </dt>
            <dd className="mt-2 text-sm font-medium text-text">{metric.label}</dd>
            <dd className="mt-1 text-xs leading-relaxed text-muted">{metric.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
