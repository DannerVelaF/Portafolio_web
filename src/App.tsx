import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import DevStack from "./components/DevStack";
import Solutions from "./components/Solutions";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectModal from "./components/ProjectModal";
import BackToTop from "./components/BackToTop";
import LoadingScreen from "./components/LoadingScreen";
import type { Project } from "./types";

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <LoadingScreen />
      <div className="relative min-h-[100dvh] overflow-x-hidden bg-[#f4f1e9] text-[#193126]">
      <div className="grain-bg" />
      <Header />
        <main>
          <Hero />
          <About />
          <DevStack />
          <Solutions />
          <Projects onSelect={setSelectedProject} />
          <Experience />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </>
  );
}
