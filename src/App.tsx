import { useState, useEffect } from "react";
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
  const [cursor, setCursor] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light") document.documentElement.classList.add("light");
  }, []);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <>
      <LoadingScreen />
      <div className="relative min-h-[100dvh] overflow-x-hidden">
      <div
        className="fixed inset-0 pointer-events-none z-0 transition-[background] duration-300"
        style={{
          background: `radial-gradient(600px at ${cursor.x}px ${cursor.y}px, rgba(5, 150, 105, 0.08), transparent 60%)`,
        }}
      />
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
