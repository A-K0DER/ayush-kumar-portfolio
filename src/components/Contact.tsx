import SectionHeader from "@/components/SectionHeader";
import { education, profile } from "@/lib/data";

const FIELDS = [
  { flag: "--email", value: profile.email, href: `mailto:${profile.email}` },
  {
    flag: "--phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s+/g, "")}`,
  },
  { flag: "--location", value: profile.location, href: undefined },
  {
    flag: "--linkedin",
    value: profile.linkedinLabel,
    href: profile.linkedin,
  },
  {
    flag: "--github",
    value: profile.githubLabel,
    href: profile.github,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16">
      <SectionHeader command="./contact.sh --help" />

      <div className="mt-6 rounded-lg border border-border bg-panel/40 overflow-hidden">
        <div className="p-4 sm:p-6 font-mono text-[13px] leading-relaxed">
          <div className="text-fg-dim">Usage: contact.sh [OPTIONS]</div>
          <div className="mt-4 space-y-2">
            {FIELDS.map((field) => (
              <div
                key={field.flag}
                className="grid grid-cols-[6.5rem_1fr] items-baseline gap-x-3 sm:grid-cols-[7rem_1fr]"
              >
                <span className="text-teal">{field.flag}</span>
                {field.href ? (
                  <a
                    href={field.href}
                    target={field.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      field.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="text-fg underline decoration-border underline-offset-4 hover:text-amber hover:decoration-amber transition-colors"
                  >
                    {field.value}
                  </a>
                ) : (
                  <span className="text-fg">{field.value}</span>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-border-soft pt-4 text-fg-dim">
            <span className="text-fg-muted"># education</span>
            <div className="mt-1.5 text-fg-muted">
              <span className="text-fg">{education.degree}</span> —{" "}
              {education.school}, {education.location}
              <span className="text-fg-dim"> ({education.date})</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
