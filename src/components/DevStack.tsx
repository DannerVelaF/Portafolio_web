import { motion } from "motion/react";
import { Browsers, Cpu, Database, Sparkle } from "@phosphor-icons/react";

const STACK_CATEGORIES = [
  {
    id: "frontend",
    icon: Browsers,
    title: "Frontend & UI",
    description: "Interfaces modernas y reactivas con componentes reutilizables.",
    items: [
      { name: "React", color: "text-sky-400", bg: "bg-sky-500/10 border-sky-500/20" },
      { name: "Tailwind CSS", color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/20" },
    ],
  },
  {
    id: "backend",
    icon: Cpu,
    title: "Backend",
    description: "APIs robustas, lógica de negocio y servicios escalables.",
    items: [
      { name: "Laravel", color: "text-red-400", bg: "bg-red-500/10 border-red-500/20" },
      { name: "Java", color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
      { name: "Spring Boot", color: "text-green-400", bg: "bg-green-500/10 border-green-500/20" },
      { name: "Python", color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20" },
      { name: "Kotlin", color: "text-violet-400", bg: "bg-violet-500/10 border-violet-500/20" },
    ],
  },
  {
    id: "databases",
    icon: Database,
    title: "Base de Datos & Análisis",
    description: "Modelado, consultas y visualización de datos.",
    items: [
      { name: "MySQL", color: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/20" },
      { name: "Navicat", color: "text-zinc-300", bg: "bg-zinc-500/10 border-zinc-500/20" },
      { name: "Power BI", color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20" },
    ],
  },
  {
    id: "ai-tools",
    icon: Sparkle,
    title: "IA & Herramientas",
    description: "Productividad aumentada con inteligencia artificial y utilidades.",
    items: [
      { name: "OpenCode + DeepSeek", color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
      { name: "ChatGPT", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
      { name: "Git", color: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/20" },
      { name: "VS Code", color: "text-sky-400", bg: "bg-sky-500/10 border-sky-500/20" },
      { name: "Android Studio", color: "text-green-400", bg: "bg-green-500/10 border-green-500/20" },
    ],
  },
];

export default function DevStack() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute top-20 -left-20 w-72 h-72 rounded-full bg-blue-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-96 h-96 rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none" />
      <section id="stack" className="relative max-w-6xl mx-auto px-6 py-24 scroll-mt-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-3">
          Stack de Desarrollo
        </h2>
        <p className="text-zinc-400 max-w-lg">
          Tecnologías, herramientas e inteligencia artificial que integro en mi
          flujo de trabajo diario para construir productos sólidos.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {STACK_CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="group relative rounded-2xl border border-zinc-900 bg-zinc-900/20 p-6 md:p-8 hover:bg-zinc-900/40 hover:border-zinc-800 transition-all duration-300 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                <cat.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">
                  {cat.title}
                </h3>
                <p className="text-xs text-zinc-500 font-mono">
                  {cat.description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {cat.items.map((item) => (
                <span
                  key={item.name}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold font-mono tracking-wide whitespace-nowrap ${item.color} ${item.bg} border`}
                >
                  {item.name}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
    </div>
  );
}
