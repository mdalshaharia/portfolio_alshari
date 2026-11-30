// components/about/AboutCta.jsx
import { siteConfig, socialLinks } from "../../data/siteData";
import { Container } from "../details/ui";

export default function AboutCta() {
  return (
    <section aria-labelledby="contact-title" className="mt-20 pb-20">
      <Container>
        <div className="rounded-[6px] bg-[var(--brown)] p-8 text-[var(--cream)] sm:p-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] opacity-60">{siteConfig.availability}</p>
          <h2
            id="contact-title"
            className="font-display mt-3 max-w-2xl text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] tracking-[-0.035em]"
          >
            Let&apos;s build something good together.
          </h2>

          <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <a
              className="font-display w-fit border-b border-[rgba(240,238,232,0.35)] text-[clamp(1.4rem,3vw,2.25rem)] tracking-[-0.02em] transition-colors hover:border-[var(--cream)]"
            >
              mdshahriar376@gmail.com
            </a>

            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-b border-[rgba(240,238,232,0.3)] pb-0.5 text-[13px] transition-colors hover:border-[var(--cream)]"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
