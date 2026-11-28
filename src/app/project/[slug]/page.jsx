// app/projects/[slug]/page.js
import { notFound } from "next/navigation";
import { siteConfig } from "../../../data/siteData";
import { getProject } from "../../../lib/projects";
import { Container } from "../../../components/project/ui";
import ProjectHeader, { ProjectCover } from "../../../components/project/ProjectHeader";
import GlanceBar from "../../../components/project/GlanceBar";
import ResultsStrip from "../../../components/project/ResultsStrip";
import ProjectStory from "../../../components/project/ProjectStory";
import ProjectSidebar from "../../../components/project/ProjectSidebar";
import Gallery from "../../../components/project/Gallery";
import ProjectCta from "../../../components/project/ProjectCta";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProject(slug);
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
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <main>
      <ProjectHeader project={project} />
      <GlanceBar project={project} />
      <ProjectCover project={project} />
      <ResultsStrip results={project.results} />

      <Container className="mt-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
          {/* On phones the stack/team card comes first so it's seen at a glance */}
          <div className="order-2 lg:order-1">
            <ProjectStory project={project} />
          </div>
          <div className="order-1 lg:order-2">
            <ProjectSidebar project={project} />
          </div>
        </div>
      </Container>

      <Gallery images={project.gallery} title={project.title} />
      <ProjectCta />
    </main>
  );
}