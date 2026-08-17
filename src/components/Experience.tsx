import SectionHeader from "@/components/SectionHeader";
import { experience, type Tag } from "@/lib/data";

const TAG_COLOR: Record<Tag, string> = {
  MIGRATION: "text-amber border-amber/30 bg-amber/10",
  PERF: "text-amber border-amber/30 bg-amber/10",
  INFRA: "text-teal border-teal/30 bg-teal/10",
  PLATFORM: "text-teal border-teal/30 bg-teal/10",
  AI: "text-green border-green/30 bg-green/10",
  LEAD: "text-green border-green/30 bg-green/10",
};

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-16">
      <SectionHeader command="tail -f experience.log" />

      <div className="mt-6 space-y-8">
        {experience.map((role) => (
          <div
            key={role.company}
            className="rounded-lg border border-border bg-panel/40 overflow-hidden"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border-soft bg-bg-raised/60 px-4 py-3 sm:px-5">
              <div className="font-mono text-sm">
                <span className="font-semibold text-fg">{role.company}</span>
                <span className="text-fg-dim"> · </span>
                <span className="text-fg-muted">{role.title}</span>
              </div>
              <div className="font-mono text-xs text-fg-dim">
                {role.start} → {role.end}
              </div>
            </div>

            <ul className="divide-y divide-border-soft">
              {role.bullets.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:gap-4 sm:px-5"
                >
                  <span
                    className={`inline-flex h-fit shrink-0 items-center rounded border px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide ${TAG_COLOR[bullet.tag]}`}
                  >
                    {bullet.tag}
                  </span>
                  <p className="text-sm leading-relaxed text-fg-muted">
                    {bullet.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
