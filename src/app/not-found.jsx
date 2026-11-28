// app/projects/[slug]/not-found.js
import Link from "next/link";

export const metadata = { title: "Project not found" };

export default function ProjectNotFound() {
  return (
    <main className="grid min-h-[80vh] place-items-center px-6 text-center">
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--brown-soft)]">404</p>
        <h1 className="font-display mt-3 text-[clamp(3rem,8vw,6rem)] leading-[0.95] tracking-[-0.04em]">
          Project not found
        </h1>
        <p className="mt-4 text-[14px] text-[var(--brown-soft)]">It may have moved, or the link is wrong.</p>
        <Link
          href="/#work"
          className="mt-8 inline-flex rounded-[3px] bg-[var(--brown)] px-5 py-2.5 text-[13px] font-semibold text-[var(--cream-light)] transition-colors hover:bg-[#3a3123]"
        >
          See all projects
        </Link>
      </div>
    </main>
  );
}