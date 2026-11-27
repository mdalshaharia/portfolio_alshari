// app/page.js
// import Hero from "../components/Hero";

import Hero from "@/components/Hero/Hero";
import Navbar from "@/components/Navbar/Navbar";
import ProjectShowcase from "@/components/ProjectShowcase/ProjectShowcase";
import ServicesChapter from "@/components/Services/ServicesChapter";

export default function HomePage() {
  return (
    <main>
      <Navbar></Navbar>
      <Hero />
      <ServicesChapter></ServicesChapter>
      <ProjectShowcase></ProjectShowcase>
    </main>
  );
}