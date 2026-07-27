import { motion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { PROJECTS_DATA } from "../data/projects";
import type { Project } from "../types";

interface Props {
  onSelect: (project: Project) => void;
}

export default function Projects({ onSelect }: Props) {
  return (
    <section id="proyectos" className="relative max-w-6xl mx-auto px-6 py-24 scroll-mt-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-1 h-6 bg-gradient-to-b from-emerald-400 to-emerald-600 rounded-full" />
          <span className="text-xs font-mono text-emerald-400 tracking-widest uppercase">
            Trabajo reciente
          </span>
        </div>
        <h2 className="section-heading mb-3">
          Proyectos Destacados
        </h2>
        <p className="section-sub">
          Una colección curada de sistemas de software que resuelven problemas
          del mundo real, construidos con precisión técnica y diseño centrado en
          el usuario.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROJECTS_DATA.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            onClick={() => onSelect(project)}
            className={`${project.gridSpan} group relative rounded-2xl border border-zinc-800/60 bg-zinc-900/20 hover:bg-zinc-900/40 hover:border-zinc-700 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between`}
          >
            <div className="relative aspect-video md:aspect-auto md:flex-grow overflow-hidden h-48 md:h-64">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:scale-110 group-hover:opacity-90 transition-all duration-700"
                loading="lazy"
              />
              <div className={`absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-60`} />
              <div className={`absolute inset-0 bg-gradient-to-b ${project.color} opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
            </div>

            <div className="p-6 flex flex-col justify-between relative">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono text-emerald-400 tracking-wider uppercase">
                    {project.category}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.tech.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-md bg-zinc-950 border border-zinc-800 font-mono text-[10px] text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
                {project.tech.length > 4 && (
                  <span className="px-2 py-0.5 rounded-md bg-zinc-950 border border-zinc-900 font-mono text-[10px] text-zinc-500">
                    +{project.tech.length - 4}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      </section>
  );
}
