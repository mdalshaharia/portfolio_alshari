// app/projects/page.js
import { Suspense } from "react";
import { getproducts } from "../../hooks/fetchProduct";
import { Container, Eyebrow } from "../../components/details/ui";
import ProjectsExplorer from "../../components/projects/ProjectsExplorer";
import ThemeScope from "../../components/utils/ThemeScope";

export const metadata = {
  title: "Projects | alshari",
  description: "Websites, web apps and dashboards I've designed and built.",
};

// Shown for a moment while the page reads the ?search= from the URL
function ExplorerSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="h-[54px] max-w-[620px] rounded-[4px] bg-[var(--line)]/50" />
      <div className="mt-8 h-[420px] rounded-[6px] bg-[var(--line)]/30" />
    </div>
  );
}

// The explorer filters and paginates on the client, so load the full list here.
const EXPLORER_LIMIT = 100;

export default async function ProjectsPage() {
  const projects = await getproducts({ limit: EXPLORER_LIMIT });

  return (
    <ThemeScope>
      <main>
        <Container className="pb-24 pt-28 sm:pt-32">
          <Eyebrow>Selected work</Eyebrow>
          <h1 className="font-display mt-4 text-[clamp(3.5rem,10vw,8rem)] leading-[0.92] tracking-[-0.03em] text-[var(--brown)]">
            Projects
          </h1>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[var(--brown-soft)]">
            Websites, web apps and dashboards, designed and built with care. Search or pick a category to find what
            you&apos;re looking for.
          </p>

          <div className="mt-10">
            <Suspense fallback={<ExplorerSkeleton />}>
              <ProjectsExplorer projects={projects} />
            </Suspense>
          </div>
        </Container>
      </main>
    </ThemeScope>
  );
}