// app/admin/page.jsx
// Admin hub: quick access to adding and editing projects.
import Link from "next/link";
import { getproducts } from "@/hooks/fetchProduct";
import { Container, Eyebrow } from "@/components/details/ui";
import SafeImage from "@/components/details/SafeImage";
import SignOutButton from "@/components/admin/SignOutButton";

export const metadata = {
  title: "Admin | Portfolio",
  robots: { index: false, follow: false },
};

// The list is read at request time so newly added projects show up right away.
export const instant = false;

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-[3px] bg-[var(--brown)] px-5 py-2.5 text-[13px] font-semibold text-[var(--cream-light)] transition-colors hover:bg-[#3a3123]";
const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-[3px] border border-[var(--line)] px-5 py-2.5 text-[13px] text-[var(--brown)] transition-colors hover:border-[var(--brown)]";
const btnSmall =
  "rounded-[3px] border border-[var(--line)] px-3 py-1.5 text-[12px] text-[var(--brown)] transition-colors hover:border-[var(--brown)]";

const projectKey = (project) => project?._id?.toString?.() || project?.id || project?.slug;

export default async function AdminPage() {
  let projects = [];
  try {
    projects = await getproducts({ limit: 100 });
  } catch {
    projects = [];
  }

  return (
    <main className="min-h-screen pb-24">
      <Container className="pt-28 sm:pt-32">
        <header className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Admin</Eyebrow>
            <h1 className="font-display mt-3 text-[clamp(2.75rem,7vw,5rem)] leading-[0.95] tracking-[-0.04em]">
              Dashboard
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[var(--brown-soft)]">
              Add, edit and review the projects shown on your portfolio. Your admin key is required only when
              saving or uploading.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link href="/" className={btnGhost}>
              View site
            </Link>
            <Link href="/admin/projects/new" className={btnPrimary}>
              Add project
            </Link>
            <SignOutButton className={btnGhost} />
          </div>
        </header>

        <section
          aria-labelledby="admin-projects-title"
          className="mt-12 overflow-hidden rounded-[6px] border border-[var(--line)] bg-[var(--cream-light)]"
        >
          <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-3.5">
            <h2
              id="admin-projects-title"
              className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--brown-soft)]"
            >
              Projects
            </h2>
            <p className="text-[12px] tabular-nums text-[var(--brown-soft)]">
              {projects.length} {projects.length === 1 ? "project" : "projects"}
            </p>
          </div>

          {projects.length === 0 ? (
            <div className="grid place-items-center px-6 py-20 text-center">
              <div>
                <p className="font-display text-[clamp(1.75rem,3vw,2.25rem)] leading-none tracking-[-0.02em]">
                  No projects yet
                </p>
                <p className="mt-3 text-[13px] text-[var(--brown-soft)]">
                  Add your first project to start filling the portfolio.
                </p>
                <Link href="/admin/projects/new" className={`${btnPrimary} mt-6`}>
                  Add your first project
                </Link>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--line)]">
              {projects.map((project) => (
                <li
                  key={projectKey(project)}
                  className="flex flex-wrap items-center gap-4 px-4 py-3.5 sm:px-5"
                >
                  <div className="h-14 w-20 shrink-0 overflow-hidden rounded-[4px] border border-[var(--line)] bg-[#c9b596]">
                    <SafeImage
                      src={project.cover?.src}
                      alt=""
                      label={project.title}
                      className="text-[10px]"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="font-display block truncate text-[22px] leading-tight tracking-[-0.02em] transition-colors hover:text-[var(--brown-soft)]"
                    >
                      {project.title}
                    </Link>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[var(--brown-soft)]">
                      {project.category}
                      {project.year ? ` · ${project.year}` : ""}
                      {project.status ? ` · ${project.status}` : ""}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <Link href={`/projects/${project.slug}`} className={btnSmall}>
                      View
                    </Link>
                    <Link href={`/projects/${project.slug}/edit`} className={btnSmall}>
                      Edit
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </Container>
    </main>
  );
}
