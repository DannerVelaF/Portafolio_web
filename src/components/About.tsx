import { motion } from "motion/react";
import { User } from "@phosphor-icons/react";

export default function About() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute top-10 right-0 w-80 h-80 rounded-full bg-violet-500/10 blur-[110px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-fuchsia-500/10 blur-[90px] pointer-events-none" />
      <section id="sobre-mi" className="relative max-w-6xl mx-auto px-6 py-24 scroll-mt-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <User className="w-5 h-5" />
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
              Sobre Mí
            </h2>
          </div>
          <div className="space-y-4 text-zinc-400 leading-relaxed">
            <p className="text-base">
              Aquí va tu descripción personal. Cuenta quién eres, qué te
              apasiona, tu experiencia y lo que buscas en tu carrera.
            </p>
            <p className="text-base">
              Puedes hablar de tu enfoque como desarrollador, tus valores
              profesionales, y lo que te diferencia.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
    </div>
  );
}
