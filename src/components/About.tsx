import { motion } from "motion/react";
import { MapPin } from "@phosphor-icons/react";

export default function About() {
  return (
    <section id="sobre-mi" className="relative max-w-6xl mx-auto px-6 py-24 scroll-mt-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <MapPin className="w-5 h-5" />
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
            Sobre Mí
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="shrink-0"
          >
            <img
              src="https://avatars.githubusercontent.com/u/107875424?v=4"
              alt="Danner Alejandro Vela Fuentes"
              className="w-40 h-40 md:w-48 md:h-48 rounded-2xl border-2 border-zinc-800 object-cover"
            />
          </motion.div>

          <div className="space-y-4 text-zinc-400 leading-relaxed max-w-2xl">
            <p className="text-base">
              Soy <strong className="text-white">Danner Alejandro Vela Fuentes</strong>,
              desarrollador fullstack peruano apasionado por construir soluciones
              digitales completas. Trabajo con React, Laravel, Java, Spring Boot,
              Python y Kotlin, abarcando desde el frontend hasta la base de datos.
            </p>
            <p className="text-base">
              Actualmente desarrollo en <strong className="text-zinc-300">Polybags Perú</strong>{" "}
              (Jun 2025 — Presente), donde creo informes en Power BI, mantengo
              sistemas internos en Java 8 con MySQL, desarrollo una app móvil en
              Kotlin y automatizo procesos. También trabajo como freelancer en{" "}
              <strong className="text-zinc-300">BigTech Tecnología</strong>,
              mejorando sistemas existentes y creando nuevas soluciones a medida.
            </p>
            <p className="text-base">
              Me motiva resolver problemas reales con tecnología limpia y bien
              estructurada. Disfrunto tanto el diseño de arquitectura backend como
              la experiencia de usuario en el frontend.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
