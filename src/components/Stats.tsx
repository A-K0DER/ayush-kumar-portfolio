import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
      {stats.map((stat, idx) => (
        <div
          key={stat.label}
          className="reveal rounded-md border border-border bg-panel/50 p-4"
          style={{ animationDelay: `${idx * 70}ms` }}
        >
          <div className="font-mono text-xl sm:text-2xl font-semibold text-fg">
            {stat.value}
            <span className="text-amber">{stat.unit}</span>
          </div>
          <div className="mt-1.5 h-px w-8 bg-border" aria-hidden="true" />
          <div className="mt-2 text-xs leading-snug text-fg-dim">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
