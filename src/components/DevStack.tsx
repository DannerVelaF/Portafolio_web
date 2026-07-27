import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Browsers, Cpu, Database, Sparkle } from "@phosphor-icons/react";

const STACK_CATEGORIES = [
  {
    id: "frontend",
    icon: Browsers,
    title: "Frontend & UI",
    items: [
      { name: "React", description: "Armo interfaces interactivas y SPAs con componentes reutilizables" },
      { name: "Tailwind CSS", description: "Maquetación rápida sin ensuciarme con CSS personalizado" },
    ],
  },
  {
    id: "backend",
    icon: Cpu,
    title: "Backend",
    items: [
      { name: "Laravel", description: "Mis proyectos web los construyo acá, APIs REST con Eloquent y todo el ecosistema" },
      { name: "Java", description: "El día a día en Polybags, sistemas empresariales legacy y el módulo de costos de producción" },
      { name: "Spring Boot", description: "Cuando necesito APIs bien estructuradas con seguridad y escalabilidad" },
      { name: "Python", description: "Para procesar datos, limpiar datasets o automatizar tareas repetitivas" },
      { name: "Kotlin", description: "La app PolyApp para Android que estoy desarrollando para gestión en planta" },
    ],
  },
  {
    id: "databases",
    icon: Database,
    title: "Base de Datos & Análisis",
    items: [
      { name: "MySQL", description: "Motor de base de datos que uso en todos mis proyectos, tanto laborales como personales" },
      { name: "Navicat", description: "Para administrar bases visualmente, modelar tablas y exportar datos rápido" },
      { name: "Power BI", description: "Transformo datos empresariales en dashboards que realmente se usan para decidir" },
    ],
  },
  {
    id: "ai-tools",
    icon: Sparkle,
    title: "IA & Herramientas",
    items: [
      { name: "OpenCode + DeepSeek", description: "Desarrollo con IA directo desde la terminal, mi asistente principal" },
      { name: "ChatGPT", description: "Para investigar, debuggear o redactar documentación cuando necesito ayuda rápida" },
      { name: "Git", description: "Control de versiones con branching, tanto solo como en equipo" },
      { name: "VS Code", description: "Mi editor de cabecera para frontend y backend, con todo integrado" },
      { name: "Android Studio", description: "El IDE que uso para desarrollar y probar la app Android con emulador" },
    ],
  },
];

export default function DevStack() {
  const [activeCategory, setActiveCategory] = useState(STACK_CATEGORIES[0].id);
  const current = STACK_CATEGORIES.find((c) => c.id === activeCategory)!;

  return (
    <section id="stack" className="relative max-w-6xl mx-auto px-6 py-24 scroll-mt-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-1 h-6 bg-gradient-to-b from-emerald-400 to-emerald-600 rounded-full" />
          <span className="text-xs font-mono text-emerald-400 tracking-widest uppercase">
            Tecnologías
          </span>
        </div>
        <h2 className="section-heading mb-3">
          Stack de Desarrollo
        </h2>
        <p className="section-sub">
          Las herramientas que uso en el día a día para construir productos
          completos, desde la base de datos hasta el frontend.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 flex flex-col gap-2">
          {STACK_CATEGORIES.map((cat, i) => (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium text-left transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                  : "bg-zinc-900/20 border-zinc-900 text-zinc-400 hover:bg-zinc-900/40 hover:text-zinc-300"
              }`}
            >
              <cat.icon className="w-5 h-5 shrink-0" />
              {cat.title}
            </motion.button>
          ))}
        </div>

        <div className="md:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 md:p-8 h-[520px]"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <current.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {current.title}
                  </h3>
                  <p className="text-xs text-zinc-500 font-mono">
                    {current.items.length} herramientas
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 content-start">
                {current.items.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 flex flex-col gap-2"
                  >
                    <span className="self-start px-2.5 py-0.5 rounded-lg bg-zinc-900 border border-zinc-700 font-mono text-xs font-semibold text-zinc-200">
                      {item.name}
                    </span>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
