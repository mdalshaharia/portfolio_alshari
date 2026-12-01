// app/projects/[slug]/page.js
import { notFound } from "next/navigation";
import { siteConfig } from "@/data/siteData";
import { getProduct } from "@/hooks/fetchProduct";
import ProjectHeader, { ProjectCover } from "@/components/details/ProjectHeader";
import GlanceBar from "@/components/details/GlanceBar";
import ProjectSidebar from "@/components/details/ProjectSidebar";
import Gallery from "@/components/details/Gallery";
import { Container } from "@/components/details/ui";
import ThemeScope from "@/components/utils/ThemeScope";

// Project pages are generated from runtime slugs, so they block rather than
// prerendering a static shell.
export const instant = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProduct(slug);
  if (!project) return { title: "Project not found" };

  const title = project.seo?.title || `${project.title} | ${siteConfig.name}`;
  const description = project.seo?.description || project.summary;
  const cover = project.cover?.src;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      // social previews need an absolute URL
      ...(cover?.startsWith("http") && { images: [cover] }),
    },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = await getProduct(slug);
  if (!project) notFound();

  return (
    <ThemeScope>
      <main>
        <ProjectHeader project={project} />
        <Container className="mt-12">
          <ProjectSidebar project={project} />
        </Container>
        {/* <GlanceBar project={project} /> */}
        <ProjectCover project={project} />


        <Gallery images={project.gallery ?? []} title={project.title} />
      </main>
    </ThemeScope>
  );
}
