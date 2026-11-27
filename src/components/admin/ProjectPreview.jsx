// components/admin/ProjectPreview.jsx
// Live preview: updates as you type, so you can see the card before you publish.

import { siteConfig } from "@/data/siteData";

// import { siteConfig } from "../../data/siteData";

function Badge({ children }) {
  return (
    <span className="rounded-[3px] bg-[rgba(248,247,243,0.92)] px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--brown)]">
      {children}
    </span>
  );
}

export default function ProjectPreview({ values }) {
  const title = values.title.trim() || "Project title";
  const summary = values.summary.trim() || "Your short summary appears here.";
  const stack = Object.values(values.stack).flat().slice(0, 5).join(", ");
  const cover = values.cover.src.trim();
  const slug = values.slug || "project-slug";

  const seoTitle = values.seo.title.trim() || `${title} | ${siteConfig.name}`;
  const seoDescription = values.seo.description.trim() || summary;

  return (
    <div className="grid gap-4">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--brown-soft)]">Live preview</p>

      {/* Portfolio card */}
      <article className="overflow-hidden rounded-[6px] border border-[var(--line)] bg-[var(--cream-light)]">
        <div className="relative aspect-[16/10] bg-[#c9b596]">
          {cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={cover} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full place-items-center text-[12px] text-[#6b5d44]">[Project screenshot]</div>
          )}
          <div className="absolute left-3 top-3 flex gap-1.5">
            {values.featured && <Badge>Featured</Badge>}
            <Badge>{values.status}</Badge>
          </div>
        </div>

        <div className="p-5">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--brown-soft)]">
            {values.category} · {values.year || "Year"}
          </p>
          <h3 className="font-display mt-2 text-[40px] leading-[0.95] tracking-[-0.03em] text-[var(--brown)]">{title}</h3>
          <p className="mt-3 line-clamp-4 text-[13px] leading-relaxed text-[var(--brown-soft)]">{summary}</p>

          <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-[var(--line)] pt-4 text-[12px]">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown-soft)]">Role</dt>
              <dd className="mt-1">{values.role.trim() || "—"}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.18em] text-[var(--brown-soft)]">Stack</dt>
              <dd className="mt-1">{stack || "—"}</dd>
            </div>
          </dl>

          <span className="mt-5 inline-flex items-center gap-2 rounded-[3px] bg-[var(--brown)] px-4 py-2 text-[12px] font-semibold text-[var(--cream-light)]">
            View project →
          </span>
        </div>
      </article>

      {/* Search result preview */}
      <div className="rounded-[6px] border border-[var(--line)] bg-[var(--cream-light)] p-4">
        <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[var(--brown-soft)]">Search result</p>
        <p className="truncate text-[11px] text-[var(--brown-soft)]">yoursite.com › projects › {slug}</p>
        <p className="mt-0.5 truncate text-[16px] text-[#2f5d8a]">{seoTitle}</p>
        <p className="mt-0.5 line-clamp-2 text-[12px] text-[var(--brown-soft)]">{seoDescription}</p>
      </div>
    </div>
  );
}