import SectionHeader from "@/components/SectionHeader";
import { skills } from "@/lib/data";

const GROUPS: { key: string; label: string; items: string[] }[] = [
  { key: "languages", label: "languages", items: skills.languages },
  { key: "backend", label: "backend_and_frameworks", items: skills.backend },
  { key: "data", label: "data_and_search", items: skills.data },
  { key: "infra", label: "infra_and_observability", items: skills.infra },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16">
      <SectionHeader command="cat skills.json" />

      <div className="mt-6 rounded-lg border border-border bg-panel/40 overflow-hidden">
        <div className="flex items-center gap-2 border-b border-border-soft bg-bg-raised/60 px-4 py-2.5 sm:px-5">
          <span className="font-mono text-xs text-fg-dim">skills.json</span>
        </div>

        <div className="p-4 sm:p-6 font-mono text-[13px] leading-relaxed">
          <div className="text-fg-dim">{"{"}</div>
          {GROUPS.map((group, gi) => (
            <div key={group.key} className="pl-4">
              <div>
                <span className="text-teal">&quot;{group.label}&quot;</span>
                <span className="text-fg-dim">: [</span>
              </div>
              <div className="flex flex-wrap gap-1.5 py-2 pl-4">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-border bg-bg-raised/60 px-2 py-0.5 text-amber transition-colors hover:border-amber/50 hover:bg-amber/10"
                  >
                    &quot;{item}&quot;
                  </span>
                ))}
              </div>
              <div className="text-fg-dim">
                ]{gi < GROUPS.length - 1 ? "," : ""}
              </div>
            </div>
          ))}
          <div className="text-fg-dim">{"}"}</div>
        </div>
      </div>
    </section>
  );
}
