// data/aboutData.js
// Everything on the About page lives here. Replace the placeholder text with your own;
// the components never need to change. Delete a whole section's array to hide that section.
//
// Name, role, email, location and social links come from data/siteData.js.

export const about = {
  // Intro
  headline: "A designer and developer with an engineering mindset.",
  intro: [
    "I design and build clean, fast websites and web apps for businesses and organisations. My background shapes how I work: start with a solid structure, plan carefully, and build things that last.",
    "I've built websites and tools for engineering organisations and student associations, handling the whole job from design to launch.",
  ],
  photo: { src: "/profile-pic.png", alt: "Portrait of Alshari" }, // put the file in public/images/about/
  cv: "", // e.g. "/alshari-cv.pdf" (file in public/). Leave empty to hide the button.

  // Quick facts strip (remove any line you don't want)
  facts: [
    { label: "Based in", value: "Your City, Country" },
    { label: "Role", value: "Web designer & developer" },
    { label: "Experience", value: "3+ years" },
    { label: "Languages", value: "Bangla, English" },
    { label: "Availability", value: "Open to new projects" },
  ],

  // What I do (4 columns works best)
  services: [
    { title: "Web design", text: "Clear structure, strong typography and layouts that feel calm and considered." },
    { title: "Full-stack development", text: "Fast, dependable builds from interface to database." },
    { title: "Web apps & dashboards", text: "Portals and tools that simplify daily work." },
    { title: "Organisation sites", text: "Community and event sites that are easy to run." },
  ],

  // Skills, grouped
  skills: [
    { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "JavaScript", "HTML & CSS"] },
    { label: "Backend", items: ["Node.js", "Express", "REST APIs", "Firebase Auth"] },
    { label: "Database", items: ["MongoDB"] },
    { label: "Design & tools", items: ["Figma", "Git & GitHub", "Vercel"] },
  ],

  // Experience and education (newest first). Delete either array to hide it.
  experience: [
    {
      period: "2025 – Present",
      title: "Freelance web designer & developer",
      place: "Self-employed",
      text: "Websites and web apps for engineering organisations and small businesses.",
    },
    {
      period: "2023 – 2026",
      title: "Web developer",
      place: "Civil Engineering Student & Prefessional Alliance (CESPA)",
      text: "Built and maintained the association's website, events and membership features.",
    },
  ],
  education: [
    {
      period: "2022 – Present",
      title: "B.Sc. in Civil Engineering",
      place: "GSTU",
      text: "Transportation engineering coursework alongside web development projects.",
    },
  ],
};