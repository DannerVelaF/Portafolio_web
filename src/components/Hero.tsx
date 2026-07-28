import { motion } from "motion/react";
import { Sparkle, ArrowDown, GithubLogo, LinkedinLogo } from "@phosphor-icons/react";

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100dvh-64px)] max-w-6xl mx-auto px-4 sm:px-6 flex flex-col justify-center py-8 md:py-12">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
      >
        <div className="md:col-span-7 flex flex-col items-start space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800/80 bg-zinc-900/40 text-emerald-400 font-mono text-[11px] tracking-wider uppercase"
          >
            <Sparkle className="w-3.5 h-3.5 animate-pulse" />
            Ingeniería de Software — Fullstack
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tighter leading-none text-white"
          >
            Danner Vela
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="text-lg sm:text-xl text-zinc-400 font-medium tracking-tight"
          >
            Fullstack Developer
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-base text-zinc-400 leading-relaxed max-w-[50ch]"
          >
            Construyo sistemas completos — frontend, backend y datos — con
            React, Laravel, Java y Python. De la idea al despliegue, creo
            soluciones web y móviles que resuelven problemas reales.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-row flex-wrap items-center gap-3 sm:gap-4 pt-2"
          >
            <a
              href="#contacto"
              className="inline-flex items-center justify-center h-11 px-6 rounded-full font-medium text-sm bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-zinc-950 transition-all cursor-pointer"
            >
              Hablemos
            </a>
            <a
              href="#proyectos"
              className="inline-flex items-center justify-center h-11 px-6 rounded-full font-medium text-sm border border-zinc-800 hover:border-zinc-700 bg-zinc-900/40 hover:bg-zinc-900 active:scale-95 text-zinc-300 transition-all cursor-pointer"
            >
              Ver Proyectos
            </a>
            <a
              href="https://github.com/DannerVelaF"
              target="_blank"
              rel="noreferrer"
              className="w-11 h-11 rounded-full border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900 hover:text-emerald-400 active:scale-95 text-zinc-400 transition-all flex items-center justify-center cursor-pointer"
              aria-label="GitHub"
            >
              <GithubLogo className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/danner-alejandro-vela-fuentes-17a8b5242"
              target="_blank"
              rel="noreferrer"
              className="w-11 h-11 rounded-full border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900 hover:text-emerald-400 active:scale-95 text-zinc-400 transition-all flex items-center justify-center cursor-pointer"
              aria-label="LinkedIn"
            >
              <LinkedinLogo className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          className="md:col-span-5 relative"
        >
          <div className="relative rounded-2xl border border-zinc-800 bg-zinc-900/30 p-4 sm:p-6 backdrop-blur-md shadow-2xl overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
            <div className="flex items-center justify-between mb-3 sm:mb-4 pb-2 sm:pb-3 border-b border-zinc-900/80">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-zinc-800" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-zinc-800" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-zinc-800" />
              </div>
              <div className="font-mono text-[9px] sm:text-[10px] text-zinc-500 tracking-wider">DANNER.DEV</div>
            </div>
            <pre className="font-mono text-[10px] sm:text-xs text-zinc-400 whitespace-pre-wrap select-none">
              <code>
                <span className="text-purple-400">const</span>{" "}
                <span className="text-emerald-400">developer</span> = {"{"}
                <br />
                &nbsp;&nbsp;name: <span className="text-amber-300">"Danner"</span>,<br />
                &nbsp;&nbsp;role: <span className="text-amber-300">"Fullstack Developer"</span>,<br />
                &nbsp;&nbsp;stack: [<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-amber-300">"React"</span>,<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-amber-300">"Laravel"</span>,<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-amber-300">"Java"</span>,<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-amber-300">"Python"</span>,<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-amber-300">"Kotlin"</span>,<br />
                &nbsp;&nbsp;],<br />
                &nbsp;&nbsp;location: <span className="text-amber-300">"Perú"</span>,<br />
                &nbsp;&nbsp;available: <span className="text-emerald-500">true</span>
                <br />
                {"}"};<br /><br />
                <span className="text-zinc-600">// Deploying solutions...</span><br />
                <span className="text-blue-400">render</span>(
                <span className="text-emerald-400">developer</span>.stack);
              </code>
            </pre>

            <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-zinc-900/80 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono text-zinc-400 truncate">Disponibilidad inmediata</span>
              </div>
              <span className="text-[10px] sm:text-[11px] font-mono text-zinc-500 shrink-0">LATAM / Remoto</span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500 text-xs"
      >
        <span className="font-mono tracking-wider">SCROLL</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </motion.div>
    </section>
  );
}
