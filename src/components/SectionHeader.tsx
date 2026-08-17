export default function SectionHeader({ command }: { command: string }) {
  return (
    <div className="flex items-center gap-2 font-mono text-xs sm:text-sm">
      <span className="text-fg-dim">$</span>
      <span className="text-fg-muted">{command}</span>
    </div>
  );
}
