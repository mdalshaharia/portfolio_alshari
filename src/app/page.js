// app/page.js

import Footer from "@/components/Footer/Footer";
import Hero from "@/components/Hero/Hero";
import Navbar from "@/components/Navbar/Navbar";
import Objectives from "@/components/Objectives/Objectives";
import Services from "@/components/profile/Services";
import ProjectShowcase from "@/components/ProjectShowcase/ProjectShowcase";
import Reveal from "@/components/utils/Reveal";
import { about } from "@/data/aboutData";
import ThemeScope from "@/components/utils/ThemeScope";

export default function HomePage() {
  return (
    <ThemeScope>
      <Navbar />
      <main>
        <Hero />
        <Reveal>
          <Services services={about.services} />
        </Reveal>
        <Reveal>
          <ProjectShowcase />
        </Reveal>
        <Objectives />
      </main>
      <Footer />
    </ThemeScope>
  );
}
