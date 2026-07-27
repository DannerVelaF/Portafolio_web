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
    <div className="relative overflow-hidden">
      <div className="absolute top-10 right-0 w-72 h-72 rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none" />
      <section id="experiencia" className="relative border-t border-zinc-900 bg-zinc-950/20 py-24 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-2">
              Trayectoria
            </h2>
            <p className="text-zinc-400">
              Mi camino profesional diseñando y optimizando aplicaciones en la web.
            </p>
          </motion.div>

          <div className="relative border-l border-zinc-800 pl-6 space-y-10 py-2 mt-12">
            {EXPERIENCES.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="relative group"
              >
                <div
                  className={`absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-emerald-500/10 group-hover:scale-125 transition-transform ${
                    exp.active
                      ? "bg-emerald-500"
                      : "bg-zinc-800 group-hover:bg-emerald-400"
                  }`}
                />
                <span
                  className={`font-mono text-xs font-semibold uppercase ${
                    exp.active ? "text-emerald-400" : "text-zinc-500"
                  }`}
                >
                  {exp.period}
                </span>
                <h3 className="text-lg font-semibold text-white mt-1">
                  {exp.title}
                </h3>
                <p className="text-zinc-400 text-sm mb-3">{exp.subtitle}</p>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      </section>
    </div>
  );
}
