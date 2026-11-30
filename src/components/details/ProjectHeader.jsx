// components/project/ProjectHeader.jsx
import Link from "next/link";
import SafeImage from "./SafeImage";
import AdminEditLink from "@/components/admin/AdminEditLink";
import { Container, Eyebrow, Pill, StatusBadge } from "./ui";

const btnPrimary =
  "inline-flex items-center gap-2 rounded-[3px] bg-[var(--brown)] px-5 py-2.5 text-[13px] font-semibold text-[var(--cream-light)] transition-colors hover:bg-[#3a3123]";
const btnGhost =
  "inline-flex items-center gap-2 rounded-[3px] border border-[var(--line)] px-5 py-2.5 text-[13px] text-[var(--brown)] transition-colors hover:border-[var(--brown)]";

export default function ProjectHeader({ project }) {
  const { title, tagline, summary, category, year, status, featured } = project;
  const links = project.links ?? {};

  return (
    <header className="pt-28 sm:pt-32">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/projects"
            className="inline-flex text-[12px] text-[var(--brown-soft)] transition-colors hover:text-[var(--brown)]"
          >
            ← All projects
          </Link>
          <AdminEditLink slug={project.slug} />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-14">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <Eyebrow>
                {category}
                {year ? ` · ${year}` : ""}
              </Eyebrow>
              {status && <StatusBadge status={status} />}
              {featured && <Pill>Featured</Pill>}
            </div>
            <h1 className="font-display mt-5 text-[clamp(3rem,9vw,8rem)] leading-[0.9] tracking-[-0.045em] text-[var(--brown)]">
              {title}
            </h1>
            {tagline && (
              <p className="font-display mt-4 text-[clamp(1.35rem,2.6vw,2.1rem)] leading-tight tracking-[-0.02em] text-[var(--brown-soft)]">
                {tagline}
              </p>
            )}
          </div>

          <div>
            <p className="text-[15px] leading-relaxed">{summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {links.live && (
                <a href={links.live} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                  Visit live site ↗
                </a>
              )}
              {links.repo && (
                <a href={links.repo} target="_blank" rel="noopener noreferrer" className={btnGhost}>
                  View source ↗
                </a>
              )}
              {!links.live && !links.repo && (
                <Link href="/#contact" className={btnPrimary}>
                  Discuss a similar project
                </Link>
              )}
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}

// Shown below the quick-facts strip so the key info is visible without scrolling
export function ProjectCover({ project }) {
  const { title, cover } = project;
  return (
    <Container className="mt-10">
      <div className="aspect-[16/9] overflow-hidden rounded-[6px] border border-[var(--line)] bg-[#c9b596]">
        <SafeImage src={cover?.src} alt={cover?.alt || `${title} preview`} label={title} priority />
      </div>
    </Container>
  );
}