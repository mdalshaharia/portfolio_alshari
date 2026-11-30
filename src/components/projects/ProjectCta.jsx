// components/project/ProjectCta.jsx
import Link from "next/link";
import { heroContent } from "../../data/siteData";
import { Container } from "../details/ui";

export default function ProjectCta() {
  return (
    <section className="mt-20 pb-20">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 rounded-[6px] bg-[var(--brown)] p-8 text-[var(--cream)] sm:p-12 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] opacity-60">Next step</p>
            <h2 className="font-display mt-3 max-w-xl text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] tracking-[-0.035em]">
              Need something like this?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={heroContent.primaryCta.href}
              className="rounded-[3px] bg-[var(--cream)] px-5 py-2.5 text-[13px] font-semibold text-[var(--brown)] transition-colors hover:bg-white"
            >
              {heroContent.primaryCta.label}
            </Link>
            <Link
              href="/projects"
              className="rounded-[3px] border border-[rgba(240,238,232,0.3)] px-5 py-2.5 text-[13px] transition-colors hover:border-[var(--cream)]"
            >
              More projects
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}