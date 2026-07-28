import { motion } from "motion/react";

const EXPERIENCES = [
  {
    period: "Jun 2025 — Presente",
    title: "Fullstack Developer",
    subtitle: "Polybags Perú — Chiclayo",
    description:
      "Desarrollo de informes interactivos en Power BI para análisis y visualización de datos empresariales. Mantenimiento y mejora del sistema interno de gestión en Java 8 con MySQL, optimizando rendimiento y funcionalidades. Creación de una aplicación móvil en Kotlin para la gestión interna. Soporte técnico a usuarios, automatización de procesos e implementación de herramientas digitales.",
    active: true,
  },
  {
    period: "2025 — Presente",
    title: "Fullstack Developer Freelance",
    subtitle: "BigTech Tecnología — Remoto",
    description:
      "Mejora de sistemas existentes y desarrollo de nuevas soluciones de software a medida. Encargado de analizar requerimientos, proponer mejoras tecnológicas y entregar productos funcionales que optimicen los procesos del negocio.",
    active: true,
  },
];

export default function Experience() {
  return (
    <section id="experiencia" className="relative py-24 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="mb-14"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-6 bg-gradient-to-b from-emerald-400 to-emerald-600 rounded-full" />
              <span className="text-xs font-mono text-emerald-400 tracking-widest uppercase">
                Experiencia
              </span>
            </div>
            <h2 className="section-heading mb-3">
              Trayectoria
            </h2>
            <p className="section-sub">
              Mi camino profesional diseñando y optimizando aplicaciones en la web.
            </p>
          </motion.div>

          <div className="relative pl-9">
            <div className="absolute left-[15px] top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500/50 via-emerald-500/20 to-zinc-800" />

            {EXPERIENCES.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.15, duration: 0.4 }}
                className="relative pb-10 last:pb-0"
              >
                <div className="absolute -left-9 top-1">
                  <div className={`relative w-[15px] h-[15px] flex items-center justify-center`}>
                    <div className={`w-[15px] h-[15px] rounded-full border-2 ${
                      exp.active
                        ? "border-emerald-500 bg-emerald-500"
                        : "border-zinc-700 bg-zinc-900"
                    }`} />
                    {exp.active && (
                      <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-30" />
                    )}
                  </div>
                </div>

                <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/20 p-5 md:p-6 hover:bg-zinc-900/40 hover:border-zinc-700 transition-all duration-300">
                  <span className={`font-mono text-xs font-semibold uppercase tracking-wider ${
                    exp.active ? "text-emerald-400" : "text-zinc-500"
                  }`}>
                    {exp.period}
                  </span>
                  <h3 className="text-lg font-semibold text-white mt-1.5">
                    {exp.title}
                  </h3>
                  <p className="text-sm text-zinc-500 mb-3">
                    {exp.subtitle}
                  </p>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      </section>
  );
}
