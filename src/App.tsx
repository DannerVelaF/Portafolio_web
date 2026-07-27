import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import DevStack from "./components/DevStack";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectModal from "./components/ProjectModal";
import type { Project } from "./types";

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="relative min-h-[100dvh] bg-zinc-950 text-zinc-100 overflow-x-hidden motion-safe:*:transition-all">
      <div className="grain-bg" />
      <Header />
      <main>
        <Hero />
        <About />
        <DevStack />
        <Projects onSelect={setSelectedProject} />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
