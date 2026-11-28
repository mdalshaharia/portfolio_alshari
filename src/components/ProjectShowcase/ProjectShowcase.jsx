import { getproducts } from "@/hooks/fetchProduct";
import ProjectCarousel from "./ProjectCarousel";

/* Shown while the API is unreachable or the collection is empty. */
const FALLBACK_PROJECTS = [
  {
    title: "CESPA Website",
    description:
      "The official website of the Civil Engineering Association of Students & Professionals at GSTU. It brings events, news and membership into one clean, easy-to-manage place.",
    role: "Design & development",
    stack: "React, Tailwind, MongoDB",
    href: "/projects/cespa",
    image: null,
  },
  {
    title: "Project Two",
    description: "Short description of what this project is and who it helps.",
    role: "Design & development",
    stack: "Next.js, Tailwind",
    href: "/projects/two",
    image: null,
  },
  {
    title: "Project Three",
    description: "Short description of what this project is and who it helps.",
    role: "Development",
    stack: "React, Node.js",
    href: "/projects/three",
    image: null,
  },
];

const SHOWCASE_LIMIT = 3;

function toShowcase(item) {
  const stack = Object.values(item?.stack ?? {})
    .flat()
    .filter(Boolean)
    .join(", ");

  return {
    title: item?.title || "",
    description: item?.summary || item?.tagline || "",
    role: item?.role || "Design & development",
    stack,
    href:
      item?.links?.caseStudy ||
      (item?.slug ? `/projects/${item.slug}` : "/#work"),
    image: item?.cover?.src
      ? { src: item.cover.src, alt: item.cover.alt || item.title || "Project cover" }
      : null,
  };
}

export default async function ProjectShowcase() {
  let projects = [];

  try {
    const data = await getproducts({ sort: "newest", limit: SHOWCASE_LIMIT });
    projects = data.map(toShowcase).filter((p) => p.title && p.description);
  } catch {
    projects = [];
  }

  return (
    <ProjectCarousel
      projects={projects.length ? projects : FALLBACK_PROJECTS}
    />
  );
}
