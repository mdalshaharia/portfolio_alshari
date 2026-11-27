
import ProjectForm from "@/components/admin/ProjectForm";

export const metadata = {
  title: "Add project | Admin",
  robots: { index: false, follow: false }, // keep admin pages out of search engines
};

export default function NewProjectPage() {
  return (
    <main className="min-h-screen">
      <ProjectForm />
    </main>
  );
}