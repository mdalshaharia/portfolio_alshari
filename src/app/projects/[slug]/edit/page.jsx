import { notFound } from "next/navigation";
import ProjectForm from "@/components/admin/ProjectForm";
import { getProduct } from "@/hooks/fetchProduct";

export const metadata = {
  title: "Edit project | Admin",
  robots: { index: false, follow: false },
};

// Admin edit pages are per-project and must read runtime params, so they block
// instead of being prerendered as a static shell.
export const instant = false;

export default async function EditProjectPage({ params }) {
  const { slug } = await params;
  const project = await getProduct(slug);
  if (!project) notFound();

  // Mongo documents hold ObjectId/Date values; hand the client plain JSON only.
  const plain = JSON.parse(JSON.stringify(project));

  return (
    <main className="min-h-screen">
      <ProjectForm key={plain._id ?? plain.slug} project={plain} />
    </main>
  );
}
