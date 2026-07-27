import { motion } from "motion/react";
import { FilePdf } from "@phosphor-icons/react";

export default function DownloadCV() {
  return (
    <section className="relative max-w-6xl mx-auto px-6 py-16 scroll-mt-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="border border-zinc-800 bg-zinc-900/40 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
            <FilePdf className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">
              Descargar CV
            </h3>
            <p className="text-sm text-zinc-400">
              Mi experiencia y formación en una página.
            </p>
          </div>
        </div>
        <a
          href="/Portafolio_web/DannerVela_cv.pdf"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 h-11 px-6 rounded-full font-medium text-sm bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-zinc-950 transition-all cursor-pointer shrink-0"
        >
          <FilePdf className="w-4 h-4" />
          Ver PDF
        </a>
      </motion.div>
    </section>
  );
}
