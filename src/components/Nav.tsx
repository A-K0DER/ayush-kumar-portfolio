const TABS = [
  { href: "#experience", label: "experience.log" },
  { href: "#skills", label: "skills.json" },
  { href: "#contact", label: "contact.sh" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border-soft bg-bg/85 backdrop-blur-md">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex h-12 items-center justify-between gap-4">
          <a
            href="#top"
            className="flex items-center gap-3 shrink-0 group"
            aria-label="Back to top"
          >
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-red/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-green/70" />
            </span>
            <span className="font-mono text-xs sm:text-sm text-fg-muted group-hover:text-fg transition-colors">
              ayush@kumar<span className="text-fg-dim">:~$</span>
            </span>
          </a>
          <nav
            aria-label="Sections"
            className="flex items-center gap-1 overflow-x-auto font-mono text-xs sm:text-[13px]"
          >
            {TABS.map((tab) => (
              <a
                key={tab.href}
                href={tab.href}
                className="whitespace-nowrap rounded-t px-2.5 py-1.5 text-fg-muted border-b-2 border-transparent hover:text-teal hover:border-teal/50 transition-colors"
              >
                {tab.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
