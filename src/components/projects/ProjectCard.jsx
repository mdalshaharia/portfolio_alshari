// components/projects/ProjectCard.jsx
import Link from "next/link";
import SafeImage from "../details/SafeImage";

const badge =
  "rounded-[3px] bg-[rgba(251,247,236,0.94)] px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--brown)]";

export default function ProjectCard({ project, priority = false }) {
  const { slug, title, summary, category, year, status, featured, cover, stack = {} } = project;

  const tech = Object.values(stack).flat();
  const shown = tech.slice(0, 3);
  const extra = tech.length - shown.length;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[6px] border border-[var(--line)] bg-[var(--cream)] transition-colors focus-within:border-[var(--brown)] hover:border-[var(--brown)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#E4DCC8]">
        <SafeImage
          src={cover?.src}
          alt={cover?.alt || `${title} preview`}
          label={title}
          priority={priority}
          className="transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {featured && <span className={badge}>Featured</span>}
          {status && <span className={badge}>{status}</span>}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--brown-soft)]">
          {category}
          {year ? ` · ${year}` : ""}
        </p>

        <h3 className="font-display mt-2 text-[32px] leading-[1] tracking-[-0.02em] text-[var(--brown)]">
          {/* the ::after covers the whole card, so the entire card is one big link */}
          <Link
            href={`/projects/${slug}`}
            className="outline-none after:absolute after:inset-0 after:content-['']"
          >
            {title}
          </Link>
        </h3>

        <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-[var(--brown-soft)]">{summary}</p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          {shown.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5">
              {shown.map((item) => (
                <li key={item} className="rounded-[3px] border border-[var(--line)] bg-[#FBF7EC]/60 px-2 py-0.5 text-[11px]">
                  {item}
                </li>
              ))}
              {extra > 0 && <li className="px-1 py-0.5 text-[11px] text-[var(--brown-soft)]">+{extra}</li>}
            </ul>
          ) : (
            <span />
          )}
          <span
            aria-hidden="true"
            className="shrink-0 text-[13px] font-medium text-[var(--brown)] transition-transform group-hover:translate-x-0.5"
          >
            View →
          </span>
        </div>
      </div>
    </article>
  );
}
