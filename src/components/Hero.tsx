import { motion } from "motion/react";
import { Sparkle, ArrowDown } from "@phosphor-icons/react";

export default function Hero() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute -top-40 -right-20 w-96 h-96 rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -left-20 w-80 h-80 rounded-full bg-teal-500/10 blur-[100px] pointer-events-none" />
      <section className="relative min-h-[calc(100dvh-64px)] max-w-6xl mx-auto px-6 flex flex-col justify-center py-12">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center"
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
            className="text-4xl md:text-6xl font-semibold tracking-tighter leading-none text-white"
          >
            Diseño limpio. <br />
            <span className="text-zinc-400">Código impecable.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-base text-zinc-400 leading-relaxed max-w-[50ch]"
          >
            Desarrollador fullstack especializado en construir soluciones
            digitales completas — desde aplicaciones web hasta herramientas
            móviles — con tecnologías como React, Laravel, Java y Python.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-row gap-4 pt-2"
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
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          className="md:col-span-5 relative"
        >
          <div className="relative rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 backdrop-blur-md shadow-2xl overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-zinc-900/80">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-zinc-800" />
                <span className="w-3 h-3 rounded-full bg-zinc-800" />
                <span className="w-3 h-3 rounded-full bg-zinc-800" />
              </div>
              <div className="font-mono text-[10px] text-zinc-500 tracking-wider">INDEX.TSX</div>
            </div>
            <pre className="font-mono text-xs text-zinc-400 overflow-x-auto space-y-1 select-none">
              <code>
                <span className="text-purple-400">const</span>{" "}
                <span className="text-emerald-400">developer</span> = {"{"}
                <br />
                &nbsp;&nbsp;name: <span className="text-amber-300">"Danner"</span>,<br />
                &nbsp;&nbsp;role: <span className="text-amber-300">"Fullstack Web Dev"</span>,<br />
                &nbsp;&nbsp;focus: [<span className="text-amber-300">"React"</span>,{" "}
                <span className="text-amber-300">"TS"</span>,{" "}
                <span className="text-amber-300">"Node"</span>],<br />
                &nbsp;&nbsp;qualityFirst: <span className="text-emerald-500">true</span>
                <br />
                {"}"};<br /><br />
                <span className="text-zinc-600">// Monitoreando rendimiento...</span><br />
                <span className="text-blue-400">render</span>(
                <span className="text-emerald-400">developer</span>.focus);
              </code>
            </pre>

            <div className="mt-6 pt-4 border-t border-zinc-900/80 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-[11px] font-mono text-zinc-400">Disponibilidad inmediata</span>
              </div>
              <span className="text-[11px] font-mono text-zinc-500">LATAM / Remoto</span>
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
    </div>
  );
}
