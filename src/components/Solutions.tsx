import { motion } from "motion/react";
import { GlobeHemisphereWest, DeviceMobile, Cube, ChartBar, Gear } from "@phosphor-icons/react";

type Accent = "emerald" | "violet" | "amber" | "sky" | "rose";

interface SolutionAccent {
  bar: string;
  border: string;
  iconBg: string;
  iconText: string;
  badgeBorder: string;
  badgeText: string;
}

const ACCENTS: Record<Accent, SolutionAccent> = {
  emerald: {
    bar: "from-emerald-400 to-emerald-600",
    border: "group-hover:border-emerald-500/30",
    iconBg: "bg-emerald-500/10 border-emerald-500/20",
    iconText: "text-emerald-400",
    badgeBorder: "border-emerald-500/20",
    badgeText: "text-emerald-400",
  },
  violet: {
    bar: "from-violet-400 to-violet-600",
    border: "group-hover:border-violet-500/30",
    iconBg: "bg-violet-500/10 border-violet-500/20",
    iconText: "text-violet-400",
    badgeBorder: "border-violet-500/20",
    badgeText: "text-violet-400",
  },
  amber: {
    bar: "from-amber-400 to-amber-600",
    border: "group-hover:border-amber-500/30",
    iconBg: "bg-amber-500/10 border-amber-500/20",
    iconText: "text-amber-400",
    badgeBorder: "border-amber-500/20",
    badgeText: "text-amber-400",
  },
  sky: {
    bar: "from-sky-400 to-sky-600",
    border: "group-hover:border-sky-500/30",
    iconBg: "bg-sky-500/10 border-sky-500/20",
    iconText: "text-sky-400",
    badgeBorder: "border-sky-500/20",
    badgeText: "text-sky-400",
  },
  rose: {
    bar: "from-rose-400 to-rose-600",
    border: "group-hover:border-rose-500/30",
    iconBg: "bg-rose-500/10 border-rose-500/20",
    iconText: "text-rose-400",
    badgeBorder: "border-rose-500/20",
    badgeText: "text-rose-400",
  },
};

const SOLUTIONS = [
  {
    icon: GlobeHemisphereWest,
    title: "Web Apps",
    description: "Sistemas web completos con React + Laravel o Spring Boot, desde el frontend hasta la base de datos.",
    tech: ["React", "Laravel", "Spring Boot", "MySQL"],
    accent: "emerald" as Accent,
    featured: true,
  },
  {
    icon: DeviceMobile,
    title: "Apps Android",
    description: "Aplicaciones nativas en Kotlin para gestión interna, procesos operativos o herramientas de planta.",
    tech: ["Kotlin", "Android Studio"],
    accent: "violet" as Accent,
    featured: false,
  },
  {
    icon: Cube,
    title: "Sistemas Empresariales",
    description: "Módulos de costeo, inventarios y reportes en Java, mantenimiento o modernización de sistemas legacy.",
    tech: ["Java", "JSF", "PrimeFaces", "MySQL"],
    accent: "amber" as Accent,
    featured: false,
  },
  {
    icon: ChartBar,
    title: "Dashboards & BI",
    description: "Dashboards ejecutivos en Power BI con procesamiento en Python, KPIs y análisis de tendencias.",
    tech: ["Power BI", "Python", "Excel"],
    accent: "sky" as Accent,
    featured: false,
  },
  {
    icon: Gear,
    title: "Automatización",
    description: "Scripts en Python para limpieza de datos, procesamiento de reportes y tareas repetitivas.",
    tech: ["Python", "OpenCode"],
    accent: "rose" as Accent,
    featured: false,
  },
];

function SolutionCard({ sol, i }: { sol: typeof SOLUTIONS[number]; i: number }) {
  const a = ACCENTS[sol.accent];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: i * 0.1, duration: 0.4 }}
      className={`group relative rounded-2xl border border-zinc-800/60 bg-zinc-900/20 hover:bg-zinc-900/40 transition-all duration-300 overflow-hidden flex flex-col ${
        sol.featured ? "md:col-span-3" : ""
      }`}
    >
      <div className={`h-1 w-full bg-gradient-to-r ${a.bar} opacity-80`} />
      <div className="p-6 flex flex-col flex-grow">
        <div className={`w-11 h-11 rounded-xl ${a.iconBg} border ${a.iconText} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
          <sol.icon className="w-5 h-5" />
        </div>
        <h3 className={`text-lg font-semibold text-white mb-2 ${sol.featured ? "md:text-xl" : ""}`}>
          {sol.title}
        </h3>
        <p className="text-sm text-zinc-400 leading-relaxed mb-5 flex-grow">
          {sol.description}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-zinc-800/40">
          {sol.tech.map((t) => (
            <span
              key={t}
              className={`px-2.5 py-0.5 rounded-md bg-zinc-950 border font-mono text-[10px] text-zinc-500 ${a.badgeBorder} ${a.badgeText}`}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Solutions() {
  return (
    <section id="soluciones" className="relative max-w-6xl mx-auto px-6 py-24 scroll-mt-16">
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
            Qué puedo hacer por ti
          </span>
        </div>
        <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-3">
          Soluciones
        </h2>
        <p className="text-zinc-400 max-w-lg">
          Lo que puedo construir para ti, desde aplicaciones web hasta automatización
          de procesos empresariales.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {SOLUTIONS.map((sol, i) => (
          <SolutionCard key={sol.title} sol={sol} i={i} />
        ))}
      </div>
    </section>
  );
}
