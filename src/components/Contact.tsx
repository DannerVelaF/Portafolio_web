import { useState } from "react";
import { motion } from "motion/react";
import { Check, PaperPlaneTilt } from "@phosphor-icons/react";
import type { FormFields, FormStatus } from "../types";

export default function Contact() {
  const [formState, setFormState] = useState<FormFields>({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copiedText, setCopiedText] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("danner.alj96@hotmail.com");
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const FORMSPREE_ID = "xaqravnj";

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setErrorMsg("Por favor completa todos los campos del formulario.");
      setFormStatus("error");
      return;
    }
    setFormStatus("loading");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      if (res.ok) {
        setFormStatus("success");
        setFormState({ name: "", email: "", message: "" });
      } else {
        setErrorMsg("Error al enviar. Intenta de nuevo más tarde.");
        setFormStatus("error");
      }
    } catch {
      setErrorMsg("Error de conexión. Verifica tu internet e intenta de nuevo.");
      setFormStatus("error");
    }
  };

  return (
    <section id="contacto" className="relative max-w-3xl mx-auto px-6 py-24 scroll-mt-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl font-semibold text-white tracking-tight mb-2">
          Comencemos un Proyecto
        </h2>
        <p className="text-zinc-400 max-w-md mx-auto">
          ¿Tienes un proyecto en mente o necesitas un desarrollador fullstack
          para llevarlo a cabo? Escríbeme y construyamos la solución.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="border border-zinc-900 bg-zinc-900/10 p-8 rounded-2xl backdrop-blur-md relative"
      >
        {formStatus === "success" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-12 flex flex-col items-center text-center space-y-4"
          >
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/25">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-white">
              ¡Mensaje Enviado!
            </h3>
            <p className="text-zinc-400 text-sm max-w-xs">
              Gracias por ponerte en contacto. Responderé a la brevedad posible
              (usualmente en menos de 24 horas).
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleFormSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="text-xs font-mono text-zinc-400 uppercase tracking-wider block"
                >
                  Nombre
                </label>
                <input
                  type="text"
                  id="name"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  placeholder="Tu nombre"
                  className="w-full bg-zinc-950 border border-zinc-800 hover:border-zinc-700 focus:border-emerald-500 rounded-lg px-4 py-3 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-xs font-mono text-zinc-400 uppercase tracking-wider block"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  placeholder="tu@email.com"
                  className="w-full bg-zinc-950 border border-zinc-800 hover:border-zinc-700 focus:border-emerald-500 rounded-lg px-4 py-3 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="message"
                className="text-xs font-mono text-zinc-400 uppercase tracking-wider block"
              >
                Mensaje
              </label>
              <textarea
                id="message"
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                placeholder="Hablemos de tu idea o propuesta..."
                rows={4}
                className="w-full bg-zinc-950 border border-zinc-800 hover:border-zinc-700 focus:border-emerald-500 rounded-lg px-4 py-3 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all resize-none"
                required
              />
            </div>

            {formStatus === "error" && (
              <p className="text-xs text-rose-400 font-mono">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={formStatus === "loading"}
              className="w-full h-11 bg-emerald-500 hover:bg-emerald-400 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 font-medium text-sm rounded-full active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {formStatus === "loading" ? (
                <span className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Enviar Mensaje
                  <PaperPlaneTilt className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
      </motion.div>

      <div className="mt-12 text-center space-y-3">
        <p className="text-xs text-zinc-500 font-mono">
          ¿PREFIERES EMAIL DIRECTO?
        </p>
        <button
          onClick={handleCopyEmail}
          className="px-4 py-2 border border-zinc-900 rounded-full bg-zinc-900/20 hover:bg-zinc-900/50 hover:border-emerald-500/30 text-xs font-mono text-zinc-400 active:scale-95 transition-all cursor-pointer"
        >
          {copiedText
            ? "¡Copiado con éxito!"
            : "copiar: danner.alj96@hotmail.com"}
        </button>
      </div>
    </section>
  );
}
