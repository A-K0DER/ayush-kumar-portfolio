export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border-soft">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <p className="font-mono text-xs text-fg-dim">
          <span className="text-teal">ayush@kumar</span>
          <span className="text-fg-dim">:~$ </span>
          echo &quot;built with Next.js, deployed on Cloudflare Pages · © {year}&quot;
          <span className="cursor-blink" aria-hidden="true" />
        </p>
      </div>
    </footer>
  );
}
