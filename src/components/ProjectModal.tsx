import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, GithubLogo, ArrowUpRight } from "@phosphor-icons/react";
import type { Project } from "../types";
import ProjectVisual from "./ProjectVisual";

interface Props {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (project) {
      previousActiveElement.current = document.activeElement as HTMLElement;
      document.body.style.overflow = "hidden";
      setTimeout(() => modalRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = "";
      previousActiveElement.current?.focus();
    }
    return () => { document.body.style.overflow = ""; };
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && modalRef.current && project) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, a, input, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#193126]/70 p-4 backdrop-blur-md"
        >
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`Detalles del proyecto ${project.title}`}
            className="relative w-full max-w-2xl overflow-hidden border border-[#193126]/15 bg-[#f8f5ee] p-6 text-[#193126] shadow-2xl md:p-8 max-h-[90dvh] overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#193126]/15 bg-[#f4f1e9] text-[#526358] transition-all hover:text-[#193126]"
              aria-label="Cerrar modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-6">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#547763]">
                  {project.category}
                </span>
                <h3 className="font-display mt-1 text-3xl text-[#193126] md:text-4xl">
                  {project.title}
                </h3>
              </div>

              <div className="overflow-hidden border border-[#193126]/15">
                <ProjectVisual project={project} large />
              </div>

              <div className="space-y-4">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[#607066]">
                  SOBRE EL PROYECTO
                </h4>
                <p className="text-sm leading-relaxed text-[#526358]">
                  {project.longDescription}
                </p>
                {project.outcome && (
                  <p className="border-l-2 border-[#789582] pl-3 text-sm leading-relaxed text-[#426b56]">
                    {project.outcome}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[#607066]">
                  STACK TECNOLÓGICO
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#193126]/15 px-3 py-1 font-mono text-xs text-[#526358]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800/60 flex items-center gap-4">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-sm font-medium text-zinc-200 transition-colors cursor-pointer"
                  >
                    <GithubLogo className="w-4 h-4" />
                    Ver Código
                  </a>
                )}
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-sm font-medium text-zinc-950 transition-colors cursor-pointer"
                  >
                    Demo en Vivo
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
